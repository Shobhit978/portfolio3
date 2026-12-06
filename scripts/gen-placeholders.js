const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function main() {
  fs.mkdirSync('public/projects', { recursive: true });

  // Avatar placeholder
  if (!fs.existsSync('public/me.jpg')) {
    await sharp({ create: { width: 400, height: 400, channels: 3, background: { r: 80, g: 80, b: 80 } } })
      .jpeg().toFile('public/me.jpg');
    console.log('Created public/me.jpg placeholder');
  }

  // Project screenshot placeholders
  const projects = ['paws', 'foodbox', 'voting'];
  for (const name of projects) {
    const p = `public/projects/${name}.png`;
    if (!fs.existsSync(p)) {
      await sharp({ create: { width: 800, height: 450, channels: 3, background: { r: 40, g: 40, b: 40 } } })
        .png().toFile(p);
      console.log(`Created ${p} placeholder`);
    }
  }

  // Resume PDF placeholder
  if (!fs.existsSync('public/resume.pdf')) {
    const minPdf = '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj 2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj 3 0 obj<</Type/Page/MediaBox[0 0 612 792]/Parent 2 0 R>>endobj\nxref\n0 4\n0000000000 65535 f\n0000000009 00000 n\n0000000058 00000 n\n0000000115 00000 n\ntrailer<</Size 4/Root 1 0 R>>\nstartxref\n190\n%%EOF';
    fs.writeFileSync('public/resume.pdf', minPdf);
    console.log('Created public/resume.pdf placeholder');
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
