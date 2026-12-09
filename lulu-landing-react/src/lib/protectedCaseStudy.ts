import type { StoryCaseStudy } from "../data/projects";

/*
 * Unlocks a password-protected case study in the browser.
 * The files in /protected are encrypted at build time (scripts/encrypt-case-studies.mjs);
 * without the right password they can't be read, even from the page's code.
 */

const PASSWORD_KEY = "case-study-password";

type Meta = { v: number; iterations: number; salt: string };

let metaPromise: Promise<Meta> | null = null;
const keys = new Map<string, Promise<CryptoKey>>();
const assetUrls = new Map<string, Promise<string>>();

const fromBase64 = (value: string) => Uint8Array.from(atob(value), (c) => c.charCodeAt(0));

const getMeta = () => {
  metaPromise ??= fetch("/protected/meta.json").then((response) => {
    if (!response.ok) throw new Error("Protected content is missing.");
    return response.json() as Promise<Meta>;
  });
  return metaPromise;
};

const getKey = (password: string) => {
  let key = keys.get(password);
  if (!key) {
    key = (async () => {
      const meta = await getMeta();
      const baseKey = await crypto.subtle.importKey(
        "raw",
        new TextEncoder().encode(password),
        "PBKDF2",
        false,
        ["deriveKey"],
      );
      return crypto.subtle.deriveKey(
        { name: "PBKDF2", salt: fromBase64(meta.salt), iterations: meta.iterations, hash: "SHA-256" },
        baseKey,
        { name: "AES-GCM", length: 256 },
        false,
        ["decrypt"],
      );
    })();
    keys.set(password, key);
  }
  return key;
};

const decryptFile = async (url: string, key: CryptoKey) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Protected content is missing.");
  const bytes = new Uint8Array(await response.arrayBuffer());
  return crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes.slice(0, 12) }, key, bytes.slice(12));
};

/* "enc:<id>;<mime>#rest" becomes "blob:...#rest" once the file is decrypted. */
const openAsset = (ref: string, key: CryptoKey) => {
  const hashAt = ref.indexOf("#");
  const head = hashAt === -1 ? ref : ref.slice(0, hashAt);
  const suffix = hashAt === -1 ? "" : ref.slice(hashAt);
  const [id, mime] = head.slice(4).split(";");
  let url = assetUrls.get(id);
  if (!url) {
    url = decryptFile(`/protected/a/${id}.bin`, key).then((plain) =>
      URL.createObjectURL(new Blob([plain], { type: mime })),
    );
    assetUrls.set(id, url);
  }
  return url.then((blobUrl) => blobUrl + suffix);
};

const openAssets = async (value: unknown, key: CryptoKey): Promise<unknown> => {
  if (typeof value === "string") return value.startsWith("enc:") ? openAsset(value, key) : value;
  if (Array.isArray(value)) return Promise.all(value.map((item) => openAssets(item, key)));
  if (value && typeof value === "object") {
    const entries = await Promise.all(
      Object.entries(value).map(async ([k, v]) => [k, await openAssets(v, key)] as const),
    );
    return Object.fromEntries(entries);
  }
  return value;
};

export class WrongPasswordError extends Error {}

export const unlockCaseStudy = async (slug: string, password: string) => {
  const key = await getKey(password);
  let plain: ArrayBuffer;
  try {
    plain = await decryptFile(`/protected/${slug}.bin`, key);
  } catch (error) {
    keys.delete(password);
    if (error instanceof Error && error.message === "Protected content is missing.") throw error;
    throw new WrongPasswordError("That password didn't work.");
  }
  const story = JSON.parse(new TextDecoder().decode(plain));
  return (await openAssets(story, key)) as StoryCaseStudy;
};

/* Remember the password for this browser tab, so other case studies open without asking again. */
export const rememberPassword = (password: string) => {
  try {
    sessionStorage.setItem(PASSWORD_KEY, password);
  } catch {
    /* storage can be unavailable; the visitor just types it again */
  }
};

export const rememberedPassword = () => {
  try {
    return sessionStorage.getItem(PASSWORD_KEY);
  } catch {
    return null;
  }
};

export const forgetPassword = () => {
  try {
    sessionStorage.removeItem(PASSWORD_KEY);
  } catch {
    /* nothing to forget */
  }
};
