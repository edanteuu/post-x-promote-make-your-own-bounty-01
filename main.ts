// Entry for post-x-promote-make-your-own-bounty-01 (Node 22, standard library
// only): it reads POST.json from the repository root and copies it to
// /output/POST.json, where the gate reads the post's address. The entry is the
// post itself: one quote-tweet of make.fun's make-your-own-bounty post
// (https://x.com/makefunai/status/2124915864336236646) from @URSAprotocol, with
// a photo of its own attached and the play code in its text.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postPath = join(BOT_DIR, 'POST.json');
const post = JSON.parse(readFileSync(postPath, 'utf8')) as { url: string };
const isStatusAddress = (value: unknown): value is string =>
  typeof value === 'string' &&
  /^(https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/[0-9]+)$/.test(value);
if (!isStatusAddress(post.url)) {
  console.error('POST.json must name one X post address, https://x.com/<handle>/status/<id>');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
