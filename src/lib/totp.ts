import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

// Six-digit codes from an authenticator app (Google Authenticator, Microsoft
// Authenticator, 1Password…), the standard "TOTP" way: a shared secret and
// the time, so nothing is sent by text or email.

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export function newTotpSecret() {
  const bytes = randomBytes(20);
  let bits = "";
  for (const b of bytes) bits += b.toString(2).padStart(8, "0");
  let out = "";
  for (let i = 0; i + 5 <= bits.length; i += 5) out += ALPHABET[parseInt(bits.slice(i, i + 5), 2)];
  return out;
}

function decode(secret: string) {
  let bits = "";
  for (const ch of secret.replace(/[\s=]/g, "").toUpperCase()) {
    const v = ALPHABET.indexOf(ch);
    if (v < 0) continue;
    bits += v.toString(2).padStart(5, "0");
  }
  const bytes: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8), 2));
  return Buffer.from(bytes);
}

function codeAt(secret: string, counter: number) {
  const msg = Buffer.alloc(8);
  msg.writeBigUInt64BE(BigInt(counter));
  const h = createHmac("sha1", decode(secret)).update(msg).digest();
  const o = h[h.length - 1] & 15;
  const n = ((h[o] & 0x7f) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3];
  return String(n % 1_000_000).padStart(6, "0");
}

// The 30-second step the code matches (allowing one step either side for a
// phone clock that's slightly off), or null.
export function matchTotp(secret: string, code: string, now = Date.now()): number | null {
  const given = code.replace(/\D/g, "");
  if (given.length !== 6) return null;
  const step = Math.floor(now / 30_000);
  for (const s of [step, step - 1, step + 1]) {
    const want = codeAt(secret, s);
    if (timingSafeEqual(Buffer.from(want), Buffer.from(given))) return s;
  }
  return null;
}

export function otpauthUrl(secret: string, account: string) {
  return `otpauth://totp/${encodeURIComponent(`PlatedUp Admin:${account}`)}?secret=${secret}&issuer=${encodeURIComponent("PlatedUp Admin")}&algorithm=SHA1&digits=6&period=30`;
}
