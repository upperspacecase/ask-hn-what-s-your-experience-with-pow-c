import PowDemo from "@/components/PowDemo";
import SignupForm from "@/components/SignupForm";
import PressArt from "@/components/PressArt";

export default function Home() {
  return (
    <main className="min-h-screen">
      <TopBar />
      <TickerBar />

      <section className="mx-auto max-w-[1280px] px-5 md:px-8 pt-8 md:pt-10 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(280px,400px)] gap-6 lg:gap-10 items-start">
          <SideRail />
          <Hero />
          <div className="hidden lg:block">
            <PressArt />
          </div>
        </div>

        <div className="lg:hidden mt-6">
          <PressArt />
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6 lg:gap-10 border-t-2 border-ink pt-6">
          <aside>
            <div className="font-mono-label text-[10px] mb-2">ABSTRACT</div>
            <p className="font-serif text-[13px] leading-relaxed text-inkSoft italic">
              A proof-of-work library that ships as a dependency inside OSS newsletter and
              form tools — not as a third service for every operator to deploy, monitor and
              upgrade. Signup-form adapters for Keila, Listmonk, and Mailcoach. Written in
              TypeScript. MIT licensed. No outbound calls.
            </p>
          </aside>

          <div className="space-y-6">
            <PowDemo />
            <Objections />
            <SignupForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function TopBar() {
  return (
    <div className="border-b border-ink">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-2.5 flex items-center justify-between font-mono-label text-[10px]">
        <div>01 / 07</div>
        <div className="hidden md:block">POW-C — A COMMUNITY DIALOGUE — ISSUE N° 04 — VOL. 01</div>
        <div>APR 13, 2026 · 14:02:05 UTC</div>
      </div>
    </div>
  );
}

function TickerBar() {
  return (
    <div className="border-b-2 border-ink bg-paperDeep overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-2 font-mono-label text-[10px] whitespace-nowrap overflow-hidden text-ellipsis">
        FORMS, SPAM, AND THE PROOF-OF-WORK DEBATE — ASK HN · EXPERIENCE POW CAPTCHAS — KEILA · LISTMONK · MAILCOACH — EU-HOSTED · GDPR-FIRST — NO US CAPTCHA CALLS —
      </div>
    </div>
  );
}

function SideRail() {
  return (
    <aside className="hidden lg:flex flex-col items-start pt-2">
      <div
        className="font-mono-label text-[10px] text-inkSoft"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        A COMMUNITY DIALOGUE — ISSUE N° 04 — VOL. 01
      </div>
    </aside>
  );
}

function Hero() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <span className="inline-block w-2 h-2 bg-accent" aria-hidden />
        <span className="font-mono-label text-[10px]">
          ISSUE N° 04 — FOR OSS MAINTAINERS
        </span>
      </div>

      <h1 className="font-display text-[14vw] md:text-[9.5rem] lg:text-[11rem] leading-[0.86] tracking-tight">
        <span className="block">ASK HN:</span>
        <span className="block">PoW</span>
        <span className="block">that ships</span>
        <span className="block">
          <span className="headline-stroke">inside</span>
          <span className="italic"> your</span>
        </span>
        <span className="block">OSS tool<span className="text-accent">.</span></span>
      </h1>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-end">
        <p className="font-serif text-[18px] md:text-[19px] leading-snug max-w-[56ch]">
          We made signup spam cost bots <span className="font-semibold">$0.03 each</span> — without a single
          US CAPTCHA call, a second service to deploy, or a line of JavaScript in your release notes.
          Below is the live proof-of-work, the parameter table that got us there, and the short
          story of why Altcha and mCaptcha do not fit inside a <em>single-binary</em> OSS newsletter tool.
        </p>
        <div className="font-mono-label text-[10px] text-inkSoft md:text-right md:min-w-[180px]">
          <div>TYPESET IN INTER</div>
          <div>&amp; SOURCE SERIF PRO</div>
          <div className="mt-2">ISSN 2026-0413</div>
          <div>REF · POW-C-004</div>
        </div>
      </div>

      <div className="mt-6 rule-thick" />
      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-label text-[10px] text-inkSoft">
        <span>BUILT WITH INPUT FROM MAINTAINERS ADJACENT TO:</span>
        <LogoBadge name="KEILA" />
        <LogoBadge name="LISTMONK" />
        <LogoBadge name="MAILCOACH" />
        <span>— EU-HOSTED · GDPR-FIRST</span>
      </div>
    </div>
  );
}

function LogoBadge({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-block w-1.5 h-1.5 bg-ink" />
      <span className="text-ink">{name}</span>
    </span>
  );
}

function Objections() {
  const items = [
    {
      q: "Altcha already does this.",
      a: "Altcha ships as a widget plus a server SDK. POW-C ships as a single dependency inside your release — operators add nothing to their stack.",
    },
    {
      q: "mCaptcha is already self-hostable.",
      a: "mCaptcha is a separate service to run, monitor, and upgrade. POW-C runs inside your tool's process, with the same uptime as the form it protects.",
    },
    {
      q: "Why trust a brand-new MVP?",
      a: "MIT license, no outbound calls, no vendor lock-in. Rip it out in one commit if it underperforms in your benchmarks.",
    },
  ];
  return (
    <div className="border-[1.5px] border-ink">
      <div className="border-b border-ink px-4 py-2 flex items-baseline justify-between">
        <div className="font-mono-label text-[10px]">CORRESPONDENCE — OBJECTIONS &amp; REPLIES</div>
        <div className="font-mono-label text-[10px] text-inkSoft">p. 03</div>
      </div>
      <div className="divide-y divide-ink/80">
        {items.map((it, i) => (
          <div key={i} className="grid grid-cols-[60px_1fr] md:grid-cols-[90px_1fr]">
            <div className="border-r border-ink/60 p-4 font-mono-label text-[10px] text-inkSoft">
              N° {String(i + 1).padStart(2, "0")}
            </div>
            <div className="p-4">
              <div className="font-display text-xl md:text-[26px] leading-tight mb-1">
                “{it.q}”
              </div>
              <p className="font-serif text-[14px] leading-relaxed text-inkSoft">{it.a}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t-2 border-ink">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 font-mono-label text-[10px] text-inkSoft">
        <div>
          <div className="mb-1">COLOPHON</div>
          <p className="font-serif not-italic normal-case tracking-normal text-[13px] text-ink leading-relaxed">
            POW-C is a proof-of-work anti-spam library for OSS newsletter and form tools. MIT-licensed,
            written in TypeScript, ~3 KB gzipped client-side. No outbound calls, no vendor lock-in.
          </p>
        </div>
        <div>
          <div className="mb-1">READING LIST</div>
          <ul className="font-serif not-italic normal-case tracking-normal text-[13px] text-ink space-y-1">
            <li>— Altcha vs. mCaptcha vs. Friendly Captcha (benchmark sheet, sent on signup)</li>
            <li>— Forty-line integration guide for Keila / Listmonk / Mailcoach</li>
            <li>— Why PoW difficulty is not a security control, but a pricing lever</li>
          </ul>
        </div>
        <div>
          <div className="mb-1">CONTACT</div>
          <p className="font-serif not-italic normal-case tracking-normal text-[13px] text-ink leading-relaxed">
            Run by two maintainers. Reply to any email for the comparison sheet. Ask HN thread · GitHub · RSS.
          </p>
          <div className="mt-3 rule-thin" />
          <div className="mt-2">© 2026 POW-C · NO FABRICATION, NO TRACKING, NO VENDORS</div>
        </div>
      </div>
    </footer>
  );
}
