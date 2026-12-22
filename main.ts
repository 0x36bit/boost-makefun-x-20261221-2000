// Boost make.fun's newest posts on X — entry program.
//
// The judge runs this file and then reads POSTS.json from the output
// directory. Our job is therefore small but exact: take the POSTS.json
// that ships with this repository and copy it, byte for byte, into the
// output directory the harness points us at.
//
// Environment contract (from the bounty kit RULES):
//   MAKEFUN_BOT_DIR    directory containing this bot's files (POSTS.json)
//   MAKEFUN_OUTPUT_DIR directory the judge reads results from (/output)

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/** Resolve the directory that holds POSTS.json. */
function resolveBotDir(): string {
  const fromEnv = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv && existsSync(join(fromEnv, "POSTS.json"))) return fromEnv;
  if (existsSync(join(".", "POSTS.json"))) return ".";
  return fromEnv ?? ".";
}

/** Resolve where the judge expects POSTS.json to land. */
function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

/** Validate the posts payload before copying anything. */
function validatePosts(raw: string): string[] {
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("POSTS.json must be a JSON object");
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length === 0) {
    throw new Error('POSTS.json must contain a non-empty "posts" array');
  }
  const seen = new Set<string>();
  for (const post of posts) {
    if (
      typeof post !== "string" ||
      !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)
    ) {
      throw new Error(`invalid post URL in POSTS.json: ${String(post)}`);
    }
    if (seen.has(post)) {
      throw new Error(`duplicate post URL in POSTS.json: ${post}`);
    }
    seen.add(post);
  }
  return posts as string[];
}

function main(): void {
  const botDir = resolveBotDir();
  const outputDir = resolveOutputDir();
  const source = join(botDir, "POSTS.json");
  const destination = join(outputDir, "POSTS.json");

  const posts = validatePosts(readFileSync(source, "utf8"));

  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, destination);

  // Read the copy back: the judge only sees the output directory, so a
  // truncated or stale file there would silently zero the entry.
  const copied = readFileSync(destination, "utf8");
  if (copied !== readFileSync(source, "utf8")) {
    throw new Error(`copied POSTS.json at ${destination} differs from source`);
  }
  validatePosts(copied);

  console.log(`copied ${posts.length} post URL(s) to ${destination}`);
  for (const post of posts) console.log(`  ${post}`);
}

try {
  main();
} catch (error) {
  console.error(`boost-x entry failed: ${(error as Error).message}`);
  process.exitCode = 1;
}
