// Minimal SHA-256 PoW in the style of Altcha / mCaptcha: find a nonce N such that
// SHA256(challenge + ":" + N) starts with `difficulty` hex zeros.
// Works in any modern browser (WebCrypto) and in Node 19+.

export type PowResult = {
  nonce: number;
  hash: string;
  hashesTried: number;
  elapsedMs: number;
};

async function sha256Hex(input: string): Promise<string> {
  const enc = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", enc);
  const bytes = new Uint8Array(digest);
  let out = "";
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, "0");
  }
  return out;
}

export async function solvePow(
  challenge: string,
  difficulty: number,
  opts: { onProgress?: (hashes: number) => void; signal?: AbortSignal } = {}
): Promise<PowResult> {
  const target = "0".repeat(difficulty);
  const start = performance.now();
  let nonce = 0;
  let hash = "";
  let lastReport = 0;

  while (true) {
    if (opts.signal?.aborted) throw new Error("aborted");
    hash = await sha256Hex(`${challenge}:${nonce}`);
    if (hash.startsWith(target)) break;
    nonce++;
    if (opts.onProgress && nonce - lastReport >= 200) {
      lastReport = nonce;
      opts.onProgress(nonce);
    }
  }

  return {
    nonce,
    hash,
    hashesTried: nonce + 1,
    elapsedMs: performance.now() - start,
  };
}

export function randomChallenge(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function verifyPow(
  challenge: string,
  difficulty: number,
  nonce: number
): Promise<boolean> {
  const hash = await sha256Hex(`${challenge}:${nonce}`);
  return hash.startsWith("0".repeat(difficulty));
}
