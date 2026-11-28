import { db, schema } from "../lib/db/index";
import { eq } from "drizzle-orm";
import sharp from "sharp";
import type { OverlayOptions } from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const W = 1280;
const H = 960;

async function makeSwatch(src: Buffer): Promise<Buffer> {
  const base = await sharp(src)
    .resize(W, H, { fit: "cover", position: "centre", kernel: "lanczos3" })
    .modulate({ saturation: 1.08, brightness: 1.02 })
    .sharpen()
    .toBuffer();

  const vignette = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="v" cx="50%" cy="45%" r="72%">
          <stop offset="55%" stop-color="#000000" stop-opacity="0"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0.22"/>
        </radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#v)"/>
    </svg>`,
  );

  return sharp(base)
    .composite([{ input: vignette, blend: "over" }])
    .jpeg({ quality: 88 })
    .toBuffer();
}

async function makePlanks(src: Buffer): Promise<Buffer> {
  const rows = 5;
  const rowH = Math.round(H / rows);
  const stripW = 2000;
  const composites: OverlayOptions[] = [];

  for (let i = 0; i < rows; i++) {
    const strip = await sharp(src)
      .resize(stripW, rowH * 2, { fit: "cover", position: "centre", kernel: "lanczos3" })
      .extract({ left: (i * 137) % (stripW - W), top: 0, width: W, height: rowH })
      .modulate({ brightness: 0.94 + (i % 3) * 0.04 })
      .toBuffer();
    composites.push({ input: strip, top: i * rowH, left: 0 });
  }

  let lines = "";
  for (let i = 0; i < rows; i++) {
    const y = i * rowH;
    lines += `<rect x="0" y="${y}" width="${W}" height="2" fill="rgba(0,0,0,0.35)"/>`;
    lines += `<rect x="0" y="${y + 2}" width="${W}" height="1" fill="rgba(255,255,255,0.16)"/>`;
    const jx = i % 2 === 0 ? 480 : 880;
    lines += `<rect x="${jx}" y="${y}" width="2" height="${rowH}" fill="rgba(0,0,0,0.28)"/>`;
  }

  const overlay = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.16"/>
          <stop offset="0.5" stop-color="#000000" stop-opacity="0"/>
          <stop offset="1" stop-color="#000000" stop-opacity="0.24"/>
        </linearGradient>
      </defs>
      ${lines}
      <rect width="${W}" height="${H}" fill="url(#g)"/>
    </svg>`,
  );

  return sharp({ create: { width: W, height: H, channels: 3, background: "#3a2a1c" } })
    .composite([...composites, { input: overlay, blend: "over" }])
    .jpeg({ quality: 88 })
    .toBuffer();
}

