// 1 Prompt Art entry: publish the X post that invites people to the
// shared painting. The grader reads /output/POSTS.json; keep this
// program dependency-free so it runs in a clean sandbox offline.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const postsUrl = new URL("./POSTS.json", import.meta.url);
const parsed = JSON.parse(readFileSync(postsUrl, "utf8")) as {
  posts?: unknown;
};
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json must list at least one X post URL");
}
if (parsed.posts.length > 4) {
  // Keep the entry to the handful of posts the bounty reads; fail
  // loudly instead of letting extras be silently ignored.
  throw new Error("POSTS.json lists more than four posts");
}
if (new Set(parsed.posts).size !== parsed.posts.length) {
  // A repeated URL can only be a paste error; refuse it here instead
  // of handing the grader a list with a duplicate entry.
  throw new Error("POSTS.json lists the same X post URL twice");
}
for (const post of parsed.posts) {
  if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
    throw new Error(`Not an X post URL: ${String(post)}`);
  }
}

mkdirSync("/output", { recursive: true });
copyFileSync(postsUrl, "/output/POSTS.json");
console.log(`POSTS.json copied (${parsed.posts.length} post)`);
