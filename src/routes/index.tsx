import type * as React from "react";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, animate, useInView as useInViewFM } from "framer-motion";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, CreditCard, Activity, ShieldCheck, Zap } from "lucide-react";
import { ConnectWalletButton } from "@/components/connect-wallet";
import { PhantomIcon, SolflareIcon } from "@/components/wallet-icons";
const MEDIA = "https://qclay.design/lovable/codeba/";
const ICONS = "https://qclay.design/lovable/codeba/icons/";
const BARS = "https://qclay.design/lovable/codeba/bars/";
const bgAsset = { url: MEDIA + "Bg.png" };
const womanAsset = { url: MEDIA + "woman.png" };
const cardAsset = { url: MEDIA + "Card.png" };
const dash01 = { url: MEDIA + "01.svg" };
const dash02 = { url: MEDIA + "dash02.svg" };
const dashLine = { url: MEDIA + "Line.svg" };
const dashCard3 = { url: MEDIA + "Card_3.png" };
const dashCard3Pink = { url: MEDIA + "Card_3pink.png" };
const dashCard4 = { url: MEDIA + "Card_4.png" };
const dashCard5 = { url: MEDIA + "Card_5.png" };
const logoUrl = ICONS + "Logo.svg";
const logo2Url = ICONS + "Logo2.svg";
const logo3Url = ICONS + "Logo3.svg";
const macDotUrl = ICONS + "MacDot.svg";
const typeUrl = ICONS + "type.svg";
const imagePlusUrl = ICONS + "image-plus.svg";
const mousePointerUrl = ICONS + "mouse-pointer.svg";
const squareUrl = ICONS + "square.svg";
const plusUrl = ICONS + "plus.svg";
const searchUrl = ICONS + "search.svg";
const srUrl = ICONS + "Sr.svg";
const nmUrl = ICONS + "Nm.svg";
const threeDotUrl = ICONS + "ThreeDot.svg";
const blueArrowUrl = ICONS + "blueArrow.svg";
const whiteCursorUrl = ICONS + "WhiteCursor.svg";
const copyUrl = ICONS + "Copy.svg";
const usersRoundUrl = ICONS + "users-round.svg";
const webhookUrl = ICONS + "webhook.svg";
const codeXmlUrl = ICONS + "code-xml.svg";
const checkMarkUrl = ICONS + "CheckMark.svg";
const figmaLogoUrl = ICONS + "figma.svg";
const whiteArrowUpRightUrl = ICONS + "WhiteArrowUpRight.svg";
const barUrls: string[] = [0, 1, 2, 3, 4, 5].map((i) => `${BARS}bar${i}.svg`);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RELAYR — The Payments & Access Layer for Robots" },
      { name: "description", content: "Stripe for Robots — drop-in SDK for per-action billing, live access sessions, token rewards, and instant settlement on Solana." },
    ],
  }),
  component: Index,
});

