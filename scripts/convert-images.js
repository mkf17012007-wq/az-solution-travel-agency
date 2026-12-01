const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "images");

async function convert(file) {
  const input = path.join(dir, file);
  const base = file.replace(/\.jpg$/i, "");
  const webp = path.join(dir, `${base}.webp`);
  const avif = path.join(dir, `${base}.avif`);
  try {
    await sharp(input).webp({ quality: 80 }).toFile(webp);
    console.log(`✓ ${base}.webp created`);
    await sharp(input).avif({ quality: 70 }).toFile(avif);
    console.log(`✓ ${base}.avif created`);
  } catch (e) {
    console.error(`✗ Error converting ${file}: ${e.message}`);
  }
}

async function main() {
  const files = fs.readdirSync(dir).filter((f) => /\.jpg$/i.test(f));
  for (const f of files) {
    await convert(f);
  }
  console.log("Done.");
}

main();
