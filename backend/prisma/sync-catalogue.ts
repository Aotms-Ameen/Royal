import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { prisma } from "../src/lib/prisma";
import { ensureCategory } from "../src/modules/categories/categories.service";

interface SeedProduct {
  id?: string;
  slug?: string;
  name: string;
  category?: string;
  summary?: string;
  description?: string;
  price?: number;
  pricePaise?: number;
  fittingCharge?: number;
  fittingChargePaise?: number;
  stock?: number;
  trackStock?: boolean;
  featured?: boolean;
  images?: string[];
  image?: string;
}

function loadCatalogueSeed(): SeedProduct[] {
  const filePath = path.resolve(__dirname, "../../frontend/public/app/products.js");
  const code = fs.readFileSync(filePath, "utf8");
  const sandbox: { window: Record<string, unknown> } = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: "products.js", timeout: 3000 });
  const list = sandbox.window.RACEX_CATALOGUE_SEED;
  if (!Array.isArray(list) || list.length === 0) {
    throw new Error("RACEX_CATALOGUE_SEED was not found or empty in frontend/public/app/products.js");
  }
  return list as SeedProduct[];
}

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "product"
  );
}

async function main(): Promise<void> {
  const seed = loadCatalogueSeed();
  let created = 0;
  let skipped = 0;
  const categories = new Set<string>();

  for (const item of seed) {
    const name = String(item.name || "").trim();
    if (!name) continue;
    const slug = slugify(item.slug || item.id || name);
    const category = item.category ? String(item.category).trim().slice(0, 60) : null;
    if (category) categories.add(category);

    const price = Math.max(0, Math.round(Number(item.price ?? item.pricePaise ?? 0)));
    const fittingCharge = Math.max(
      0,
      Math.round(Number(item.fittingCharge ?? item.fittingChargePaise ?? 0)),
    );
    const stock = Math.max(0, Math.round(Number(item.stock ?? 5)));
    const images = Array.isArray(item.images)
      ? item.images.filter((u): u is string => typeof u === "string" && u.trim().length > 0).slice(0, 8)
      : item.image
        ? [item.image]
        : [];

    const existing = await prisma.product.findUnique({ where: { slug }, select: { id: true } });
    if (existing) {
      skipped += 1;
      continue;
    }

    await prisma.product.create({
      data: {
        slug,
        name: name.slice(0, 120),
        summary: item.summary ? String(item.summary).trim().slice(0, 200) : null,
        description: item.description ? String(item.description).trim().slice(0, 4000) : null,
        category,
        price,
        fittingCharge,
        stock,
        trackStock: item.trackStock !== false,
        featured: Boolean(item.featured),
        images,
        status: "PUBLISHED",
      },
    });
    created += 1;
  }

  for (const cat of categories) {
    await ensureCategory(cat);
  }

  const totalProducts = await prisma.product.count();
  console.log("\nCatalogue sync complete.");
  console.log(`  source items:   ${seed.length}`);
  console.log(`  created:        ${created}`);
  console.log(`  already existed:${skipped}`);
  console.log(`  categories:     ${categories.size}`);
  console.log(`  total in DB:    ${totalProducts}\n`);
}

main()
  .catch((error) => {
    console.error("Catalogue sync failed:", error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
