// Entry program for boost-x-daily-20261219-2000.
// The four quotes in POSTS.json answer Git City, Scribbble, FootballGPT
// and AI Renamer, the newest main @makefunai pool posts when this entry
// was built on 20 December 2026. Their target ids, in order, are
// 2134279904997027985, 2134216461879280122, 2133892349948563796 and
// 2133461849278713978. Every target was liked by @mulan2009 first.
// Scoring reads the posts on X, so this file only has one job: check the
// list, then hand an exact copy of POSTS.json to the output folder.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const listPath = join(sourceDir, 'POSTS.json');

function fail(message: string): never {
  console.error(`boost-x entry: ${message}`);
  process.exit(1);
}

let rawList = '';
try {
  rawList = readFileSync(listPath, 'utf8');
} catch {
  fail(`POSTS.json is not readable in ${sourceDir}`);
}

if (rawList.trim().length === 0) fail('POSTS.json is empty');

let document: { posts?: unknown } = {};
try {
  document = JSON.parse(rawList) as { posts?: unknown };
} catch {
  fail('POSTS.json is not valid JSON');
}

const entries = document.posts;
if (!Array.isArray(entries) || entries.length === 0 || entries.length > 4) {
  fail('the list must hold between one and four addresses');
}

const statusPattern = /^https:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const seenIds = new Set<string>();
for (const entry of entries) {
  if (typeof entry !== 'string') fail('every address must be a string');
  const match = statusPattern.exec(entry);
  if (!match) fail(`not an X status address: ${entry}`);
  if (match[1].toLowerCase() !== 'mulan2009') {
    fail('every quote must come from @mulan2009');
  }
  if (seenIds.has(match[2])) fail(`status ${match[2]} is listed twice`);
  seenIds.add(match[2]);
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(listPath, join(targetDir, 'POSTS.json'));
console.log(`boost-x entry: ${entries.length} quote addresses handed over`);