async function makeRoom(src: Buffer): Promise<Buffer> {
  const floorJpg = await sharp(src).resize(640, 480, { fit: "cover", kernel: "lanczos3" }).jpeg({ quality: 82 }).toBuffer();
  const floorB64 = floorJpg.toString("base64");

  const svg = Buffer.from(
    `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f5efe6"/>
          <stop offset="1" stop-color="#e7ddcf"/>
        </linearGradient>
        <linearGradient id="floorShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2a1d12" stop-opacity="0.28"/>
          <stop offset="0.35" stop-color="#000000" stop-opacity="0"/>
          <stop offset="1" stop-color="#000000" stop-opacity="0.26"/>
        </linearGradient>
        <radialGradient id="vignette" cx="50%" cy="42%" r="78%">
          <stop offset="58%" stop-color="#000000" stop-opacity="0"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0.24"/>
        </radialGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff6e3" stop-opacity="0.55"/>
          <stop offset="1" stop-color="#fff6e3" stop-opacity="0"/>
        </linearGradient>
        <pattern id="floor" width="520" height="360" patternUnits="userSpaceOnUse" patternTransform="skewX(-9)">
          <image href="data:image/jpeg;base64,${floorB64}" width="520" height="360" preserveAspectRatio="xMidYMid slice"/>
        </pattern>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="16"/>
        </filter>
        <filter id="soft2" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6"/>
        </filter>
      </defs>

      <rect width="${W}" height="${H}" fill="url(#wall)"/>

      <!-- window light on wall -->
      <rect x="90" y="90" width="300" height="430" rx="6" fill="#fbf7ef"/>
      <rect x="90" y="90" width="300" height="430" rx="6" fill="none" stroke="#d9cfc0" stroke-width="10"/>
      <line x1="240" y1="90" x2="240" y2="520" stroke="#d9cfc0" stroke-width="8"/>
      <line x1="90" y1="305" x2="390" y2="305" stroke="#d9cfc0" stroke-width="8"/>
      <polygon points="390,110 820,600 470,600 390,420" fill="url(#beam)"/>

      <!-- floor -->
      <rect x="0" y="600" width="${W}" height="360" fill="url(#floor)"/>
      <rect x="0" y="600" width="${W}" height="360" fill="url(#floorShade)"/>
      <polygon points="390,600 900,600 1180,960 470,960" fill="rgba(255,246,227,0.10)"/>

      <!-- baseboard -->
      <rect x="0" y="584" width="${W}" height="24" fill="#f7f3ec"/>
      <rect x="0" y="582" width="${W}" height="4" fill="rgba(0,0,0,0.06)"/>
      <rect x="0" y="608" width="${W}" height="8" fill="rgba(0,0,0,0.12)" filter="url(#soft2)"/>

      <!-- plant -->
      <ellipse cx="1080" cy="900" rx="130" ry="20" fill="rgba(0,0,0,0.16)" filter="url(#soft)"/>
      <path d="M1028 840 h104 l-14 70 q-2 10 -12 10 h-52 q-10 0 -12 -10 z" fill="#c9b7a1"/>
      <path d="M1080 840 c-4 -70 -40 -120 -80 -150 c36 10 66 44 80 82 c8 -52 40 -92 82 -108 c-34 34 -52 86 -46 132 c26 -30 62 -46 96 -44 c-40 22 -66 58 -74 96 z" fill="#5c7351"/>
      <path d="M1080 840 c-2 -50 -18 -92 -42 -116 c22 6 40 28 50 54 c6 -30 24 -56 50 -68 c-20 24 -30 58 -28 86 c16 -18 38 -28 58 -26 c-24 14 -40 36 -44 60 z" fill="#6b8460"/>

      <!-- lounge chair -->
      <ellipse cx="300" cy="900" rx="180" ry="22" fill="rgba(0,0,0,0.16)" filter="url(#soft)"/>
      <path d="M150 800 q0 -18 18 -18 h210 q18 0 18 18 l-10 70 h-226 z" fill="#b9a58d"/>
      <path d="M120 720 q0 -20 20 -20 h60 q20 0 20 20 v86 h-100 z" fill="#c7b49b"/>
      <path d="M150 800 h246 l-6 40 h-234 z" fill="#a08d76"/>

      <rect width="${W}" height="${H}" fill="url(#vignette)"/>
    </svg>`,
  );

  return sharp(svg).jpeg({ quality: 88 }).toBuffer();
}

async function main() {
  const slug = process.argv[2];
  const force = process.argv.includes("--force");
  if (!slug) {
    console.error("Usage: npx tsx scripts/generate-product-images.ts <slug> [--force]");
    process.exit(1);
  }

  const row = await db.select().from(schema.products).where(eq(schema.products.slug, slug)).get();
  if (!row) {
    console.error(`Product not found: ${slug}`);
    process.exit(1);
  }

  const images: string[] = JSON.parse(row.images || "[]");
  const original = images[0];
  if (!original) {
    console.error(`Product ${slug} has no reference image`);
    process.exit(1);
  }

  const srcPath = path.join(process.cwd(), "public", original.replace(/^\//, ""));
  const src = await fs.readFile(srcPath);

  const outDir = path.join(process.cwd(), "public", "images", "generated", slug);
  await fs.mkdir(outDir, { recursive: true });

  const jobs = [
    { name: "swatch", make: makeSwatch },
    { name: "planks", make: makePlanks },
    { name: "room", make: makeRoom },
  ];

  const generated: string[] = [];
  for (const job of jobs) {
    const outPath = path.join(outDir, `${slug}-${job.name}.jpg`);
    const webPath = `/images/generated/${slug}/${slug}-${job.name}.jpg`;
    let exists = false;
    try {
      await fs.access(outPath);
      exists = true;
    } catch {}
    if (!exists || force) {
      const buf = await job.make(src);
      await fs.writeFile(outPath, buf);
      console.log(`  generated ${webPath} (${buf.length} bytes)`);
    } else {
      console.log(`  skipped ${webPath} (exists)`);
    }
    generated.push(webPath);
  }

  const nextImages = [original, ...generated.filter((p) => p !== original)];
  await db
    .update(schema.products)
    .set({ images: JSON.stringify(nextImages) })
    .where(eq(schema.products.slug, slug))
    .run();
  console.log(`Updated ${slug} gallery: ${nextImages.join(", ")}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
