/*
 * Encrypts the password-protected case studies at build time.
 *
 * Reads   private/case-studies/<slug>.json   (the story content)
 *         private/assets/...                 (images and prototypes the stories use)
 * Writes  public/protected/meta.json         (salt and key settings, not secret)
 *         public/protected/<slug>.bin        (encrypted story)
 *         public/protected/a/<id>.bin        (encrypted files)
 *
 * The password is read from the CASE_STUDY_PASSWORD environment variable, or else
 * from private/password.txt. Neither is committed: private/ is gitignored, and the
 * repository is public, so the password must never be written in tracked files.
 *
 * public/protected/ (the encrypted output) IS committed, so the host can serve it
 * without ever seeing the plain case studies or the password. Where private/ is
 * absent (on the host), this script keeps the committed files and exits.
 * Where nothing changed since the last run, it also leaves them alone, so
 * running `npm run dev` doesn't rewrite every encrypted file.
 */
import { createHash, webcrypto } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { extname, join, relative } from "node:path";

const ITERATIONS = 310000;
const root = new URL("..", import.meta.url).pathname;
const privateDir = join(root, "private");
const outDir = join(root, "public", "protected");
const passwordFile = join(privateDir, "password.txt");
const stampFile = join(privateDir, ".encrypt-stamp");

if (!existsSync(join(privateDir, "case-studies"))) {
  if (!existsSync(join(outDir, "meta.json"))) {
    throw new Error("[case studies] No private/ folder and no committed public/protected/ files.");
  }
  console.log("[case studies] No private/ folder here, so the committed encrypted files are used as they are.");
  process.exit(0);
}

const password =
  process.env.CASE_STUDY_PASSWORD?.trim() ||
  (existsSync(passwordFile) ? readFileSync(passwordFile, "utf8").trim() : "");
if (!password) {
  throw new Error("[case studies] Set CASE_STUDY_PASSWORD or write the password in private/password.txt.");
}

/* Skip when the password and every private file are unchanged since the last run. */
const listFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(full);
    return full === stampFile ? [] : [full];
  });
const stamp = createHash("sha256");
stamp.update(password);
for (const file of listFiles(privateDir).sort()) {
  stamp.update(relative(privateDir, file));
  stamp.update(String(statSync(file).size));
  stamp.update(readFileSync(file));
}
const stampValue = stamp.digest("hex");
if (
  existsSync(stampFile) &&
  existsSync(join(outDir, "meta.json")) &&
  readFileSync(stampFile, "utf8").trim() === stampValue
) {
  console.log("[case studies] Nothing changed, so the encrypted files are left as they are.");
  process.exit(0);
}

const mimeTypes = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".html": "text/html",
};

const { subtle } = webcrypto;
const salt = webcrypto.getRandomValues(new Uint8Array(16));
const baseKey = await subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, [
  "deriveKey",
]);
const key = await subtle.deriveKey(
  { name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" },
  baseKey,
  { name: "AES-GCM", length: 256 },
  false,
  ["encrypt"],
);

const encrypt = async (bytes) => {
  const iv = webcrypto.getRandomValues(new Uint8Array(12));
  const cipher = new Uint8Array(await subtle.encrypt({ name: "AES-GCM", iv }, key, bytes));
  const out = new Uint8Array(iv.length + cipher.length);
  out.set(iv, 0);
  out.set(cipher, iv.length);
  return out;
};

rmSync(outDir, { recursive: true, force: true });
mkdirSync(join(outDir, "a"), { recursive: true });

const assetIds = new Map();
const encryptAsset = async (path) => {
  if (assetIds.has(path)) return assetIds.get(path);
  const file = join(privateDir, "assets", path);
  if (!existsSync(file)) throw new Error(`[case studies] Missing file: private/assets${path}`);
  const id = createHash("sha256").update(path).digest("hex").slice(0, 16);
  writeFileSync(join(outDir, "a", `${id}.bin`), await encrypt(readFileSync(file)));
  const ref = `enc:${id};${mimeTypes[extname(path).toLowerCase()] ?? "application/octet-stream"}`;
  assetIds.set(path, ref);
  return ref;
};

/* Replace every local file path in the story with a reference to its encrypted copy. */
const swapPaths = async (value) => {
  if (typeof value === "string") {
    if (value.startsWith("/images/") || value.startsWith("/prototypes/")) {
      const hashAt = value.indexOf("#");
      const path = hashAt === -1 ? value : value.slice(0, hashAt);
      const suffix = hashAt === -1 ? "" : value.slice(hashAt);
      return (await encryptAsset(path)) + suffix;
    }
    return value;
  }
  if (Array.isArray(value)) return Promise.all(value.map(swapPaths));
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = await swapPaths(v);
    return out;
  }
  return value;
};

const storyDir = join(privateDir, "case-studies");
const slugs = readdirSync(storyDir)
  .filter((name) => name.endsWith(".json"))
  .map((name) => name.replace(/\.json$/, ""));

for (const slug of slugs) {
  const story = JSON.parse(readFileSync(join(storyDir, `${slug}.json`), "utf8"));
  const sealed = await swapPaths(story);
  writeFileSync(join(outDir, `${slug}.bin`), await encrypt(new TextEncoder().encode(JSON.stringify(sealed))));
}

writeFileSync(
  join(outDir, "meta.json"),
  JSON.stringify({ v: 1, iterations: ITERATIONS, salt: Buffer.from(salt).toString("base64") }),
);
writeFileSync(stampFile, stampValue);
console.log(`[case studies] Encrypted ${slugs.length} case studies and ${assetIds.size} files.`);
