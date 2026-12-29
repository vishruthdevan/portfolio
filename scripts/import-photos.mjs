// Usage: npm run photos -- ~/Desktop/photos
// Copies JPEGs into src/assets/photos/, shrunk for the web: at most 2560px on the
// long edge, rotated upright, metadata (camera, GPS) stripped. The originals are
// left where they are. Astro makes the thumbnails and AVIF/WebP copies at build.
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const src = process.argv[2];
if (!src || !existsSync(src)) {
  console.error('Usage: npm run photos -- <folder of photos>');
  process.exit(1);
}

const out = 'src/assets/photos';
mkdirSync(out, { recursive: true });

const files = readdirSync(src).filter((f) => /\.jpe?g$/i.test(f)).sort();
let before = 0;
let after = 0;

for (const file of files) {
  const dest = join(out, `${parse(file).name.toLowerCase()}.jpg`);
  if (existsSync(dest)) {
    console.log(`skip ${file} (already imported)`);
    continue;
  }
  const info = await sharp(join(src, file))
    .rotate()
    .resize({ width: 2560, height: 2560, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(dest);
  before += statSync(join(src, file)).size;
  after += info.size;
  console.log(`${file} -> ${dest} (${info.width}x${info.height}, ${(info.size / 1e6).toFixed(1)} MB)`);
}

if (after) console.log(`\n${(before / 1e6).toFixed(0)} MB -> ${(after / 1e6).toFixed(0)} MB`);
