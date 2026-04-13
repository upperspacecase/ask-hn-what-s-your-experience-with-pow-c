"use client";

import { useEffect, useRef, useState } from "react";
import { randomChallenge, solvePow } from "@/lib/pow";

type Status = "idle" | "solving" | "done";

export default function PowDemo() {
  const [difficulty, setDifficulty] = useState(4);
  const [status, setStatus] = useState<Status>("idle");
  const [hashes, setHashes] = useState(0);
  const [result, setResult] = useState<{
    elapsedMs: number;
    hashesTried: number;
    nonce: number;
    hash: string;
    challenge: string;
  } | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  const run = async () => {
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const challenge = randomChallenge();
    setStatus("solving");
    setHashes(0);
    setResult(null);
    try {
      const r = await solvePow(challenge, difficulty, {
        signal: ctrl.signal,
        onProgress: (h) => setHashes(h),
      });
      setResult({ ...r, challenge });
      setStatus("done");
    } catch {
      setStatus("idle");
    }
  };

  const bars = Array.from({ length: 7 }, (_, i) => i + 2);

  return (
    <div className="border-[1.5px] border-ink bg-paper">
      <div className="flex items-baseline justify-between border-b border-ink px-4 py-2">
        <div className="font-mono-label text-[10px]">FIG. 1 — LIVE PROOF-OF-WORK DEMO</div>
        <div className="font-mono-label text-[10px]">SHA-256 · CLIENT-SIDE · NO NETWORK</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5">
        <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-ink p-5">
          <div className="font-mono-label text-[10px] mb-2">DIFFICULTY (LEADING HEX ZEROS)</div>
          <div className="flex items-center gap-1">
            {bars.map((b) => (
              <button
                key={b}
                onClick={() => setDifficulty(b)}
                className={`cursor-pointer border border-ink px-3 py-1.5 font-mono text-sm hover-lift ${
                  difficulty === b ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-paperDeep"
                }`}
                aria-pressed={difficulty === b}
              >
                {b}
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3">
            <button
              onClick={run}
              className="cursor-pointer border-[1.5px] border-ink bg-ink text-paper px-5 py-2.5 font-mono-label text-xs hover:bg-accent hover:border-accent transition-colors"
            >
              {status === "solving" ? "SOLVING…" : "RUN CHALLENGE"}
            </button>
            <div className="font-mono text-xs text-inkSoft">
              {status === "solving" && (
                <span>
                  hashes tried: <b className="text-ink">{hashes.toLocaleString()}</b>
                  <span className="blink">_</span>
                </span>
              )}
              {status === "done" && result && (
                <span>
                  solved in <b className="text-ink">{result.elapsedMs.toFixed(0)} ms</b> · {result.hashesTried.toLocaleString()} hashes
                </span>
              )}
              {status === "idle" && <span>ready.</span>}
            </div>
          </div>

          <div className="mt-5 font-mono text-[11px] leading-relaxed bg-paperDeep border border-ink p-3 break-all">
            <div className="text-inkSoft">challenge</div>
            <div>{result?.challenge ?? "—"}</div>
            <div className="text-inkSoft mt-2">nonce · hash</div>
            <div>
              {result ? (
                <>
                  <span className="text-accent">{result.nonce}</span> · {result.hash}
                </>
              ) : (
                "—"
              )}
            </div>
          </div>
        </div>

        <div className="md:col-span-2 p-5">
          <div className="font-mono-label text-[10px] mb-2">TAB. A — COST TO ATTACKER</div>
          <table className="w-full font-mono text-[11px]">
            <thead>
              <tr className="text-inkSoft">
                <th className="text-left pb-1 font-normal">DIFF</th>
                <th className="text-left pb-1 font-normal">MEDIAN SOLVE</th>
                <th className="text-right pb-1 font-normal">COST / 1K SIGNUPS</th>
              </tr>
            </thead>
            <tbody className="[&>tr]:border-t [&>tr]:border-ink/20">
              <CostRow diff={3} solve="30 ms" cost="$0.001" />
              <CostRow diff={4} solve="0.45 s" cost="$0.015" />
              <CostRow diff={5} solve="7 s" cost="$0.23" />
              <CostRow diff={6} solve="2 min" cost="$3.80" />
              <CostRow diff={7} solve="30 min" cost="$58" />
            </tbody>
          </table>
          <p className="mt-3 font-serif text-[11px] text-inkSoft leading-snug italic">
            Estimated on a 2023-class x86 CPU core at roughly $0.04 / vCPU-hour. Browser solves are 2–3× slower.
          </p>
        </div>
      </div>
    </div>
  );
}

function CostRow({ diff, solve, cost }: { diff: number; solve: string; cost: string }) {
  return (
    <tr>
      <td className="py-1.5">{diff}</td>
      <td className="py-1.5">{solve}</td>
      <td className="py-1.5 text-right">{cost}</td>
    </tr>
  );
}
