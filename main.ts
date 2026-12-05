// SOL Tomorrow: The Sharpest Call Wins — entry program.
// Writes one Solana price call for tomorrow (Sat 6 Dec 2026):
// a concrete target, a market thesis and an invalidation level
// (1-300 characters, one or two sentences) to /output/entry.txt.
//
// Grounding (checked 5 Dec 2026, ~07:10 WIB): SOL trades near $56.50,
// down ~17% in 24h after an NSA advisory on quantum-resistant
// cryptography (2 Dec) and warnings from major AI firms triggered a
// market-wide crash — BTC toward $51k, $2B+ liquidations, $56.5M of
// SOL longs flushed, intraday low $52. Solana answered with a
// post-quantum roadmap targeting mainnet by 31 Mar 2027, and spot
// buying is reported to be increasing into the flush. The call:
// reclaim of $60 — the broken 2026 low ($60.11) — on dip-buying
// and short-covering as the panic eases.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "SOL reclaims $60 tomorrow as dip-buyers and short-covering lift it off the $52 flush, with Solana's March 2027 post-quantum roadmap easing the panic; a daily close below $52 invalidates the call.";

// The sealed scorer only accepts 1-300 characters of non-whitespace
// text in one or two sentences. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 300) {
    throw new Error(
      `entry line must be 1-300 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("entry line must not contain control characters");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  const sentences = line
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error(
      `entry must be 1-2 sentences, got ${sentences.length}`,
    );
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
