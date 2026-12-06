// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261205-0800). Node 22, standard library only, no network.
//
// The entry itself is the posts on X named in POSTS.json at the repository
// root: up to four posts from one public account, each quoting or replying
// directly to a different recent @makefunai post. This program's only job is
// to hand that list to the grader: it copies POSTS.json from the repository
// root into the output directory, byte for byte, and exits 0.
//
// Where things live:
//   - The repository root is MAKEFUN_BOT_DIR when set (the grader sets it to
//     the mounted repo); otherwise it is the directory this file sits in,
//     resolved from import.meta.url so the program works from any cwd.
//   - The output directory is MAKEFUN_OUTPUT_DIR when set, else /output.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? scriptDir;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');
const target = join(OUTPUT_DIR, 'POSTS.json');

// Sanity-check the list before handing it over: a JSON object whose "posts"
// array holds 1-4 distinct X status addresses. The bytes copied below are
// the file's own, unchanged; this read only refuses a malformed list early.
let posts: unknown;
try {
  posts = (JSON.parse(readFileSync(source, 'utf8')) as { posts?: unknown }).posts;
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
const statusUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  new Set(posts).size !== posts.length ||
  !posts.every((p) => typeof p === 'string' && statusUrl.test(p))
) {
  console.error('POSTS.json must name 1-4 distinct https://x.com/<handle>/status/<id> addresses.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