const navItems = [
  { label: "Product", active: true },
  { label: "How it works", active: false },
  { label: "Tokenomics", active: false },
  { label: "Roadmap", active: false },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 2100);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="relative w-full bg-black overflow-hidden">
      {/* Hero */}
      <div className="relative">
      {/* Header */}
      <header className="flex items-center px-[20px] pt-6">

        <a href="/" className="shrink-0 anim-rise" style={{ animationDelay: "480ms" }}>
          <img src={logoUrl} alt="Logo" width={48} height={48} />
        </a>
        <nav className="hidden md:flex items-center gap-[30px] ml-[80px]">
          {navItems.map((item, i) => (
            <a
              key={item.label}
              href="#"
              className={`text-[15px] text-neutral-100 ${item.active ? "opacity-100" : "opacity-50"} hover:opacity-100 transition-opacity anim-rise`}
              style={{ animationDelay: `${600 + i * 60}ms` }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto hidden md:flex items-center gap-3 anim-pop" style={{ animationDelay: "900ms" }}>
          <ConnectWalletButton />
          <Link to="/dashboard" className="bg-white text-black rounded-lg py-[11px] px-[20px] text-[15px] font-medium hover:bg-neutral-200 transition-colors">
            Dashboard
          </Link>
        </div>
        {/* Mobile burger */}
        <button
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
          className="ml-auto md:hidden flex flex-col gap-1.5 p-2 anim-pop"
          style={{ animationDelay: "600ms" }}
        >
          <span className="block w-6 h-0.5 bg-neutral-100" />
          <span className="block w-6 h-0.5 bg-neutral-100" />
          <span className="block w-6 h-0.5 bg-neutral-100" />
        </button>
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] bg-black md:hidden flex flex-col p-6">
          <div className="flex items-center justify-between">
            <img src={logoUrl} alt="Logo" width={48} height={48} />
            <button
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="p-2 text-neutral-100 text-3xl leading-none"
            >
              ×
            </button>
          </div>
          <nav className="flex flex-col gap-6 mt-12">
            {navItems.map((item) => (
              <a
                key={item.label}
                href="#"
                onClick={() => setMenuOpen(false)}
                className="text-3xl text-neutral-100 font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3">
            <ConnectWalletButton className="w-full justify-center h-12 text-base" />
            <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="bg-white text-black rounded-lg py-4 text-base font-medium text-center">
              Dashboard
            </Link>
          </div>
        </div>
      )}

      {/* Macbook window */}
      <div className="relative mt-[10px] mx-[20px] rounded-2xl overflow-hidden anim-rise" style={{ backgroundColor: "#0F0D0F", animationDelay: "0ms" }}>
        <div className="relative">
          {/* Top bar */}
          <div className="flex items-center px-6 py-4">
            <div className="flex-1 flex items-center">
              <img src={macDotUrl} alt="" width={60} height={12} />
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <ToolLucide Icon={Bot} className="anim-rise" style={{ animationDelay: "1140ms" }} />
              <ToolLucide Icon={CreditCard} className="anim-rise" style={{ animationDelay: "1200ms" }} />
              <ToolLucide Icon={Activity} className="anim-rise" style={{ animationDelay: "1260ms" }} />
              <ToolLucide Icon={ShieldCheck} className="anim-rise" style={{ animationDelay: "1320ms" }} />
              <ToolLucide Icon={Zap} className="anim-rise" style={{ animationDelay: "1380ms" }} />
            </div>
            <div className="flex-1 flex items-center justify-end gap-4">
              <button className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-[10px] px-4 py-1.5 transition-colors anim-pop" style={{ animationDelay: "1440ms" }}>
                Share
              </button>
              <div className="flex items-center space-x-[-10px]">
                <img src={srUrl} alt="Sr" width={36} height={36} className="relative z-0 outline outline-2 outline-stone-950 rounded-full anim-pop" style={{ animationDelay: "1500ms" }} />
                <img src={nmUrl} alt="Nm" width={36} height={36} className="relative z-10 outline outline-2 outline-stone-950 rounded-full anim-pop" style={{ animationDelay: "1560ms" }} />
              </div>
            </div>
          </div>


          {/* Hero content */}
          <div className="relative overflow-hidden mx-4 mb-0 border border-white/10 rounded-2xl flex flex-col items-center text-center pt-[64px] px-6 pb-0">
            <img
              src={bgAsset.url}
              alt=""
              aria-hidden
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
            <div className="absolute inset-0 bg-black/80 z-0" />
            <h1 className="relative z-10 text-[34px] leading-[38px] sm:text-7xl sm:leading-[72px] font-medium text-neutral-100 max-w-5xl tracking-tight mb-[24px] sm:mb-[32px] word-stagger">
              <StaggeredWords text="The Payments & Access Layer for Robots" baseDelay={300} step={54} />
            </h1>
            <p className="relative z-10 text-base sm:text-2xl opacity-60 text-neutral-100 w-[760px] max-w-full leading-snug mb-[24px] sm:mb-[30px] word-stagger">
              <StaggeredWords text="Stripe for Robots — Per-Action Billing, Live Access, Instant Settlement on Solana. Drop in the RELAYR SDK and turn any robot into a paid, on-chain product in minutes." baseDelay={900} step={33} />
            </p>
            <div className="relative z-10 w-[572px] max-w-full h-12 mb-[25px]">
              <div className="absolute inset-0 bg-neutral-900 outline outline-[1.30px] outline-white/10 rounded-xl flex items-center px-4 gap-3 anim-reveal-right" style={{ animationDelay: "1620ms", clipPath: "inset(0 100% 0 0)" }}>
                <div className="w-5 shrink-0" />
                <TypingPlaceholderInput placeholder="npm i @relayr/sdk" startDelay={2040} speed={70} />
                <button className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg h-8 px-4 transition-colors">
                  Start Building
                </button>
              </div>
              <img src={searchUrl} alt="" width={20} height={20} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 anim-pop" style={{ animationDelay: "1500ms" }} />
            </div>
            <div
              className="w-full max-w-[1124px] h-[465px] mx-auto bg-[#0F0D0F] rounded-[20px] outline outline-[1.4px] outline-neutral-100/10 flex overflow-hidden relative z-10 anim-rise"
              style={{ animationDelay: "2100ms" }}
            >
              {/* Left sidebar — Operator Console */}
              <aside className="w-60 shrink-0 h-full relative bg-black/60 border-r border-white/10 flex flex-col">
                <motion.div
                  className="flex items-center gap-2 px-4 py-5 border-b border-white/10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.36, delay: 0.06, ease: "easeOut" }}
                >
                  <span className="w-7 h-7 rounded-md bg-blue-500/15 border border-blue-400/30 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-blue-300" />
                  </span>
                  <span className="text-sm font-medium text-neutral-100 tracking-tight">Operator Console</span>
                </motion.div>
                <nav className="flex flex-col gap-1 p-3">
                  {[
                    { label: "Overview", Icon: Activity, active: false },
                    { label: "Robots", Icon: Bot, active: false },
                    { label: "Actions", Icon: Zap, active: true },
                    { label: "Earnings", Icon: CreditCard, active: false },
                    { label: "Proof-of-Action", Icon: ShieldCheck, active: false },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 14 }}
                      animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                      transition={{ duration: 0.4, delay: 0.12 + i * 0.08, ease: "easeOut" }}
                      className={
                        "flex items-center gap-3 h-9 px-3 rounded-lg text-sm " +
                        (item.active
                          ? "bg-white/[0.08] text-neutral-100 outline outline-1 outline-white/10"
                          : "text-neutral-400 hover:text-neutral-100")
                      }
                    >
                      <item.Icon className={"w-4 h-4 " + (item.active ? "text-blue-300" : "")} />
                      <span>{item.label}</span>
                      {item.label === "Actions" && (
                        <span className="ml-auto text-[10px] font-mono text-blue-300">live</span>
                      )}
                    </motion.div>
                  ))}
                </nav>
                <div className="mt-auto p-3 border-t border-white/10">
                  <div className="flex items-center gap-2 text-xs text-neutral-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Solana mainnet · 412ms
                  </div>
                </div>
              </aside>

              {/* Right grid — RELAYR metrics */}
              <div className="flex-1 p-5 flex flex-wrap gap-x-4 gap-y-4 content-start">
                {/* Card 1 — Earnings */}
                <motion.div
                  className="w-96 h-60 relative bg-[#D0C9B9] rounded-2xl overflow-hidden p-5 flex flex-col text-[#131113]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.36, delay: 0.18, ease: "easeOut" }}
                >
                  <div className="flex justify-between relative z-10">
                    <div className="flex flex-col">
                      <WordsReveal as="span" className="text-xs opacity-50 block" text="Earnings · 24h" delay={0.66} step={0.048} duration={0.3} active={heroReady} />
                      <span className="text-2xl font-medium mt-1 block">
                        $<CountUpInView end={4821} duration={1200} delay={780} active={heroReady} />
                      </span>
                    </div>
                    <div className="flex flex-col items-end">
                      <WordsReveal as="span" className="text-xs opacity-50 block" text="Take rate" delay={0.66} step={0.048} duration={0.3} active={heroReady} />
                      <span className="text-2xl font-medium mt-1">
                        <CountUpInView end={88} duration={1200} delay={780} active={heroReady} />%
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between w-full mt-3 relative z-10 text-xs">
                    <WordsReveal as="span" className="text-stone-950" text="Operator" delay={0.9} step={0.048} duration={0.3} active={heroReady} />
                    <WordsReveal as="span" className="opacity-50" text="Settled in USDC" delay={0.9} step={0.048} duration={0.3} active={heroReady} />
                  </div>
                  <motion.div
                    className="absolute inset-0 z-0 pointer-events-none"
                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                    animate={heroReady ? { clipPath: "inset(0 0% 0 0)" } : { clipPath: "inset(0 100% 0 0)" }}
                    transition={{ duration: 0.72, delay: 0.48, ease: "easeInOut" }}
                  >
                    <img src={dashLine.url} alt="" className="absolute inset-0 w-full h-full object-cover scale-[1.015] origin-center pointer-events-none" />
                  </motion.div>
                </motion.div>

                {/* Card 2 — Actions counter */}
                <motion.div
                  className="w-36 h-60 relative rounded-2xl overflow-hidden flex flex-col justify-center items-center bg-gradient-to-br from-blue-500 to-blue-700 text-white"
                  initial={{ opacity: 0, y: 20 }}
                  animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.36, delay: 0.24, ease: "easeOut" }}
                >
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="text-3xl font-medium">
                      <CountUpInView end={8412} duration={1200} delay={360} active={heroReady} />
                    </span>
                    <motion.span
                      className="text-xs text-white/70 mt-1"
                      initial={{ opacity: 0, y: 10 }}
                      animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                      transition={{ duration: 0.3, delay: 0.42, ease: "easeOut" }}
                    >
                      Paid actions
                    </motion.span>
                  </div>
                  <Activity className="absolute bottom-3 right-3 w-4 h-4 text-white/40" />
                </motion.div>

                {/* Card 3 — Robots online */}
                <motion.div
                  className="w-72 h-60 rounded-2xl overflow-hidden bg-black/40 border border-white/10 p-5 flex flex-col"
                  initial={{ opacity: 0, y: 20 }}
                  animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.36, delay: 0.3, ease: "easeOut" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-neutral-400">Robots online</span>
                    <Bot className="w-4 h-4 text-blue-300" />
                  </div>
                  <span className="text-3xl font-medium text-neutral-100 mt-2">
                    <CountUpInView end={24} duration={1200} delay={420} active={heroReady} /> / 27
                  </span>
                  <div className="mt-4 space-y-2 text-xs text-neutral-300">
                    {[
                      { id: "rb_01·arm", st: "active", c: "bg-emerald-400" },
                      { id: "rb_02·rover", st: "active", c: "bg-emerald-400" },
                      { id: "rb_03·drone", st: "queued", c: "bg-amber-400" },
                    ].map((r) => (
                      <div key={r.id} className="flex items-center justify-between">
                        <span className="font-mono opacity-80">{r.id}</span>
                        <span className="flex items-center gap-1.5">
                          <span className={"w-1.5 h-1.5 rounded-full " + r.c} />
                          {r.st}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Card 4 — Proof anchor */}
                <motion.div
                  className="w-72 h-60 rounded-2xl overflow-hidden -mt-[56px] bg-black/40 border border-white/10 p-5 flex flex-col"
                  initial={{ opacity: 0, y: 20 }}
                  animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.36, delay: 0.36, ease: "easeOut" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-neutral-400">Latest proof</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-300" />
                  </div>
                  <span className="font-mono text-[11px] text-neutral-300 mt-3 break-all leading-relaxed">
                    5Jt9k…s2v · slot 284_119_802
                  </span>
                  <div className="mt-auto flex items-center gap-2 text-[11px] text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Anchored on Solana · 0.4s ago
                  </div>
                </motion.div>

                {/* Card 5 — Fee split */}
                <motion.div
                  className="w-[555px] h-60 rounded-2xl overflow-hidden -mt-[56px] bg-black/40 border border-white/10 p-5 flex flex-col"
                  initial={{ opacity: 0, y: 20 }}
                  animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.36, delay: 0.42, ease: "easeOut" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-neutral-400">Fee split · per action</span>
                    <CreditCard className="w-4 h-4 text-blue-300" />
                  </div>
                  <div className="mt-3 flex h-2.5 rounded-full overflow-hidden bg-white/5">
                    <motion.div initial={{ width: 0 }} animate={heroReady ? { width: "88%" } : { width: 0 }} transition={{ duration: 1, delay: 0.5 }} className="bg-blue-500" />
                    <motion.div initial={{ width: 0 }} animate={heroReady ? { width: "5%" } : { width: 0 }} transition={{ duration: 1, delay: 0.6 }} className="bg-emerald-400" />
                    <motion.div initial={{ width: 0 }} animate={heroReady ? { width: "4%" } : { width: 0 }} transition={{ duration: 1, delay: 0.7 }} className="bg-lime-300" />
                    <motion.div initial={{ width: 0 }} animate={heroReady ? { width: "3%" } : { width: 0 }} transition={{ duration: 1, delay: 0.8 }} className="bg-cyan-300" />
                  </div>
                  <div className="mt-4 grid grid-cols-4 gap-3 text-[11px]">
                    {[
                      { label: "Operator", v: "88%", c: "bg-blue-500" },
                      { label: "Stakers", v: "5%", c: "bg-emerald-400" },
                      { label: "Treasury", v: "4%", c: "bg-lime-300" },
                      { label: "Network", v: "3%", c: "bg-cyan-300" },
                    ].map((s) => (
                      <div key={s.label} className="flex flex-col gap-1">
                        <span className="flex items-center gap-1.5 text-neutral-400">
                          <span className={"w-1.5 h-1.5 rounded-full " + s.c} />
                          {s.label}
                        </span>
                        <span className="text-neutral-100 font-medium">{s.v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center justify-between text-[11px] text-neutral-400">
                    <span>Settled instantly · Solana Pay</span>
                    <span className="font-mono">~$0.0004 gas</span>
                  </div>
                </motion.div>

              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-black via-black/90 to-transparent pointer-events-none z-50" />
      </div>




      {/* Features section */}
      <section className="px-[20px] pt-[120px] pb-[120px]">
        {/* Section header */}
        <SectionHeader />



        <FeatureCards />

      </section>

      {/* Stats section */}
      <StatsSection />


      {/* Mad for designer section */}
      <section className="bg-black">
        <div className="max-w-7xl mx-auto px-5 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left column */}
          <div className="flex flex-col gap-8">
            <WordsReveal
              as="h2"
              className="text-5xl lg:text-6xl leading-tight text-white"
              text="From SDK to live revenue in four steps"
              step={0.08}
              duration={0.6}
            />
            <WordsReveal
              as="p"
              className="text-2xl opacity-60 text-neutral-100 max-w-[500px]"
              text="Install the SDK, define your actions, go live, get paid. You keep the majority of every transaction — RELAYR takes a small Stripe-like fee on volume."
              step={0.05}
              delay={0.3}
              duration={0.5}
            />
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
            >
              <button className="bg-white text-black px-7 py-4 rounded-xl font-medium hover:bg-neutral-200 transition-colors">
                Read the docs
              </button>
              <Link to="/dashboard" className="bg-white/10 text-white px-7 py-4 rounded-xl font-medium hover:bg-white/20 transition-colors">
                Open Dashboard
              </Link>
            </motion.div>
          </div>

          {/* Right column - macOS window */}
          <motion.div
            className="rounded-3xl border border-white/10 overflow-hidden flex flex-col"
            style={{ backgroundColor: "#0F0D0F" }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            {/* Top bar */}
            <div className="flex justify-between items-center px-5 py-4">
              <img src={macDotUrl} alt="" width={60} height={12} />
              <motion.div
                className="flex gap-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                transition={{ staggerChildren: 0.15, delayChildren: 0.5 }}
              >
                {[whiteCursorUrl, copyUrl, plusUrl].map((src, i) => (
                  <motion.div
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  >
                    <ToolIcon src={src} />
                  </motion.div>
                ))}
              </motion.div>
              <motion.button
                className="bg-white text-black text-sm px-4 py-1.5 rounded-lg font-medium hover:bg-neutral-200 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 1.0, ease: "easeOut" }}
              >
                Export SDK
              </motion.button>
            </div>

            {/* Inner tab */}
            <div className="mx-[20px] mb-[20px] relative rounded-2xl overflow-hidden">
              <img src={bgAsset.url} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/80" />
              <div className="relative p-10">
                <div className="flex justify-between items-start gap-4">
                  <WordsReveal
                    as="h3"
                    className="text-5xl text-white max-w-[400px] leading-tight"
                    text="Define an action. Ship it."
                    step={0.08}
                    delay={0.5}
                    duration={0.6}
                  />
                  <motion.button
                    className="size-10 bg-zinc-800 rounded-lg flex items-center justify-center shrink-0 mt-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: 1.1, ease: "easeOut" }}
                  >
                    <img src={copyUrl} alt="" width={16} height={16} />
                  </motion.button>
                </div>
                <Typewriter
                  className="mt-12 text-xl opacity-60 text-neutral-100 leading-relaxed whitespace-pre-wrap font-mono"
                  delay={1.2}
                  speed={18}
                  text={`import { Relayr } from '@relayr/sdk';
const relayr = new Relayr({ operatorWallet, robotId, modules: ['pay','access','proof'] });

relayr.defineAction('draw', {
  price: { usdc: 0.50 },
  handler: async (cmd, ctx) => {
    await myRobot.draw(cmd.image);
    return ctx.proof({ outcome: 'success', clip: ctx.cameraClip });
  },
  reward: { rly: 5 }
});`}
                />
              </div>
            </div>
          </motion.div>

        </div>
      </section>


      {/* Pill tags section */}
      <section className="bg-black pb-24">
        <div className="max-w-7xl mx-auto px-5 flex flex-col gap-3 lg:gap-5">
          <div className="flex flex-col lg:flex-row w-full gap-3 lg:gap-4">
            <PillReveal delay={0.3}>
              <Pill label="Pay — per-action billing" icon={copyUrl} bg="#D0C9B9" text="text-neutral-900" iconBg="bg-black/5" invertIcon />
            </PillReveal>
            <PillReveal delay={0.4}>
              <Pill label="Access — live video + control" icon={imagePlusUrl} bg="#131113" text="text-white" iconBg="bg-white/10" />
            </PillReveal>
            <PillReveal delay={0.5}>
              <Pill label="Proof — on-chain receipts" icon={webhookUrl} bg="#F7C8FF" text="text-neutral-900" iconBg="bg-black/5" invertIcon />
            </PillReveal>
          </div>
          <div className="flex flex-col lg:flex-row w-full gap-3 lg:gap-4">
            <PillReveal delay={0.4}>
              <Pill label="Rewards — RLY for engagement" icon={usersRoundUrl} bg="#131113" text="text-white" iconBg="bg-white/10" />
            </PillReveal>
            <PillReveal delay={0.5}>
              <Pill label="Solana settlement" icon={codeXmlUrl} bg="#131113" text="text-white" iconBg="bg-white/10" />
            </PillReveal>
            <PillReveal delay={0.6}>
              <Pill label="Verified-trust badge" icon={checkMarkUrl} bg="#81FFBD" text="text-neutral-900" iconBg="bg-black/5" invertIcon />
            </PillReveal>
          </div>

        </div>
      </section>

      {/* Plans and Pricing section */}
      <section className="bg-black p-5">
        <div className="rounded-3xl px-8 py-12 sm:px-20 sm:py-20 max-w-7xl mx-auto" style={{ backgroundColor: "#D8D0BC" }}>
          <WordsReveal
            as="h2"
            className="text-5xl lg:text-6xl text-stone-950 text-center mb-20 block"
            text="Fees, not subscriptions"
            step={0.1}
            duration={0.6}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left plan */}
            <PricingPlan
              price="Free"
              period="forever"
              description="Free SDK — integrate, monetize your robot, and settle on Solana from day one. No subscriptions, no card processor."
              features={[
                { label: "Pay-per-action SDK" },
                { label: "Access sessions (video + control)" },
                { label: "Proof-of-action on Solana" },
                { label: "RLY token rewards", dim: true },
              ]}
              cta="Open Dashboard"
              ctaClass="bg-neutral-900 text-white"
            />
            {/* Right plan */}
            <PricingPlan
              price="1%"
              period="of action volume"
              description="A small fee on real operator volume. Operators keep the majority of every paid action; the rest secures the network."
              features={[
                { label: "Network fee-share for stakers" },
                { label: "Validator dispute rewards" },
                { label: "Buyback + burn on protocol fees" },
                { label: "Verified-trust operator badge" },
              ]}
              cta="Talk to us"
              ctaClass="bg-transparent text-stone-950 border border-stone-950/50"
            />
          </div>

          {/* Partners footer */}
          <motion.div
            className="mt-24 border-t border-black/10 pt-12 flex flex-wrap justify-center items-center gap-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ staggerChildren: 0.15, delayChildren: 0.1 }}
          >
            {[
              <span key="t" className="text-3xl font-medium text-stone-950">Tech stack</span>,
              <div key="bar" className="w-64 h-3 bg-stone-400/40 rounded-full relative overflow-hidden">
                <div className="w-16 h-full bg-stone-950 rounded-full" />
              </div>,
              <div key="logos" className="px-6 py-3 bg-stone-200/60 rounded-xl flex gap-6 items-center flex-wrap justify-center">
                <span className="flex items-center gap-2 text-stone-950">
                  <SolanaMark className="h-6 w-6" />
                  <span className="text-base font-semibold tracking-tight">Solana</span>
                </span>
                <span className="w-px h-6 bg-stone-400/50" />
                <span className="flex items-center gap-2 text-stone-950">
                  <CreditCard className="h-5 w-5" />
                  <span className="text-base font-semibold tracking-tight">Solana Pay</span>
                </span>
                <span className="w-px h-6 bg-stone-400/50" />
                <span className="flex items-center gap-2 text-stone-950">
                  <ShieldCheck className="h-5 w-5" />
                  <span className="text-base font-semibold tracking-tight">Anchor</span>
                </span>
                <span className="w-px h-6 bg-stone-400/50" />
                <span className="flex items-center gap-2 text-stone-950">
                  <Zap className="h-5 w-5" />
                  <span className="text-base font-semibold tracking-tight">Helius</span>
                </span>
                <span className="w-px h-6 bg-stone-400/50" />
                <span className="flex items-center gap-2 text-stone-950">
                  <PhantomIcon size={22} className="rounded" />
                  <span className="text-base font-semibold tracking-tight">Phantom</span>
                </span>
                <span className="w-px h-6 bg-stone-400/50" />
                <span className="flex items-center gap-2 text-stone-950">
                  <SolflareIcon size={22} className="rounded" />
                  <span className="text-base font-semibold tracking-tight">Solflare</span>
                </span>
              </div>,
            ].map((child, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.55, ease: "easeOut" }}
              >
                {child}
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Updates and news section */}
      <section className="bg-black">
        <div className="max-w-7xl mx-auto px-5 py-24 flex flex-col gap-16 relative">
          {/* Header row */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
            <div className="flex flex-col gap-8 max-w-2xl">
              <WordsReveal
                as="h2"
                className="text-5xl lg:text-6xl text-neutral-100 leading-tight block"
                text="From first operator to machine economy"
                step={0.08}
                duration={0.6}
              />
              <WordsReveal
                as="p"
                className="text-xl lg:text-2xl opacity-60 text-neutral-100 leading-8 block"
                text="A five-phase roadmap, weeks not years. SDK and first operators today; self-serve and rewards next; network, token and machine-to-machine payments soon after."
                step={0.04}
                delay={0.3}
                duration={0.5}
              />
            </div>
            <motion.a
              href="#"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
              className="inline-flex shrink-0 bg-white text-black px-7 py-4 rounded-xl font-medium text-lg hover:bg-neutral-200 transition-colors"
            >
              See the roadmap
            </motion.a>
          </div>

          {/* Content row */}
          <div className="flex flex-col lg:flex-row gap-16 relative">
            {/* Left column - card image */}
            <motion.div
              className="w-full lg:w-[35%] shrink-0"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div className="rounded-3xl overflow-hidden bg-neutral-900">
                <img src={cardAsset.url} alt="" className="w-full h-auto block" />
              </div>
            </motion.div>

            {/* Right column - Cycling phases */}
            <div className="w-full lg:w-[65%] flex flex-col relative">
              <RoadmapCycle />
            </div>
          </div>


        </div>
      </section>

      {/* No Cold-Start Problem */}
      <section className="bg-black">
        <div className="max-w-7xl mx-auto px-5 py-24">
          <div className="flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
            <WordsReveal as="h2" className="text-5xl lg:text-6xl text-neutral-100 leading-tight max-w-3xl" text="A tool, not a marketplace" />
            <WordsReveal as="p" className="text-xl text-neutral-500 max-w-md" text="Live the moment one operator integrates. No crowd to seed, no inventory to stock." delay={0.2} step={0.03} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="rounded-3xl p-10 bg-neutral-900 border border-white/10"
            >
              <span className="text-sm uppercase tracking-wider text-neutral-500">Marketplace — the hard way</span>
              <ul className="mt-8 flex flex-col gap-5 text-xl text-neutral-100/60">
                <li>Empty on launch — needs both sides at once</li>
                <li>You supply hardware and seed demand</li>
                <li>Revenue only after both sides fill</li>
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="rounded-3xl p-10"
              style={{ backgroundColor: "#D0C9B9" }}
            >
              <span className="text-sm uppercase tracking-wider text-stone-700">RELAYR SDK — the launchable way</span>
              <ul className="mt-8 flex flex-col gap-5 text-xl text-stone-950">
                <li>Live the moment one operator integrates</li>
                <li>Operator brings their own robot and users</li>
                <li>Revenue on the first operator's first paid action</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* For Operators — console pages */}
      <section className="bg-black">
        <div className="max-w-7xl mx-auto px-5 py-24">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <WordsReveal as="h2" className="text-5xl lg:text-6xl text-neutral-100 leading-tight max-w-2xl" text="Everything you need to monetize your robot" />
            <WordsReveal as="p" className="text-xl text-neutral-500 max-w-sm" text="The Operator Console — a Stripe-style dashboard for robot revenue." delay={0.2} step={0.03} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Quickstart", body: "Live code sample, sandbox test action. Time-to-first-paid-action measured in minutes." },
              { title: "Actions", body: "Define what's billable — names, prices, modules, reward config." },
              { title: "Earnings", body: "Real revenue per action with transparent take-rate breakdown." },
              { title: "Live", body: "Real-time feed of paid actions on your robot." },
              { title: "Proof", body: "Clip and on-chain anchor per action. Dispute resolution built in." },
              { title: "Trust", body: "Stake RLY for a verified badge, track success and uptime scores." },
              { title: "Settings", body: "Payout wallet, modules, widget branding, privacy mode." },
              { title: "Widget", body: "Embeddable React + Web Component. White-labelable for your brand." },
            ].map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
                className="rounded-2xl bg-neutral-950 border border-white/10 p-6 h-full"
              >
                <span className="text-xs uppercase tracking-wider text-neutral-500">0{i + 1}</span>
                <h3 className="mt-4 text-2xl text-neutral-100">{c.title}</h3>
                <p className="mt-3 text-base text-neutral-100/50 leading-relaxed">{c.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* For Users — pay, control, prove it */}
      <section className="bg-black">
        <div className="max-w-7xl mx-auto px-5 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="flex flex-col gap-8">
            <WordsReveal as="h2" className="text-5xl lg:text-6xl text-neutral-100 leading-tight" text="Pay, control, and prove it" />
            <WordsReveal as="p" className="text-2xl opacity-60 text-neutral-100 max-w-[500px]" text="A polished, effortless experience on any operator's site — live feed, one-tap payment, direct control, instant proof." delay={0.3} step={0.04} />
          </div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ staggerChildren: 0.12, delayChildren: 0.2 }}
            className="flex flex-col gap-3"
          >
            {[
              { k: "See it", v: "Live robot feed via low-latency WebRTC" },
              { k: "Pay", v: "One-tap payment in USDC or RLY (Solana Pay)" },
              { k: "Control", v: "Direct, responsive command interface" },
              { k: "Result + Proof", v: "Instant outcome with replayable clip and on-chain link" },
              { k: "Reward", v: "RLY earned for engagement" },
            ].map((row) => (
              <motion.div
                key={row.k}
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex items-baseline gap-6 border-b border-white/10 pb-4"
              >
                <span className="text-base text-neutral-100 w-44 shrink-0">{row.k}</span>
                <span className="text-lg text-neutral-100/60">{row.v}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Proof-of-Action */}
      <section className="bg-black p-5">
        <div className="rounded-3xl px-8 py-16 sm:px-20 sm:py-24 max-w-7xl mx-auto" style={{ backgroundColor: "#131113" }}>
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <WordsReveal as="h2" className="text-5xl lg:text-6xl text-neutral-100 leading-tight max-w-2xl" text="Trust built in" />
            <WordsReveal as="p" className="text-xl text-neutral-500 max-w-sm" text="A tamper-proof video receipt for users. An on-chain record defending operators against disputes." delay={0.2} step={0.03} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {[
              { t: "See it", b: "Live + recorded video. The SDK streams the robot and saves a clip of each paid action." },
              { t: "Prove it", b: "Command, timestamp, robot ID, and video hash are anchored to Solana — tamper-proof." },
              { t: "Settle it", b: "The operator's success/fail signal is recorded, so both sides agree on what happened." },
            ].map((c, i) => (
              <motion.div
                key={c.t}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                className="rounded-2xl bg-black/40 border border-white/10 p-8"
              >
                <h3 className="text-3xl text-neutral-100">{c.t}</h3>
                <p className="mt-4 text-base text-neutral-100/60 leading-relaxed">{c.b}</p>
              </motion.div>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="mt-10 text-lg text-neutral-100/60 max-w-3xl"
          >
            Trust Tier — operators can stake RLY for a verified-trust badge. The network can slash for proven fraud.
          </motion.p>
        </div>
      </section>

      {/* Network & RLY Token */}
      <section className="bg-black">
        <div className="max-w-7xl mx-auto px-5 py-24">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <WordsReveal as="h2" className="text-5xl lg:text-6xl text-neutral-100 leading-tight max-w-2xl" text="A role for everyone" />
            <WordsReveal as="p" className="text-xl text-neutral-500 max-w-sm" text="RELAYR starts as a tool. As operators join, it becomes a network." delay={0.2} step={0.03} />
          </div>
          <div className="rounded-3xl overflow-hidden border border-white/10">
            {[
              { p: "Operator", r: "Integrate the SDK, monetize their robot", reward: "Keep the majority of every paid action" },
              { p: "User / Player", r: "Pay to use operators' robots", reward: "RLY rewards + the robot experience" },
              { p: "RLY Staker", r: "Stake to secure the network layer", reward: "Share of protocol volume fees" },
              { p: "Validator", r: "Review disputed actions for honesty", reward: "Fees for honest review" },
              { p: "App / Aggregator", r: "Build a directory on RELAYR operators", reward: "Share of referred volume" },
              { p: "Supplier", r: "Provide prizes / materials to operators", reward: "Earn when their goods are used" },
            ].map((row, i) => (
              <motion.div
                key={row.p}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" }}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline px-6 py-6 border-b border-white/10 last:border-b-0 hover:bg-white/[0.02]"
              >
                <span className="md:col-span-3 text-xl text-neutral-100">{row.p}</span>
                <span className="md:col-span-5 text-base text-neutral-100/60">{row.r}</span>
                <span className="md:col-span-4 text-base text-neutral-100/80">{row.reward}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-16">
            <WordsReveal as="h3" className="text-3xl text-neutral-100 mb-8" text="RLY utility" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {["User rewards", "Fee discounts", "Network staking", "Trust badge", "Buyback + burn", "Governance"].map((u, i) => (
                <motion.div
                  key={u}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
                  className="rounded-xl bg-neutral-950 border border-white/10 px-4 py-5 text-center text-sm text-neutral-100"
                >
                  {u}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Per-Action Settlement Split */}
      <section className="bg-black">
        <div className="max-w-7xl mx-auto px-5 py-24">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-8">
            <WordsReveal as="h2" className="text-5xl lg:text-6xl text-neutral-100 leading-tight max-w-2xl" text="Free SDK. Fee on volume. Token for the network." />
            <WordsReveal as="p" className="text-xl text-neutral-500 max-w-sm" text="We mirror how the best developer tools monetize — win on integration, take a small fee on volume." delay={0.2} step={0.03} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {[
              { pct: 88, label: "Operator", bg: "#D0C9B9", fg: "text-stone-950" },
              { pct: 5, label: "RLY Stakers", bg: "#131113", fg: "text-neutral-100" },
              { pct: 4, label: "Treasury", bg: "#131113", fg: "text-neutral-100" },
              { pct: 3, label: "Burn", bg: "#81FFBD", fg: "text-stone-950" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                className={`rounded-3xl p-8 flex flex-col justify-between min-h-[220px] ${s.fg}`}
                style={{ backgroundColor: s.bg }}
              >
                <span className="text-7xl font-medium">{s.pct}%</span>
                <span className="text-xl mt-6">{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="bg-black">
        <div className="max-w-7xl mx-auto px-5 py-24">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <WordsReveal as="h2" className="text-5xl lg:text-6xl text-neutral-100 leading-tight max-w-2xl" text="Built on Solana. Verified June 2026." />
            <WordsReveal as="p" className="text-xl text-neutral-500 max-w-sm" text="The infrastructure stack — payments, finality, settlement, streaming." delay={0.2} step={0.03} />
          </div>
          <div className="rounded-3xl overflow-hidden border border-white/10">
            {[
              { layer: "Settlement", tech: "Firedancer (100K+ TPS)", purpose: "Handle per-action settlement across operators" },
              { layer: "Finality", tech: "Alpenglow (sub-150ms)", purpose: "Payment + command confirm almost instantly" },
              { layer: "Payments", tech: "Solana Pay + x402", purpose: "One-tap user payments; machine-to-machine pay-per-call" },
              { layer: "Token", tech: "Token-2022 (Hooks + Confidential Transfer)", purpose: "RLY mint; optional private mode" },
              { layer: "Compression", tech: "Light Protocol (ZK)", purpose: "Cheap on-chain anchoring of action proofs" },
              { layer: "Realtime", tech: "Helius Yellowstone (gRPC)", purpose: "Live action + settlement feeds to dashboards" },
              { layer: "SDK", tech: "TypeScript / Rust / Python + WebRTC", purpose: "Operator integration; live video relay" },
              { layer: "Backend", tech: "Bun + tRPC + Drizzle + Postgres", purpose: "Payments, access, proof pipeline" },
              { layer: "Storage", tech: "Arweave + IPFS + CDN", purpose: "Action clips + receipts" },
            ].map((row, i) => (
              <motion.div
                key={row.layer}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: "easeOut" }}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline px-6 py-5 border-b border-white/10 last:border-b-0 hover:bg-white/[0.02]"
              >
                <span className="md:col-span-2 text-xs uppercase tracking-wider text-neutral-500">{row.layer}</span>
                <span className="md:col-span-5 text-base text-neutral-100 font-mono">{row.tech}</span>
                <span className="md:col-span-5 text-base text-neutral-100/60">{row.purpose}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section className="bg-black p-5">
        <div className="rounded-3xl px-8 py-16 sm:px-20 sm:py-24 max-w-7xl mx-auto" style={{ backgroundColor: "#0F0D0F" }}>
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-8">
            <WordsReveal as="h2" className="text-5xl lg:text-6xl text-neutral-100 leading-tight max-w-2xl" text="Verified. Audited. Transparent." />
            <WordsReveal as="p" className="text-xl text-neutral-500 max-w-sm" text="Audits on every privileged program, timelocks on every change, slashing for proven fraud." delay={0.2} step={0.03} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { t: "Audits", b: "Core programs by OtterSec, Settlement & Staking by Neodyme, Token by Halborn." },
              { t: "Timelocks", b: "7-day on Registry, Action Program, Settlement Splitter. 14-day on Staking. 21-day on Governance." },
              { t: "Slashing", b: "The network can slash staked RLY for proven fraud." },
              { t: "Privacy", b: "Public by default. Operators serving sensitive use cases can enable Confidential Balances private mode." },
            ].map((c, i) => (
              <motion.div
                key={c.t}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                className="rounded-2xl bg-black/40 border border-white/10 p-6 h-full"
              >
                <h3 className="text-2xl text-neutral-100">{c.t}</h3>
                <p className="mt-3 text-sm text-neutral-100/60 leading-relaxed">{c.b}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-black">
        <div className="max-w-7xl mx-auto px-5 py-32 flex flex-col items-center text-center gap-10">
          <WordsReveal as="h2" className="text-5xl sm:text-7xl text-neutral-100 leading-tight max-w-4xl" text="Turn your robot into a paid product today" step={0.07} />
          <WordsReveal as="p" className="text-2xl text-neutral-100/60 max-w-2xl" text="Install the SDK in minutes. Define your actions. Start earning on Solana." delay={0.3} step={0.04} />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-3 items-center"
          >
            <code className="bg-neutral-900 border border-white/10 rounded-xl px-5 py-4 text-sm font-mono text-neutral-100">
              npm i @relayr/sdk
            </code>
            <button className="bg-white text-black px-7 py-4 rounded-xl font-medium hover:bg-neutral-200 transition-colors">
              Get started free
            </button>
            <button className="bg-white/10 text-white px-7 py-4 rounded-xl font-medium hover:bg-white/20 transition-colors">
              Read the docs
            </button>
            <button className="text-neutral-400 px-3 py-4 text-sm hover:text-neutral-100 transition-colors underline underline-offset-4">
              Join the operator waitlist
            </button>
          </motion.div>
        </div>
      </section>



      <motion.footer
        className="bg-black border-t-2 border-neutral-100/20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <div className="max-w-7xl mx-auto px-2 py-16 flex flex-col gap-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-4 flex items-center gap-4">
              <motion.img
                src={logoUrl}
                alt="RELAYR"
                className="size-12"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <span className="text-3xl font-medium text-neutral-100" aria-label="RELAYR">
                {"RELAYR".split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.06, ease: "easeOut" }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            </div>
            <motion.nav
              className="md:col-span-4 flex flex-col gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ staggerChildren: 0.12, delayChildren: 0.9 }}
            >
              {["SDK", "Operator Console", "Drop-In Widget", "Network Directory", "Staking", "Explorer"].map((l) => (
                <motion.a
                  key={l}
                  className="text-base font-medium text-neutral-100 cursor-pointer hover:opacity-70 transition-opacity"
                  variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  {l}
                </motion.a>
              ))}
            </motion.nav>
            <motion.nav
              className="md:col-span-4 flex flex-col gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ staggerChildren: 0.12, delayChildren: 1.5 }}
            >
              {["Documentation", "Reference Adapters", "GitHub", "API Status", "Privacy", "Terms"].map((l) => (
                <motion.a
                  key={l}
                  className="text-base font-medium text-neutral-100 cursor-pointer hover:opacity-70 transition-opacity"
                  variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  {l}
                </motion.a>
              ))}
            </motion.nav>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
            <div className="md:col-span-4">
              <motion.p
                className="text-sm font-medium text-neutral-100"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 2.0, ease: "easeOut" }}
              >
                RELAYR — 2026
              </motion.p>
            </div>
            <div className="md:col-span-8">
              <p className="text-sm font-normal text-neutral-100 opacity-70 leading-5 max-w-[866px]">
                <WordsReveal
                  text={'© 2026 RELAYR. The Payments & Access Layer for Robots. Built on Solana. Audited by OtterSec, Neodyme, and Halborn. Timelocks on every privileged program. Public by default — operators serving sensitive use cases can enable Confidential Balances private mode. RELAYR is asset-light: we own no robots, we run the rails. Operators bring the machine and the audience; we handle the money, the trust, and the settlement.'}
                  step={0.02}
                  delay={2.3}
                  duration={0.4}
                />
              </p>
            </div>
          </div>
        </div>
      </motion.footer>

    </div>
  );
}

function PricingPlan({
  price,
  period,
  description,
  features,
  cta,
  ctaClass,
}: {
  price: string;
  period: string;
  description: string;
  features: { label: string; dim?: boolean }[];
  cta: string;
  ctaClass: string;
}) {
  const item = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };
  return (
    <motion.div
      className="flex flex-col"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: 0.12, delayChildren: 0.2 }}
    >
      <motion.div className="flex items-baseline gap-3" variants={item} transition={{ duration: 0.55, ease: "easeOut" }}>
        <span className="text-4xl font-medium text-stone-950">{price}</span>
        <span className="text-2xl text-stone-950/50">{period}</span>
      </motion.div>
      <motion.p className="text-2xl text-stone-950 mt-6" variants={item} transition={{ duration: 0.55, ease: "easeOut" }}>
        {description}
      </motion.p>
      <motion.div className="border-t border-black/10 my-8" variants={item} transition={{ duration: 0.5, ease: "easeOut" }} />
      <div className="flex flex-col gap-6">
        {features.map((f) => (
          <motion.div key={f.label} className="flex items-center gap-5" variants={item} transition={{ duration: 0.55, ease: "easeOut" }}>
            <div className={`size-6 bg-stone-950 rounded-full flex justify-center items-center shrink-0 ${f.dim ? "opacity-20" : ""}`}>
              <img src={checkMarkUrl} alt="" width={20} height={20} />
            </div>
            <span className="text-lg text-stone-950">{f.label}</span>
          </motion.div>
        ))}
      </div>
      <motion.div variants={item} transition={{ duration: 0.55, ease: "easeOut" }} className="mt-10">
        <Link to="/dashboard" className={`block w-full py-4 rounded-xl font-medium text-center ${ctaClass}`}>
          {cta}
        </Link>
      </motion.div>
    </motion.div>
  );
}


function ToolIcon({ src, className, style }: { src: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`size-9 relative bg-white/10 rounded-lg flex items-center justify-center ${className ?? ""}`} style={style}>
      <img src={src} alt="" width={20} height={20} />
    </div>
  );
}

function SolanaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 397 311" className={className} xmlns="http://www.w3.org/2000/svg" aria-label="Solana">
      <defs>
        <linearGradient id="sol-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9945FF" />
          <stop offset="50%" stopColor="#19FB9B" />
          <stop offset="100%" stopColor="#14F195" />
        </linearGradient>
      </defs>
      <path fill="url(#sol-g)" d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h318c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8h-318c-5.8 0-8.7-7-4.6-11.1l62.7-62.7zM64.6 3.8C67.1 1.4 70.4 0 73.8 0h318c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8h-318c-5.8 0-8.7-7-4.6-11.1L64.6 3.8zM333.7 120.1c-2.4-2.4-5.7-3.8-9.2-3.8h-318c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h318c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z" />
    </svg>
  );
}

function ToolLucide({ Icon, className, style }: { Icon: React.ComponentType<{ className?: string; size?: number }>; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`size-9 relative bg-white/10 rounded-lg flex items-center justify-center text-neutral-100 ${className ?? ""}`} style={style}>
      <Icon size={18} className="opacity-90" />
    </div>
  );
}

function StaggeredWords({ text, baseDelay = 0, step = 90, active = true, groupSize = 1 }: { text: string; baseDelay?: number; step?: number; active?: boolean; groupSize?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => {
        const group = Math.floor(i / groupSize);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: active ? undefined : 0,
              animation: active ? "rise-up 0.9s ease-out forwards" : undefined,
              animationDelay: active ? `${baseDelay + group * step}ms` : undefined,
            }}
          >
            {w}{i < words.length - 1 ? "\u00A0" : ""}
          </span>
        );
      })}
    </>
  );
}

function CountNumber({ to, duration = 1.5, start }: { to: number; duration?: number; start: boolean }) {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toString());
  useEffect(() => {
    if (!start) return;
    const controls = animate(mv, to, { duration, ease: "easeOut" });
    return () => controls.stop();
  }, [start, to, duration, mv]);
  return <motion.span>{rounded}</motion.span>;
}

function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewFM(ref, { once: true, margin: "-100px" });

  // Cursor choreography keyframes (delays start after card appears ~0.6s)
  const cursorKeyframes = {
    opacity: [0, 1, 1, 1, 1],
    x: [100, -125, 35, 115, 115],
    y: [100, -10, -10, 40, 40],

  };
  const cursorTransition = {
    duration: 2.6,
    delay: 0.9,
    times: [0, 0.25, 0.6, 0.85, 1],
    ease: "easeInOut" as const,
  };

  return (
    <section ref={ref} className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Stat 1 */}
        <motion.div
          className="flex flex-col items-center text-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0 }}
        >
          <span className="text-6xl text-neutral-100">
            1<span className="text-neutral-100/40"> SDK</span>
          </span>
          <p className="text-2xl text-neutral-100 opacity-40 max-w-[250px]">
            One install — payments, access, proof, and rewards
          </p>
        </motion.div>

        {/* Stat 2 */}
        <motion.div
          className="flex flex-col items-center text-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        >
          <span className="text-6xl text-neutral-100">
            <CountNumber to={4} start={inView} /> <span className="text-neutral-100/40">modules</span>
          </span>
          <p className="text-2xl text-neutral-100 opacity-40 max-w-[340px]">
            Pay, Access, Proof, and Rewards — drop-in and modular
          </p>
        </motion.div>

        {/* Multiplayer card */}
        <motion.div
          className="relative bg-neutral-900 rounded-3xl p-10 w-full max-w-[570px] overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
        >
          <p className="text-4xl text-white leading-snug">
            One SDK.{" "}
            <span className="relative inline-block align-baseline px-2 py-1">
              {/* white sweep bar */}
              <motion.span
                aria-hidden
                className="absolute inset-0 bg-white rounded-sm origin-left"
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.91, delay: 1.55, ease: "linear" }}
                style={{ transformOrigin: "left center" }}
              />
              {/* white base text */}
              <span className="relative font-medium text-white">Four modules</span>
              {/* black overlay text revealed in sync with bar */}
              <motion.span
                aria-hidden
                className="absolute inset-0 px-2 py-1 font-medium text-stone-950 whitespace-nowrap"
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={inView ? { clipPath: "inset(0 0% 0 0)" } : { clipPath: "inset(0 100% 0 0)" }}
                transition={{ duration: 0.91, delay: 1.55, ease: "linear" }}
              >
                Four modules
              </motion.span>
            </span>{" "}
            — instant robot monetization.
          </p>
          {/* Animated cursor */}
          <motion.div
            className="absolute pointer-events-none"
            style={{ top: "40%", left: "55%" }}
            initial={{ opacity: 0, x: 100, y: 100 }}
            animate={inView ? cursorKeyframes : { opacity: 0, x: 100, y: 100 }}
            transition={cursorTransition}
          >
            <img src={blueArrowUrl} alt="" width={28} height={28} />
            <span className="absolute top-[22px] left-[18px] whitespace-nowrap bg-blue-500 text-white text-xs font-medium px-2 py-1 rounded-tr-md rounded-bl-md rounded-br-md">
              Modules
            </span>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

function useInView<T extends HTMLElement>(rootMargin = "0px 0px -15% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current || seen) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); obs.disconnect(); }
    }, { rootMargin });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [rootMargin, seen]);
  return [ref, seen] as const;
}

