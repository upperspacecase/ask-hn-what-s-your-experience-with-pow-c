"use client";

import { useState } from "react";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [project, setProject] = useState("");
  const [state, setState] = useState<"idle" | "submitting" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setState("err");
      setMessage("Enter a valid email.");
      return;
    }
    setState("submitting");
    try {
      const r = await fetch("/api/signup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, project }),
      });
      if (!r.ok) throw new Error(await r.text());
      setState("ok");
      setMessage("Sent. The comparison sheet plus integration guide are on the way.");
    } catch (err) {
      setState("err");
      setMessage("Could not send. Try again or email pow-c@mail.local directly.");
    }
  };

  if (state === "ok") {
    return (
      <div className="border-[1.5px] border-ink bg-ink text-paper p-6">
        <div className="font-mono-label text-[10px] mb-2">CONFIRMED — 00:{Math.floor(Math.random() * 60).toString().padStart(2, "0")} UTC</div>
        <h3 className="font-display text-3xl leading-tight mb-2">On the way.</h3>
        <p className="font-serif text-sm leading-relaxed max-w-md">
          {message} Reply with your project name and we will bench your current spam rate against
          difficulties 3–7 inside a week.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="border-[1.5px] border-ink bg-paper">
      <div className="border-b border-ink px-4 py-2 flex items-baseline justify-between">
        <div className="font-mono-label text-[10px]">SEND ME THE FULL COMPARISON</div>
        <div className="font-mono-label text-[10px] text-inkSoft">MCAPTCHA · ALTCHA · FRIENDLY · POW-C</div>
      </div>
      <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block">
          <span className="font-mono-label text-[10px] block mb-1">EMAIL</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@project.org"
            className="w-full bg-paperDeep border border-ink px-3 py-2.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ink/30"
          />
        </label>
        <label className="block">
          <span className="font-mono-label text-[10px] block mb-1">PROJECT (OPTIONAL)</span>
          <input
            type="text"
            value={project}
            onChange={(e) => setProject(e.target.value)}
            placeholder="Keila / Listmonk / Mailcoach / your own tool"
            className="w-full bg-paperDeep border border-ink px-3 py-2.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ink/30"
          />
        </label>
      </div>
      <div className="px-5 pb-5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <p className="font-serif text-[12px] text-inkSoft italic max-w-sm">
          No tracking. Single plain-text email with the benchmark sheet and a 40-line integration guide.
          Unsubscribe with a reply.
        </p>
        <button
          type="submit"
          disabled={state === "submitting"}
          className="cursor-pointer border-[1.5px] border-ink bg-accent text-paper px-5 py-2.5 font-mono-label text-xs hover:bg-ink transition-colors disabled:opacity-60"
        >
          {state === "submitting" ? "SENDING…" : "SEND THE SHEET →"}
        </button>
      </div>
      {state === "err" && (
        <div className="border-t border-ink px-5 py-2 font-mono text-[11px] text-accent">{message}</div>
      )}
    </form>
  );
}
