import { createHash } from "node:crypto";
import { env } from "../config/env";
import { ApiError } from "./errors";
import { logger } from "./logger";

export type CloudinaryUploadResult = {
  publicId: string;
  url: string;
  width: number;
  height: number;
  bytes: number;
};

/**
 * Computes Cloudinary's required SHA-1 request signature.
 * Parameters must be sorted alphabetically, joined with `&`, with api_secret
 * appended directly (no separator). `file`, `api_key`, `cloud_name`, and
 * `resource_type` are excluded from the signature.
 */
function signParams(params: Record<string, string | number>): string {
  const payload = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  return createHash("sha1")
    .update(`${payload}${env.CLOUDINARY_API_SECRET}`)
    .digest("hex");
}

/** Public delivery prefix used to validate stored product image URLs. */
export function cloudinaryPublicUrlPrefix(): string | null {
  const cloudName = env.CLOUDINARY_CLOUD_NAME.trim();
  if (!cloudName) return null;
  return `https://res.cloudinary.com/${encodeURIComponent(cloudName)}/image/upload/`;
}

/** Derives an on-the-fly Cloudinary thumbnail URL without a second upload. */
export function cloudinaryThumbUrl(secureUrl: string, maxEdge = 480, quality = 70): string {
  const marker = "/image/upload/";
  const idx = secureUrl.indexOf(marker);
  if (idx === -1) return secureUrl;
  return (
    secureUrl.slice(0, idx + marker.length) +
    `c_limit,w_${maxEdge},h_${maxEdge},q_${quality},f_webp/` +
    secureUrl.slice(idx + marker.length)
  );
}

const RETRY_DELAYS_MS = [1500, 3500, 7000];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Uploads an optimised WebP image buffer directly to Cloudinary using signed
 * server-side credentials (zero extra SDK dependency, native Node fetch).
 * Retries transient 403/429/5xx edge responses with backoff.
 */
export async function uploadToCloudinary(
  buffer: Buffer,
  options: { publicId: string; contentType?: string },
): Promise<CloudinaryUploadResult> {
  const cloudName = env.CLOUDINARY_CLOUD_NAME.trim();
  const publicId = options.publicId.replace(/^\/+/, "");
  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`;
  const fileName = `${publicId.split("/").pop() || "image"}.webp`;
  const contentType = options.contentType || "image/webp";

  let lastStatus = 0;
  let lastError = "Unknown Cloudinary error";

  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
    const timestamp = Math.floor(Date.now() / 1000);
    const signature = signParams({ public_id: publicId, timestamp });

    const form = new FormData();
    form.append("file", new Blob([new Uint8Array(buffer)], { type: contentType }), fileName);
    form.append("api_key", env.CLOUDINARY_API_KEY);
    form.append("timestamp", String(timestamp));
    form.append("public_id", publicId);
    form.append("signature", signature);

    let response: Response;
    try {
      response = await fetch(endpoint, { method: "POST", body: form });
    } catch (err) {
      lastStatus = 0;
      lastError = err instanceof Error ? err.message : String(err);
      if (attempt < RETRY_DELAYS_MS.length) {
        await sleep(RETRY_DELAYS_MS[attempt] ?? 2000);
        continue;
      }
      logger.error("cloudinary upload network error", { publicId, error: lastError });
      throw new ApiError(502, "STORAGE_FAILED", "Could not reach Cloudinary. Please retry.");
    }

    const data = (await response.json().catch(() => null)) as
      | {
          public_id?: string;
          secure_url?: string;
          width?: number;
          height?: number;
          bytes?: number;
          error?: { message?: string };
        }
      | null;

    if (response.ok && data?.secure_url && data.public_id) {
      return {
        publicId: data.public_id,
        url: data.secure_url,
        width: data.width ?? 0,
        height: data.height ?? 0,
        bytes: data.bytes ?? buffer.byteLength,
      };
    }

    lastStatus = response.status;
    lastError = data?.error?.message || "Unknown Cloudinary error";

    // Cloudinary prodenv edge occasionally returns transient 403/429/5xx on rapid bursts.
    const retryable = lastStatus === 403 || lastStatus === 429 || lastStatus >= 500;
    if (retryable && attempt < RETRY_DELAYS_MS.length) {
      const waitMs = RETRY_DELAYS_MS[attempt] ?? 2000;
      logger.warn("cloudinary upload retrying", { publicId, status: lastStatus, attempt: attempt + 1, waitMs });
      await sleep(waitMs);
      continue;
    }

    break;
  }

  logger.error("cloudinary upload failed", { publicId, status: lastStatus, error: lastError });
  if (lastStatus === 401 || lastStatus === 403) {
    throw new ApiError(
      502,
      "STORAGE_PERMISSION_DENIED",
      `Cloudinary rejected the upload (HTTP ${lastStatus}): ${lastError}`,
    );
  }
  throw new ApiError(502, "STORAGE_FAILED", "Could not store the image in Cloudinary. Please retry.");
}

/** Deletes an image from Cloudinary by its public_id. */
export async function deleteFromCloudinary(publicId: string): Promise<void> {
  const cloudName = env.CLOUDINARY_CLOUD_NAME.trim();
  const cleanId = publicId.replace(/^\/+/, "");
  if (!cloudName || !cleanId) return;

  const timestamp = Math.floor(Date.now() / 1000);
  const signature = signParams({
    invalidate: "true",
    public_id: cleanId,
    timestamp,
  });

  const body = new URLSearchParams({
    public_id: cleanId,
    api_key: env.CLOUDINARY_API_KEY,
    timestamp: String(timestamp),
    invalidate: "true",
    signature,
  });

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/destroy`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    if (!response.ok) {
      logger.warn("cloudinary delete failed", { publicId: cleanId, status: response.status });
    }
  } catch (err) {
    logger.warn("cloudinary delete network error", {
      publicId: cleanId,
      error: err instanceof Error ? err.message : String(err),
    });
  }
}