function TypingPlaceholderInput({ placeholder, startDelay = 0, speed = 70 }: { placeholder: string; startDelay?: number; speed?: number }) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let cancelled = false;
    let i = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = setTimeout(() => {
      const tick = () => {
        if (cancelled) return;
        i += 1;
        setShown(placeholder.slice(0, i));
        if (i < placeholder.length) {
          timer = setTimeout(tick, speed);
        } else {
          setDone(true);
        }
      };
      tick();
    }, startDelay);
    return () => {
      cancelled = true;
      clearTimeout(start);
      if (timer) clearTimeout(timer);
    };
  }, [placeholder, startDelay, speed]);
  return (
    <input
      type="text"
      placeholder={done ? placeholder : shown}
      className="flex-1 min-w-0 bg-transparent text-sm text-neutral-100 placeholder:text-transparent sm:placeholder:text-neutral-400 outline-none"
    />
  );
}

function Typewriter({ text, className, speed = 20, delay = 0 }: { text: string; className?: string; speed?: number; delay?: number }) {
  const ref = useRef<HTMLPreElement>(null);
  const inView = useInViewFM(ref, { once: true, margin: "-80px" });
  const [shown, setShown] = useState("");
  useEffect(() => {
    if (!inView) return;
    let i = 0;
    let raf = 0;
    const start = setTimeout(() => {
      const tick = () => {
        i += 1;
        setShown(text.slice(0, i));
        if (i < text.length) raf = window.setTimeout(tick, speed) as unknown as number;
      };
      tick();
    }, delay * 1000);
    return () => {
      clearTimeout(start);
      clearTimeout(raf);
    };
  }, [inView, text, speed, delay]);
  return (
    <pre ref={ref} className={className}>
      {shown}
      <span className="inline-block w-[0.5ch] -mb-0.5 bg-white/60 animate-pulse" style={{ height: "1em" }} />
    </pre>
  );
}



