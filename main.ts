// Entry program for the make.fun bounty boost-x-daily-20261203-0800
// ("Boost make.fun's newest posts on X").
//
// What it does: it reads POSTS.json from the repository root and writes an
// exact byte-for-byte copy of it to the output directory as
// POSTS.json, then exits 0. That is all the program has to do — the entry
// itself is the X posts: up to 4 quote posts from one public account
// (@shanumdi), each quoting or replying directly to a different one of
// @makefunai's newest posts (pool floor:
// https://x.com/makefunai/status/2127714998575321542), each carrying
// make.fun or @makefunai and one of this account's play codes in its own
// words, with @shanumdi liking each @makefunai post it answers. The house
// reads POSTS.json from this repository and the posts' reposts, quotes and
// likes from X; nothing this program writes is scored.
//
// Node 22, standard library only, no network, no wall clock, no random
// input: the same POSTS.json always produces the same output bytes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

// Read the list exactly as stored, so the copy is byte-identical to the
// repository file. Parsing it first only validates the shape the house
// expects (an object with a "posts" array); the bytes written out are the
// bytes read in, untouched, which keeps two runs identical.
let raw: string;
try {
  raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be an object with a "posts" array.');
  process.exit(1);
}

writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw, 'utf8');
