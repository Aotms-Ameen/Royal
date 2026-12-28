import fs from "node:fs";
import path from "node:path";
import { cloudinaryEnabled } from "../src/config/env";
import { cloudinaryPublicUrlPrefix } from "../src/lib/cloudinary";
import { prisma } from "../src/lib/prisma";
import { optimizeAndStore } from "../src/lib/storage";

const DRY_RUN = process.argv.includes("--dry-run");
const PUBLIC_ROOT = path.resolve(__dirname, "../../frontend/public");
const UPLOAD_PACE_MS = 350;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function isAlreadyOnCloudinary(url: string, prefix: string): boolean {
  return url.toLowerCase().startsWith(prefix.toLowerCase());
}

async function readImageBytes(source: string): Promise<Buffer> {
  if (/^https?:\/\//i.test(source)) {
    const res = await fetch(source);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${source}`);
    }
    return Buffer.from(await res.arrayBuffer());
  }

  const rel = (source.replace(/^\/+/, "").split("?")[0] ?? "").trim();
  const fullPath = path.resolve(PUBLIC_ROOT, rel);
  if (!fullPath.startsWith(PUBLIC_ROOT)) {
    throw new Error(`Refusing to read path outside frontend/public: ${source}`);
  }
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Local file not found: ${fullPath}`);
  }
  return fs.readFileSync(fullPath);
}

async function main() {
  if (!cloudinaryEnabled) {
    console.error(
      "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in backend/.env first.",
    );
    process.exit(1);
  }

  const cloudPrefix = cloudinaryPublicUrlPrefix();
  if (!cloudPrefix) {
    console.error("CLOUDINARY_CLOUD_NAME is missing.");
    process.exit(1);
  }

  console.log(
    DRY_RUN
      ? "Running in --dry-run mode (no uploads or DB writes)."
      : `Migrating existing product images to Cloudinary (${cloudPrefix})...`,
  );

  const products = await prisma.product.findMany({
    select: { id: true, name: true, slug: true, images: true },
    orderBy: { createdAt: "asc" },
  });

  const uploadedCache = new Map<string, string>();
  const failedCache = new Set<string>();
  let productsUpdated = 0;
  let uploadedCount = 0;
  let reusedCount = 0;
  let skippedCount = 0;
  let missingCount = 0;
  let failedCount = 0;
  let abortReason: string | null = null;

  for (const product of products) {
    if (abortReason) break;
    if (!product.images || product.images.length === 0) continue;

    let changed = false;
    const nextImages: string[] = [];

    for (const src of product.images) {
      const trimmed = (src || "").trim();
      if (!trimmed) continue;

      if (isAlreadyOnCloudinary(trimmed, cloudPrefix)) {
        skippedCount++;
        nextImages.push(trimmed);
        continue;
      }

      const cached = uploadedCache.get(trimmed);
      if (cached) {
        reusedCount++;
        nextImages.push(cached);
        changed = true;
        continue;
      }

      if (failedCache.has(trimmed) || abortReason) {
        nextImages.push(trimmed);
        continue;
      }

      if (DRY_RUN) {
        console.log(`[DRY-RUN] Would migrate (${product.slug}): ${trimmed}`);
        nextImages.push(trimmed);
        continue;
      }

      try {
        const buffer = await readImageBytes(trimmed);
        const stored = await optimizeAndStore(buffer, { folder: "products" });
        uploadedCache.set(trimmed, stored.url);
        nextImages.push(stored.url);
        uploadedCount++;
        changed = true;
        console.log(`[OK] (${product.slug}) ${trimmed} -> ${stored.url}`);
        await sleep(UPLOAD_PACE_MS);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        failedCache.add(trimmed);
        nextImages.push(trimmed);
        if (msg.startsWith("Local file not found:")) {
          missingCount++;
          console.log(`[SKIP-MISSING] (${product.slug}) ${trimmed}`);
        } else {
          failedCount++;
          console.error(`[FAIL] (${product.slug}) ${trimmed}: ${msg}`);
          if (err && typeof err === "object" && "code" in err && err.code === "STORAGE_PERMISSION_DENIED") {
            abortReason = msg;
          }
        }
      }
    }

    if (changed && !DRY_RUN) {
      await prisma.product.update({
        where: { id: product.id },
        data: { images: nextImages },
      });
      productsUpdated++;
    }
  }

  console.log("\nMigration summary:");
  console.log(`  Products scanned     : ${products.length}`);
  console.log(`  Products updated     : ${productsUpdated}`);
  console.log(`  Images uploaded      : ${uploadedCount}`);
  console.log(`  Reused (deduplicated): ${reusedCount}`);
  console.log(`  Already on Cloudinary: ${skippedCount}`);
  console.log(`  Missing local files  : ${missingCount}`);
  console.log(`  Failed               : ${failedCount}`);

  if (abortReason) {
    console.error(`\nStopped early after retries: ${abortReason}`);
    process.exitCode = 1;
  }
}

main()
  .catch((err) => {
    console.error("Migration crashed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
