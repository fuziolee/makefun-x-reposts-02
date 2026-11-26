// makefun-x-reposts-02 — entry program (Node 22, standard library only).
//
// The entry is the posts themselves: five quote posts from @fuziole5 on X, each
// quoting a different @makefunai pool post, each carrying @makefunai and the
// play code makefun-eggplant-seed-museum in its own words. This program does
// exactly one thing: copy POSTS.json from the repository root into the
// grader's output directory, where the gate reads it. It makes no network
// calls, reads no environment secrets, and writes nothing else, so its two
// runs always write the same bytes.
//
// Local run (mirrors the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(repoDir, 'POSTS.json');
const target = join(outDir, 'POSTS.json');

mkdirSync(outDir, { recursive: true });

let data: Buffer;
try {
  data = readFileSync(source);
} catch (err) {
  console.error(`cannot read ${source}: ${(err as Error).message}`);
  process.exit(1);
}

// Fail loudly on a malformed POSTS.json instead of silently passing one on:
// it must be an object of the form {"posts": [...]}.
let parsed: unknown;
try {
  parsed = JSON.parse(data.toString('utf8'));
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be an object of the form {"posts": [...]}');
  process.exit(1);
}

// Every post must be a well-formed X status URL before it is passed on:
// https://x.com/<handle>/status/<digits>. A mistyped or foreign URL would
// be refused by the gate, so fail loudly here naming the bad URL.
const postUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const posts = (parsed as { posts: unknown[] }).posts;
for (const url of posts) {
  if (typeof url !== 'string' || !postUrl.test(url)) {
    console.error(
      `POSTS.json contains an invalid X post URL: ${String(url)} (expected https://x.com/<handle>/status/<digits>)`,
    );
    process.exit(1);
  }
}

writeFileSync(target, data);