function WordsReveal({
  text,
  className,
  as = "span",
  step = 0.06,
  delay = 0,
  duration = 0.7,
  active,
}: {
  text: string;
  className?: string;
  as?: "span" | "h2" | "h3" | "p";
  step?: number;
  delay?: number;
  duration?: number;
  active?: boolean;
}) {
  const words = text.split(" ");
  const MotionTag = motion[as] as typeof motion.span;
  const triggerProps =
    active === undefined
      ? { whileInView: "visible" as const, viewport: { once: true, margin: "-80px" } }
      : { animate: active ? ("visible" as const) : ("hidden" as const) };
  return (
    <MotionTag
      className={className}
      initial="hidden"
      {...triggerProps}
      transition={{ staggerChildren: step, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <motion.span
          key={i}
          style={{ display: "inline-block" }}
          variants={{
            hidden: { opacity: 0, y: 18 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration, ease: "easeOut" }}
        >
          {w}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </MotionTag>
  );
}

function SectionHeader() {
  return (
    <div className="flex flex-col md:flex-row items-start justify-between mb-[80px] gap-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col gap-10 w-full md:max-w-[690px]"
      >
        <WordsReveal
          as="h2"
          className="text-4xl leading-tight text-neutral-100 font-normal"
          text="Robot operators have no easy way to get paid. Every operator hits the same wall — payments, low-latency streaming, access control, fraud protection, and rewards. That's months of work unrelated to robotics."
        />
        <div className="flex items-center gap-4">
          <button className="bg-white text-black rounded-xl px-5 py-4 text-[15px] font-medium hover:bg-neutral-200 transition-colors">
            See the Operator Console
          </button>
          <span className="md:hidden text-base text-neutral-500">The Problem</span>
        </div>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
        className="hidden md:block text-xl text-neutral-500 text-right shrink-0"
      >
        The Problem
      </motion.p>
    </div>
  );
}

function PillReveal({ delay, children }: { delay: number; children: React.ReactNode }) {
  return (
    <motion.div
      className="grow flex"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}



function Pill({ label, icon, bg, text, iconBg, invertIcon = false }: { label: string; icon: string; bg: string; text: string; iconBg: string; invertIcon?: boolean }) {
  return (
    <div
      style={{ backgroundColor: bg }}
      className={`h-20 w-full grow flex items-center gap-4 px-8 rounded-2xl cursor-pointer hover:scale-[1.02] transition-transform min-w-0 ${text}`}
    >
      <div className={`size-9 rounded-lg flex items-center justify-center shrink-0 ${iconBg}`}>
        <img src={icon} alt="" width={20} height={20} style={invertIcon ? { filter: "brightness(0)" } : undefined} />
      </div>
      <span className="text-2xl font-medium truncate">{label}</span>
    </div>
  );
}

function ListItem({ icon, label, active = false }: { icon: string; label: string; active?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl ${
        active
          ? "bg-white/5 bg-gradient-to-r from-[#999999]/20 via-transparent to-transparent border border-white/10 border-r-transparent border-b-transparent"
          : "border border-transparent"
      }`}

    >
      <div
        className={`size-8 rounded-md flex items-center justify-center ${
          active ? "bg-white/80" : "bg-white/5 border border-white/10"
        }`}
      >
        <img
          src={icon}
          alt=""
          width={16}
          height={16}
          style={active ? { filter: "invert(1)" } : undefined}
        />
      </div>
      <span className={`text-sm text-neutral-100 ${active ? "" : "opacity-60"}`}>{label}</span>
    </div>
  );
}

function CountUp({ end, duration = 1500, active, format = (n: number) => n.toLocaleString("en-US") }: { end: number; duration?: number; active: boolean; format?: (n: number) => string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(end * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, end, duration]);
  return <>{format(val)}</>;
}

function CountUpDelayed({ end, delay, active, duration = 1800 }: { end: number; delay: number; active: boolean; duration?: number }) {
  const [start, setStart] = useState(false);
  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => setStart(true), delay);
    return () => clearTimeout(t);
  }, [active, delay]);
  return <CountUp end={end} duration={duration} active={start} />;
}

function CountUpInView({ end, duration = 1500, delay = 0, format, active }: { end: number; duration?: number; delay?: number; format?: (n: number) => string; active?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInViewFM(ref, { once: true, margin: "-100px" });
  const trigger = active === undefined ? inView : active;
  const [start, setStart] = useState(false);
  useEffect(() => {
    if (!trigger) return;
    const t = setTimeout(() => setStart(true), delay);
    return () => clearTimeout(t);
  }, [trigger, delay]);
  return <span ref={ref}><CountUp end={end} duration={duration} active={start} format={format} /></span>;
}

function RevealItem({ active, delay, type = "rise", children, className, style }: { active: boolean; delay: number; type?: "rise" | "pop"; children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const anim = type === "rise"
    ? "rise-up 1s ease-out forwards"
    : "pop-in 0.7s cubic-bezier(0.22,1,0.36,1) forwards";
  return (
    <div
      className={className}
      style={{
        ...style,
        opacity: active ? undefined : 0,
        animation: active ? anim : undefined,
        animationDelay: active ? `${delay}ms` : undefined,
      }}
    >
      {children}
    </div>
  );
}

function FeatureCards() {
  const cardAnim = (delay: number) => ({
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, delay, ease: "easeOut" as const },
  });
  const [countActive, setCountActive] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-[30px]">
      {/* Card 1 */}
      <motion.div
        {...cardAnim(0.1)}
        className="relative h-[520px] rounded-3xl overflow-hidden bg-neutral-950 flex flex-col items-center text-center pt-12 px-6"
        style={{ backgroundImage: "radial-gradient(ellipse at 31% -7%, rgba(255,255,255,0.05), transparent)" }}
      >
        <WordsReveal as="h3" className="text-4xl text-neutral-100 leading-tight" text="Missing: per-action micro-payments" delay={0.2} />
        <WordsReveal as="p" className="mt-6 text-base opacity-40 text-neutral-100 max-w-[320px]" text="Card processors aren't built for 50-cent robot commands. Fees and friction kill the unit economics before you ship." delay={0.5} step={0.04} duration={0.6} />
        <motion.div
          className="absolute bottom-0 left-5 right-5 bg-white/5 border border-white/5 rounded-t-2xl p-3 pt-[30px] flex flex-col gap-1"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: { opacity: 0, y: 60 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut", delayChildren: 0.5, staggerChildren: 0.15 } },
          }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
        >
          {[
            { icon: typeUrl, label: "Card processor", active: true },
            { icon: imagePlusUrl, label: "Wallet checkout" },
            { icon: squareUrl, label: "Per-action billing" },
          ].map((it) => (
            <motion.div
              key={it.label}
              variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <ListItem icon={it.icon} label={it.label} active={it.active} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Card 2 */}
      <motion.div
        {...cardAnim(0.3)}
        className="relative h-[520px] rounded-3xl overflow-hidden bg-neutral-900 flex flex-col items-center text-center pt-12 px-6"
      >
        <WordsReveal as="h3" className="text-4xl text-neutral-100 leading-tight" text="Missing: engagement & rewards" delay={0.4} />
        <WordsReveal as="p" className="mt-6 text-base opacity-40 text-neutral-100 max-w-[340px]" text="Operators have no easy way to retain users. Without loyalty loops, the second visit never happens." delay={0.7} step={0.04} duration={0.6} />
        <motion.div
          className="mt-4 flex justify-center gap-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.12, delayChildren: 1.0 }}
        >
          {["No retention", "No rewards", "Churn"].map((t) => (
            <motion.span
              key={t}
              variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="bg-white/10 text-neutral-100 text-xs opacity-40 rounded-md px-2 py-1"
            >
              {t}
            </motion.span>
          ))}
        </motion.div>
        <motion.div
          className="absolute bottom-0 w-1/2 left-1/2 h-[240px]"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.5 }}
          style={{ x: "-50%" }}
        >
          <img src={womanAsset.url} alt="" className="w-full h-full object-cover object-top rounded-t-2xl" />
          <button className="absolute top-10 -right-6 bg-white text-black text-sm font-medium rounded-lg px-3 py-1.5 shadow-lg">
            Disputed
          </button>
        </motion.div>
      </motion.div>

      {/* Card 3 */}
      <motion.div
        {...cardAnim(0.5)}
        onViewportEnter={() => setCountActive(true)}
        className="relative h-[520px] rounded-3xl overflow-hidden"
        style={{ backgroundColor: "#D0C9B9" }}
      >
        <div className="flex items-start justify-between p-6 pb-0">
          <div>
            <WordsReveal as="p" className="text-2xl opacity-40 text-neutral-900" text="Missing: proof & trust" delay={0.6} step={0.08} />
            <WordsReveal
              as="h3"
              className="mt-1 text-neutral-900 leading-tight text-[36px] font-normal [font-family:'Inter_Tight',sans-serif]"
              text="Disputes without a receipt"
              delay={0.85}
              step={0.07}
            />
          </div>
          <img src={threeDotUrl} alt="" className="mt-3 shrink-0" />
        </div>
        <motion.div
          className="absolute bottom-[80px] left-0 w-full h-[180px] px-6 flex items-end justify-between gap-2 overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.7 }}
        >
          {["33%", "16%", "72%", "36%", "88%", "22%"].map((h, i) => (
            <motion.div
              key={i}
              className="relative w-full flex items-end"
              style={{ height: h }}
              variants={{ hidden: {}, visible: {} }}
            >
              <motion.div
                className="relative w-full h-full flex flex-col"
                variants={{
                  hidden: { y: "100%" },
                  visible: { y: 0, transition: { duration: 0.4, ease: "easeOut" } },
                }}
              >
                <div className="w-full h-1.5 bg-black shrink-0 z-20" />
                <div className="relative w-full flex-1 overflow-hidden">
                  <motion.div
                    className="absolute inset-0 w-full z-0"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(-45deg, rgba(0,0,0,0.06) 0, rgba(0,0,0,0.06) 8px, rgba(0,0,0,0.12) 8px, rgba(0,0,0,0.12) 16px)",
                      backgroundSize: "22.63px 22.63px",
                    }}
                    animate={{ backgroundPosition: ["0px 0px", "22.63px 0px"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 1.5 }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-black z-10"
                    variants={{
                      hidden: { y: "0%" },
                      visible: { y: "-100%", transition: { duration: 0.4, delay: 0.4, ease: "easeOut" } },
                    }}
                  />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
        <div className="absolute bottom-0 left-0 w-full h-[80px] flex items-end pb-4 px-6 gap-2">
          <span className="text-4xl text-neutral-900 leading-none">
            <CountUp end={27000} duration={3200} active={countActive} />
          </span>
          <span className="text-base text-neutral-900/80 leading-none pb-1">disputed actions</span>
        </div>
      </motion.div>
    </div>
  );
}

// Force clean production rebuild trigger

const ROADMAP_PHASES = [
  {
    phase: "Phase 1",
    timeline: "Weeks 1–5",
    title: "SDK + first operators",
    body: "RELAYR SDK live, first 5–10 operators integrated, fee-on-volume active, first revenue on the first paid action.",
  },
  {
    phase: "Phase 2",
    timeline: "Weeks 6–10",
    title: "Self-serve + rewards",
    body: "Self-serve onboarding, reference adapters, the RLY reward module, and operator dashboards.",
  },
  {
    phase: "Phase 3",
    timeline: "Weeks 11–16",
    title: "Network + discovery",
    body: "Operator directory and app for users, validator dispute layer, supplier support.",
  },
  {
    phase: "Phase 4",
    timeline: "Weeks 17–22",
    title: "Token + staking",
    body: "RLY staking, network fee-share, trust badges, fee discounts.",
  },
  {
    phase: "Phase 5",
    timeline: "Weeks 23–30",
    title: "Scale + machine economy",
    body: "x402 machine-to-machine payments, agents hiring robots, global operators, privacy module.",
  },
];

function RoadmapCycle() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewFM(ref, { once: false, margin: "-120px" });

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % ROADMAP_PHASES.length);
    }, 4200);
    return () => clearInterval(id);
  }, [inView]);

  const current = ROADMAP_PHASES[active];

  return (
    <div ref={ref} className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        {ROADMAP_PHASES.map((p, i) => (
          <button
            key={p.phase}
            onClick={() => setActive(i)}
            className="group flex items-center gap-2"
            aria-label={`Show ${p.phase}`}
          >
            <span
              className={`text-xs font-mono transition-colors ${
                i === active ? "text-neutral-100" : "text-neutral-500 group-hover:text-neutral-300"
              }`}
            >
              0{i + 1}
            </span>
            <span className="relative block h-[2px] w-12 bg-white/10 overflow-hidden rounded-full">
              <motion.span
                className="absolute inset-y-0 left-0 bg-white"
                initial={{ width: "0%" }}
                animate={{ width: i === active ? "100%" : i < active ? "100%" : "0%" }}
                transition={{ duration: i === active ? 4.2 : 0.3, ease: "linear" }}
              />
            </span>
          </button>
        ))}
      </div>

      <div className="relative min-h-[280px]">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-baseline gap-4">
              <span className="text-sm uppercase tracking-wider text-neutral-500">{current.timeline}</span>
            </div>
            <img src={whiteArrowUpRightUrl} alt="" width={28} height={28} />
          </div>
          <h3 className="text-4xl lg:text-5xl text-neutral-100 leading-tight mb-6">
            {current.phase} — {current.title}
          </h3>
          <p className="text-xl lg:text-2xl text-neutral-100 opacity-60 leading-8">
            {current.body}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

