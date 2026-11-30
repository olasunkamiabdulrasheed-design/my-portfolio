import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const sourceDir = path.resolve(root, "..", "src", "img");
const projectDir = path.join(root, "public", "images", "projects");
const brandDir = path.join(root, "public", "images", "brand");
const ogDir = path.join(root, "public", "og");
const dataDir = path.join(root, "src", "data");

const projectImages = [
  ["fashion", "Screenshot (83).png"],
  ["logistics", "Screenshot (84).png"],
  ["portfolio", "image.png"],
  ["gadget", "image2.png"],
  ["ecommerce", "22.05.2026_20.56.59_REC.png"],
  ["barber", "8689248.jpg"],
];

async function blurDataUrl(input) {
  const buffer = await sharp(input)
    .resize(20, null, { withoutEnlargement: true })
    .webp({ quality: 35 })
    .toBuffer();
  return `data:image/webp;base64,${buffer.toString("base64")}`;
}

async function optimizeProject(name, filename) {
  const input = path.join(sourceDir, filename);
  const output = path.join(projectDir, `${name}.webp`);
  const info = await sharp(input)
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(output);

  return {
    src: `/images/projects/${name}.webp`,
    width: info.width,
    height: info.height,
    blurDataURL: await blurDataUrl(input),
  };
}

await mkdir(projectDir, { recursive: true });
await mkdir(brandDir, { recursive: true });
await mkdir(ogDir, { recursive: true });
await mkdir(dataDir, { recursive: true });

const manifest = {};

for (const [name, filename] of projectImages) {
  manifest[name] = await optimizeProject(name, filename);
  console.log(`optimized ${filename} -> ${manifest[name].width}x${manifest[name].height}`);
}

const logoSvg = await sharp(path.join(sourceDir, "logo.png")).trim({ threshold: 30 });
const trimmedLogo = await logoSvg.toBuffer();

const logoInfo = await sharp(trimmedLogo)
  .resize(512, 512, { fit: "inside", withoutEnlargement: true })
  .webp({ quality: 88 })
  .toFile(path.join(brandDir, "eddie-mark.webp"));

manifest.logo = {
  src: "/images/brand/eddie-mark.webp",
  width: logoInfo.width,
  height: logoInfo.height,
  blurDataURL: await blurDataUrl(trimmedLogo),
};

await writeFile(
  path.join(dataDir, "image-manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);

const ogSvg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="78%" cy="18%" r="65%">
      <stop offset="0%" stop-color="#6d5dfc" stop-opacity="0.42"/>
      <stop offset="60%" stop-color="#0a0b10" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#ffffff" stroke-opacity="0.055" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#07080b"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="72" y="74" width="1056" height="1" fill="#ffffff" fill-opacity="0.12"/>
  <text x="72" y="128" fill="#a7a9b4" font-family="Arial, Helvetica, sans-serif" font-size="20" letter-spacing="6">EDDIE MICH / PORTFOLIO</text>
  <text x="72" y="282" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="104" font-weight="700" letter-spacing="-5">FULL-STACK</text>
  <text x="72" y="382" fill="#9a8cff" font-family="Arial, Helvetica, sans-serif" font-size="104" font-weight="700" letter-spacing="-5">ENGINEER.</text>
  <text x="76" y="458" fill="#c9cad3" font-family="Arial, Helvetica, sans-serif" font-size="25">React · Next.js · TypeScript · Django · Python</text>
  <rect x="72" y="518" width="54" height="4" fill="#7c5cff"/>
  <text x="72" y="566" fill="#8d8f9b" font-family="Arial, Helvetica, sans-serif" font-size="18">Modern web and mobile applications.</text>
  <text x="1128" y="566" fill="#8d8f9b" font-family="Arial, Helvetica, sans-serif" font-size="18" text-anchor="end">2026</text>
</svg>`;

await sharp(Buffer.from(ogSvg)).jpeg({ quality: 92 }).toFile(path.join(ogDir, "eddie-mich.jpg"));

console.log("wrote src/data/image-manifest.json and public/og/eddie-mich.jpg");
