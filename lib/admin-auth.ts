/**
 * Login for the private admin panel (/admin).
 *
 * The username, password and signing secret live in environment variables
 * (ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_SESSION_SECRET), never in the code:
 * the repository is public. Uses Web Crypto so it runs in the proxy and in
 * route handlers alike.
 */

export const SESSION_COOKIE = "brics_admin";
export const SESSION_MAX_AGE = 60 * 60 * 12; // 12 hours

const encoder = new TextEncoder();

async function hmac(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return Array.from(new Uint8Array(signature), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Compares two strings in constant time by comparing their HMACs. */
async function safeEqual(a: string, b: string, secret: string): Promise<boolean> {
  const [x, y] = await Promise.all([hmac(secret, a), hmac(secret, b)]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

function config() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!username || !password || !secret || secret.length < 32) return null;
  return { username, password, secret };
}

export function adminConfigured(): boolean {
  return config() !== null;
}

export async function checkCredentials(username: string, password: string): Promise<boolean> {
  const c = config();
  if (!c) return false;
  const [userOk, passOk] = await Promise.all([
    safeEqual(username.trim().toLowerCase(), c.username.trim().toLowerCase(), c.secret),
    safeEqual(password, c.password, c.secret),
  ]);
  return userOk && passOk;
}

export async function createSession(): Promise<string> {
  const c = config();
  if (!c) throw new Error("Admin login is not configured");
  const expires = String(Date.now() + SESSION_MAX_AGE * 1000);
  return `${expires}.${await hmac(c.secret, expires)}`;
}

export async function verifySession(token: string | undefined): Promise<boolean> {
  const c = config();
  if (!c || !token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  return safeEqual(signature, await hmac(c.secret, expires), c.secret);
}
