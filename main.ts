// 1 Prompt Art entry: hand the grader the single X post that invites
// people to the shared painting at 1prompt.art. The bounty reads
// POST.json (one post, bound to this account by its play code), so
// this program validates that file and copies it to /output/POST.json.
// Dependency-free and offline so it runs in a clean grader sandbox.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const postUrl = new URL("./POST.json", import.meta.url);
const parsed = JSON.parse(readFileSync(postUrl, "utf8")) as {
  url?: unknown;
};

if (typeof parsed.url !== "string") {
  throw new Error('POST.json must be {"url": "https://x.com/<handle>/status/<id>"}');
}

// Exactly one canonical post URL: handle, then /status/, then the
// numeric id. Query strings and trailing paths are paste errors that
// would break the grader's lookup, so refuse them here.
const match = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/.exec(
  parsed.url,
);
if (!match) {
  throw new Error(`Not a canonical X post URL: ${parsed.url}`);
}

mkdirSync("/output", { recursive: true });
copyFileSync(postUrl, "/output/POST.json");
console.log(`POST.json copied (@${match[1]} status ${match[2]})`);
