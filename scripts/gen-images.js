const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const pub = path.join(__dirname, "..", "public");
fs.mkdirSync(path.join(pub, "projects"), { recursive: true });

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="20" fill="#0a0a0a"/>
  <text x="50" y="68" font-family="Arial,sans-serif" font-size="48" font-weight="bold" text-anchor="middle" fill="#fafafa">SS</text>
</svg>`;

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect width="1200" height="630" fill="#0a0a0a"/>
  <text x="600" y="280" font-family="Arial,sans-serif" font-size="80" font-weight="bold" text-anchor="middle" fill="#fafafa">Shobhit Singh</text>
  <text x="600" y="380" font-family="Arial,sans-serif" font-size="36" text-anchor="middle" fill="#a1a1aa">MCA Student &#183; NIT Patna &#183; Software Developer</text>
  <text x="600" y="460" font-family="Arial,sans-serif" font-size="28" text-anchor="middle" fill="#71717a">Data Science &amp; Machine Learning</text>
</svg>`;

async function main() {
  // SVG source for favicon (browsers that support it)
  fs.writeFileSync(path.join(pub, "favicon.svg"), faviconSvg);

  // favicon.ico: PNG-compressed ICO (valid format; browsers accept it)
  const png32 = await sharp(Buffer.from(faviconSvg))
    .resize(32, 32)
    .png()
    .toBuffer();
  // ICO wrapper: header + one 32x32 PNG entry
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // count: 1
  const entry = Buffer.alloc(16);
  entry.writeUInt8(32, 0); // width
  entry.writeUInt8(32, 1); // height
  entry.writeUInt8(0, 2); // colors
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // planes
  entry.writeUInt16LE(32, 6); // bpp
  entry.writeUInt32LE(png32.length, 8); // size
  entry.writeUInt32LE(22, 12); // offset (6+16)
  fs.writeFileSync(path.join(pub, "favicon.ico"), Buffer.concat([header, entry, png32]));

  // og-image.png: real 1200x630 PNG
  await sharp(Buffer.from(ogSvg), { density: 96 })
    .resize(1200, 630)
    .png()
    .toFile(path.join(pub, "og-image.png"));

  console.log("favicon.ico, favicon.svg, og-image.png written");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
