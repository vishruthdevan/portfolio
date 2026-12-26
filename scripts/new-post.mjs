// Usage: npm run new -- "Post Title"
// Creates src/content/posts/<slug>.md as a draft.
import { existsSync, writeFileSync } from 'node:fs';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Usage: npm run new -- "Post Title"');
  process.exit(1);
}

// The filename is the URL slug: "Can't Tell" -> cant-tell.md -> /posts/cant-tell/
const slug = title.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const file = `src/content/posts/${slug}.md`;
if (existsSync(file)) {
  console.error(`${file} already exists`);
  process.exit(1);
}

// Local time with its UTC offset, e.g. 2026-12-25T20:41:00-08:00
const now = new Date();
const pad = (n) => String(Math.abs(n)).padStart(2, '0');
const off = -now.getTimezoneOffset();
const date =
  `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}` +
  `T${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}` +
  `${off >= 0 ? '+' : '-'}${pad(Math.trunc(off / 60))}:${pad(off % 60)}`;

writeFileSync(file, `---
title: '${title.replace(/'/g, "''")}'
date: '${date}'
draft: true
tags: ["poem"]
# cover:
#   image: /images/posts/<name>.jpeg
---
`);
console.log(`Created ${file}`);
