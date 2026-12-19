// Boost X Daily entry, edition 20261219-2000.
// Four quote posts from @mulan2009 answer the four newest main pool posts
// from @makefunai at build time: Git City 2134279904997027985, Scribbble
// 2134216461879280122, FootballGPT 2133892349948563796 and AI Renamer
// 2133461849278713978. Each target was liked from the same account before
// its quote was posted, and each quote carries @makefunai plus one play
// code. The floor post for this edition is 2130763312912814529.
//
// Scoring happens outside this program, on the posts themselves. This
// program reads POSTS.json from the repository root, checks it names
// between one and four X post addresses from @mulan2009, copies the file
// byte for byte into the output directory and exits zero.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(botDir, 'POSTS.json');

let parsed: { posts?: unknown };
try {
  parsed = JSON.parse(readFileSync(sourcePath, 'utf8')) as { posts?: unknown };
} catch (error) {
  console.error(`cannot read POSTS.json in ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}

const posts = parsed.posts;
const addressPattern = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  posts.some((post) => typeof post !== 'string' || !addressPattern.test(post))
) {
  console.error('POSTS.json must list 1 to 4 X post addresses');
  process.exit(1);
}
if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json must not repeat a post address');
  process.exit(1);
}

const handles = new Set(
  (posts as string[]).map((post) => post.split('/')[3].toLowerCase()),
);
if (handles.size !== 1 || !handles.has('mulan2009')) {
  console.error('POSTS.json must name posts from @mulan2009 only');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, 'POSTS.json'));
console.log(`handed over ${posts.length} post addresses`);
