"use client";

import Link from "next/link";

const tools = [
  { title: "Image Studio", detail: "Create images from prompts and visual references.", href: "/studio/image", mark: "✳", tone: "lime" },
  { title: "Video Studio", detail: "Turn ideas and still images into moving scenes.", href: "/studio/video", mark: "▶", tone: "violet" },
  { title: "Voice Studio", detail: "Create narration, voiceovers and audio content.", href: "/studio/audio", mark: "◖", tone: "blue" },
  { title: "Creative Workflows", detail: "Bring repeatable creative steps into one workspace.", href: "/studio/workflows", mark: "⌘", tone: "amber" },
];

const capabilities = [
  ["One creative home", "Move between image, video, audio and workflow tools without juggling separate products."],
  ["Bring your own direction", "Start with a prompt, add reference media, and shape the result around your idea."],
  ["A workspace that grows", "Keep the experience organised as more creative tools and connected engines are added."],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b09] text-[#f4f6f0] selection:bg-[#d6f269] selection:text-[#101510]">
      <div className="pointer-events-none fixed inset-0 opacity-40" aria-hidden="true">
        <div className="absolute -top-56 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[#d6f269]/10 blur-[140px]" />
        <div className="absolute right-[-180px] top-[38%] h-[420px] w-[420px] rounded-full bg-[#7d8bff]/10 blur-[130px]" />
      </div>
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="FaceHub home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl border border-[#d6f269]/30 bg-[#d6f269]/10 text-lg font-semibold text-[#d6f269]">F</span>
          <span className="text-lg font-semibold tracking-[-0.04em]">FaceHub<span className="text-[#d6f269]">.</span></span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-white/55 md:flex">
          <a href="#studio" className="transition hover:text-white">Studios</a>
          <a href="#why-facehub" className="transition hover:text-white">Why FaceHub</a>
          <a href="#start" className="transition hover:text-white">Get started</a>
        </nav>
        <Link href="/studio" className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium transition hover:border-[#d6f269]/60 hover:bg-white/5">Open workspace <span aria-hidden="true">↗</span></Link>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:pb-32 lg:pt-24">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d6f269]/20 bg-[#d6f269]/[0.07] px-3.5 py-2 text-xs tracking-wide text-[#d6f269]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d6f269]" /> YOUR CREATIVE WORKSPACE
          </div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.065em] sm:text-6xl lg:text-[76px]">
            Your next idea
            <span className="block text-[#d6f269]">starts here.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-white/55 sm:text-lg">
            A unified space to create images, bring stories to life with video, shape sound and build repeatable creative workflows.
          </p>
          <div id="start" className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/studio" className="rounded-full bg-[#d6f269] px-7 py-3.5 text-sm font-semibold text-[#101510] shadow-[0_10px_40px_rgba(214,242,105,.13)] transition hover:-translate-y-0.5 hover:bg-[#e4ff8b]">Enter FaceHub <span aria-hidden="true">→</span></Link>
            <a href="#studio" className="rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-white/75 transition hover:border-white/30 hover:bg-white/5">Explore the studios</a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs text-white/40">
            <span>IMAGE CREATION</span><span>VIDEO GENERATION</span><span>VOICE & AUDIO</span><span>WORKFLOWS</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute -inset-5 rounded-[36px] border border-white/[0.06] bg-white/[0.015] blur-sm" />
          <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#111612]/90 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-5">
            <div className="flex items-center justify-between border-b border-white/10 px-1 pb-4">
              <div><p className="text-xs text-white/35">FACEHUB WORKSPACE</p><p className="mt-1 text-sm font-medium">Creative dashboard</p></div>
              <span className="rounded-full border border-[#d6f269]/20 bg-[#d6f269]/10 px-3 py-1 text-[10px] text-[#d6f269]">ALL IN ONE</span>
            </div>
            <div className="grid grid-cols-2 gap-3 py-4">
              <div className="col-span-2 flex min-h-[190px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(ellipse_at_75%_20%,rgba(214,242,105,.22),transparent_38%),linear-gradient(135deg,#202a20,#101511_65%)] p-5">
                <div className="flex items-center justify-between"><span className="text-xs text-white/50">01 / IMAGE STUDIO</span><span className="text-[#d6f269]">✳</span></div>
                <div><p className="max-w-[260px] text-2xl font-medium leading-tight tracking-tight">Imagine it.<br/>Make it real.</p><p className="mt-2 text-xs text-white/45">Prompt · References · Variations</p></div>
              </div>
              <div className="min-h-[130px] rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_80%_20%,rgba(151,132,255,.25),transparent_50%),#171522] p-4">
                <span className="text-lg text-[#b8aaff]">▶</span><p className="mt-8 text-sm font-medium">Video Studio</p><p className="mt-1 text-[11px] text-white/40">Motion & storytelling</p>
              </div>
              <div className="min-h-[130px] rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_80%_20%,rgba(94,176,255,.22),transparent_50%),#111a22] p-4">
                <span className="text-lg text-[#83c7ff]">◖</span><p className="mt-8 text-sm font-medium">Voice Studio</p><p className="mt-1 text-[11px] text-white/40">Speech & sound</p>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 px-4 py-3"><span className="text-xs text-white/45">One place for your creative work</span><span className="text-xs text-[#d6f269]">FaceHub ↗</span></div>
          </div>
          <div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-white/10 bg-[#171e18]/95 px-4 py-3 shadow-xl backdrop-blur sm:block"><p className="text-[10px] text-white/40">YOUR IDEAS</p><p className="mt-1 text-sm font-medium">One connected workspace</p></div>
        </div>
      </section>

      <section id="studio" className="relative z-10 border-y border-white/[0.07] bg-white/[0.018]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div><p className="text-xs font-medium tracking-[.22em] text-[#d6f269]">THE STUDIOS</p><h2 className="mt-3 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">Everything starts with an idea.</h2></div>
            <p className="max-w-sm text-sm leading-6 text-white/45">Choose a creative space and continue from one connected FaceHub experience.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((tool, index) => (
              <Link key={tool.title} href={tool.href} className="group rounded-2xl border border-white/10 bg-[#101511]/80 p-5 transition duration-200 hover:-translate-y-1 hover:border-[#d6f269]/35 hover:bg-[#151d16]">
                <div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-xl text-[#d6f269]">{tool.mark}</span><span className="text-xs text-white/25">0{index + 1}</span></div>
                <h3 className="mt-8 text-lg font-medium">{tool.title}</h3><p className="mt-2 min-h-[48px] text-sm leading-6 text-white/45">{tool.detail}</p>
                <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs text-white/45"><span>Open studio</span><span className="transition group-hover:translate-x-1 group-hover:text-[#d6f269]">→</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="why-facehub" className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-xs font-medium tracking-[.22em] text-[#d6f269]">BUILT AROUND YOUR FLOW</p><h2 className="mt-3 max-w-md text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-4xl">Less switching.<br/>More creating.</h2></div>
          <div className="grid gap-7 sm:grid-cols-3">
            {capabilities.map(([title, detail], i) => <div key={title} className="border-t border-white/15 pt-5"><p className="text-xs text-[#d6f269]">0{i + 1}</p><h3 className="mt-4 text-base font-medium">{title}</h3><p className="mt-3 text-sm leading-6 text-white/45">{detail}</p></div>)}
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Link href="/" className="font-semibold tracking-tight text-white/75">FaceHub<span className="text-[#d6f269]">.</span></Link>
          <span>A creative workspace for what comes next.</span>
          <Link href="/studio" className="transition hover:text-[#d6f269]">Open workspace ↗</Link>
        </div>
      </footer>
    </main>
  );
}
