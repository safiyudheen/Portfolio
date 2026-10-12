import { type ReactNode, useState } from "react";
import { motion } from "motion/react";
import { CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";

// ── Image Imports ──────────────────────────────────────────────────────────────
import imgToolFigma from "@/imports/GrabGoCaseStudy/c08ca8976786667ab190bb7074a1a33056db5058.png";
import imgToolForms from "@/imports/ToolsUsed/98c004cb5d7cef5620e155c19eb5985aaf9e2ef9.png";
import imgToolMiro from "@/imports/ToolsUsed/b032f83b5f0e4d4044529d2d595fdd5a1e5257e6.png";

import imgRectangle3 from "@/imports/MobileFrame-1/b74f21e91092516d745a5a3001823cc647d83c02.png";
import imgRectangle4 from "@/imports/MobileFrame-1/729ac8e6be6a91a631d846f04c644a2c4c594782.png";
import imgRectangle6 from "@/imports/MobileFrame-1/0c311dcced557aa87d8a01fe97df8ee50b48bca9.png";
import imgRectangle7 from "@/imports/MobileFrame-1/24aa9b67c40fc37bc592c7710b283357f55ded1e.png";
import imgRectangle196 from "@/imports/MobileFrame-1/c29bf8864bc30286b33c02c2a7ca4ed15ae9deed.png";
import imgRectangle197 from "@/imports/MobileFrame-1/adf89525778d081dc5aaa49899718e73fa24f3ea.png";
import imgRectangle202 from "@/imports/MobileFrame-1/4979c5370f68f3b9e5d9ac7f14237745d288300c.png";
import imgRectangle203 from "@/imports/MobileFrame-1/942f4a6a51377c36e3efb2105e4e29154dd732a5.png";
import imgRectangle204 from "@/imports/MobileFrame-1/b362436eaf586affe618b52d62878c499e7e004a.png";
import imgRectangle206 from "@/imports/MobileFrame-1/d5c781d3be26fb8b405b7f18944ecd8856d2aa62.png";
import imgRectangle207 from "@/imports/MobileFrame-1/9e26eebad4facd23763e5a1ce530bfde5f42fbbb.png";
import imgMobile2 from "@/imports/MobileFrame-1/9ccdedbd261061dc8e174ee9f1de197123951953.png";
import imgEllipse1 from "@/imports/MobileFrame-1/c9d86d6cd9e8ba4bc64cea6b75175e36f3ff3f75.png";

// ── Brand ──────────────────────────────────────────────────────────────────────
const A = "#0052cc"; // primary accent

// ── Helpers ───────────────────────────────────────────────────────────────────

function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <div className="w-8 h-[1.5px]" style={{ background: A }} />
      <span className="text-[0.68rem] font-mono tracking-[0.22em] uppercase" style={{ color: A }}>{text}</span>
    </div>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2
      className="font-display font-semibold text-ink tracking-[-0.025em] mb-6"
      style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}
    >{children}</h2>
  );
}

// Static phone frame shell wrapping an image
function PhoneShell({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      className="relative shrink-0"
      style={{
        width: 170,
        height: 368,
        borderRadius: 32,
        background: "linear-gradient(160deg, #2e2e2e 0%, #111 55%, #1c1c1c 100%)",
        boxShadow: "0 0 0 1.5px #3d3d3d, inset 0 0 0 1px #4a4a4a, 0 28px 56px rgba(0,0,0,0.5), 0 6px 18px rgba(0,0,0,0.35)",
        padding: "8px 6px",
      }}
    >
      {/* Side buttons */}
      <div className="absolute" style={{ left: -3, top: 56, width: 3, height: 10, borderRadius: "3px 0 0 3px", background: "#252525" }} />
      <div className="absolute" style={{ left: -3, top: 76, width: 3, height: 19, borderRadius: "3px 0 0 3px", background: "#252525" }} />
      <div className="absolute" style={{ left: -3, top: 101, width: 3, height: 19, borderRadius: "3px 0 0 3px", background: "#252525" }} />
      <div className="absolute" style={{ right: -3, top: 86, width: 3, height: 31, borderRadius: "0 3px 3px 0", background: "#252525" }} />
      {/* Screen */}
      <div className="relative overflow-hidden size-full rounded-[22px] bg-black">
        <img src={src} alt={alt} className="absolute inset-0 w-full h-full object-cover" />
        {/* Dynamic island — slim pill that sits above status bar content */}
        <div
          className="absolute left-1/2 -translate-x-1/2 z-10 pointer-events-none"
          style={{
            top: 6,
            width: 52,
            height: 12,
            borderRadius: 8,
            background: "#000",
            boxShadow: "0 0 0 1.5px rgba(255,255,255,0.06)",
          }}
        />
        {/* Home indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 pointer-events-none" style={{ width: 72, height: 3, borderRadius: 3, background: "rgba(255,255,255,0.3)" }} />
      </div>
    </div>
  );
}

// Cycling phone frame
function PhoneCarousel({ screens }: { screens: { src: string; label: string }[] }) {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i - 1 + screens.length) % screens.length);
  const next = () => setIdx((i) => (i + 1) % screens.length);

  return (
    <div className="flex flex-col items-center gap-5">
      <PhoneShell src={screens[idx].src} alt={screens[idx].label} />
      <div className="flex items-center gap-4">
        <button onClick={prev} className="w-8 h-8 rounded-full bg-card-bg border border-ink/[0.1] flex items-center justify-center hover:bg-card-subtle transition-colors">
          <ChevronLeft className="w-4 h-4 text-ink/50" />
        </button>
        <span className="text-[0.65rem] font-mono text-ink/40 tracking-[0.14em] uppercase min-w-[7rem] text-center">
          {screens[idx].label}
        </span>
        <button onClick={next} className="w-8 h-8 rounded-full bg-card-bg border border-ink/[0.1] flex items-center justify-center hover:bg-card-subtle transition-colors">
          <ChevronRight className="w-4 h-4 text-ink/50" />
        </button>
      </div>
      {/* Dots */}
      <div className="flex gap-1.5">
        {screens.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className="rounded-full transition-all"
            style={{ width: i === idx ? 18 : 6, height: 6, background: i === idx ? A : "rgba(0,0,0,0.12)" }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

export function RubBankCaseStudyContent() {
  const PROCESS_STEPS = [
    { label: "Empathize", desc: "User research & target audience analysis" },
    { label: "Define", desc: "Persona, empathy map & problem statement" },
    { label: "Ideate", desc: "Value proposition & user flow mapping" },
    { label: "Design", desc: "Wireframes & high-fidelity screens" },
    { label: "Prototype", desc: "Interactive prototype in Figma" },
    { label: "Test", desc: "Usability study & design iteration" },
  ];

  const ONBOARDING_SCREENS = [
    { src: imgRectangle207, label: "Splash Screen" },
    { src: imgRectangle3, label: "Onboarding 1" },
    { src: imgRectangle4, label: "Onboarding 2" },
    { src: imgRectangle6, label: "Onboarding 3" },
  ];

  const HOME_SCREENS = [
    { src: imgRectangle202, label: "Home Screen" },
    { src: imgRectangle7, label: "Dashboard" },
    { src: imgRectangle204, label: "Services" },
  ];

  const REG_SCREENS = [
    { src: imgRectangle206, label: "Registration" },
    { src: imgRectangle203, label: "Mobile Verification" },
    { src: imgRectangle196, label: "KYC Authentication" },
    { src: imgRectangle197, label: "PIN Creation" },
  ];

  const ACCESSIBILITY = [
    "Enable dark mode for users who prefer a darker color scheme to reduce eye strain and conserve battery life.",
    "Used icons to help make navigation easier. Used detailed imagery to help all users better understand the designs.",
    "Use of 60-30-10 colour scheme with colour contrast meeting Web Content Accessibility Guidelines.",
    "Easy button to change the language at all pages.",
  ];

  return (
    <div style={{ overflowX: "clip" }}>

      {/* ─── 1. Project Overview ─────────────────────────────────────────── */}
      <section className="py-20 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionLabel text="Project Overview" />
            <div className="grid lg:grid-cols-[1fr_340px] gap-12 items-start">
              <div>
                <SectionHeading>
                  Digitizing banking for Hisar's Next Billion Users.
                </SectionHeading>
                <p className="text-ink/65 leading-[1.85] text-base mb-4">
                  <span className="font-semibold" style={{ color: A }}>RUB Bank Ease</span> is a{" "}
                  <span className="font-semibold" style={{ color: A }}>mobile banking app</span> designed to bring
                  digital banking to the residents of Hisar, Haryana — including NBU (Next Billion) users who are
                  new to smartphones and mobile services. The project focuses on{" "}
                  <span className="font-semibold" style={{ color: A }}>onboarding</span> and the{" "}
                  <span className="font-semibold" style={{ color: A }}>home page</span>, ensuring all customers
                  can confidently understand and use the app.
                </p>
                <p className="text-ink/55 leading-[1.85] text-base">
                  RUB Bank has been serving Hisar for over two decades and is launching this app to embrace digital
                  transformation and provide an enhanced banking experience for all its customers.
                </p>
              </div>
              {/* Stat cards */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { stat: "2+", unit: "Decades", label: "RUB Bank in Hisar" },
                  { stat: "NBU", unit: "Focus", label: "Next Billion Users" },
                  { stat: "10+", unit: "Screens", label: "Designed" },
                  { stat: "3", unit: "Languages", label: "Hindi, Haryanvi, English" },
                ].map(({ stat, unit, label }) => (
                  <div key={label} className="bg-card-bg rounded-2xl border border-ink/[0.07] p-5">
                    <p className="font-display text-3xl font-semibold leading-none mb-0.5" style={{ color: A }}>
                      {stat}
                    </p>
                    <p className="text-[0.7rem] font-mono text-ink/35 tracking-[0.14em] uppercase">{unit}</p>
                    <p className="text-xs text-ink/50 mt-2">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Tools */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <span className="text-xs font-mono text-ink/35 tracking-[0.14em] uppercase">Tools</span>
              {[
                { src: imgToolFigma, name: "Figma" },
                { src: imgToolForms, name: "Google Forms" },
                { src: imgToolMiro, name: "Miro" },
              ].map(({ src, name }) => (
                <div key={name} className="flex items-center gap-2 px-3 py-2 bg-card-bg rounded-xl border border-ink/[0.07]">
                  <img src={src} alt={name} className="w-7 h-7 rounded-lg object-cover" />
                  <span className="text-xs font-medium text-ink/70">{name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 2. Design Process ───────────────────────────────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionLabel text="Design Process" />
            <SectionHeading>A structured double-diamond approach</SectionHeading>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-8">
              {PROCESS_STEPS.map((step, i) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="relative bg-card-bg rounded-2xl border border-ink/[0.07] p-5 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-0.5" style={{ background: `linear-gradient(to right, ${A}cc, transparent)` }} />
                  <p className="text-xs font-mono tracking-[0.2em] uppercase mb-2" style={{ color: A }}>
                    0{i + 1}
                  </p>
                  <p className="font-display font-semibold text-ink text-base mb-1.5">{step.label}</p>
                  <p className="text-ink/45 text-sm leading-[1.6]">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 3. Problem & Solution ───────────────────────────────────────── */}
      <section className="py-20 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Problem & Solution" />
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="bg-card-bg rounded-3xl border p-8"
              style={{ borderColor: `${A}33` }}
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center mb-5" style={{ background: `${A}1a` }}>
                <div className="w-3 h-3 rounded-full" style={{ background: A }} />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink mb-4 tracking-tight">The Problem</h3>
              <p className="text-ink/60 leading-[1.8] text-sm">
                A fair share of RUB Customers are <strong className="text-ink/80">NBU Users</strong> who are not
                familiar with mobile banking apps. They feel afraid or reluctant to use these applications, though
                apps greatly ease the banking process. These users still prefer traditional methods — visiting the
                bank in person or using ATMs.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="rounded-3xl border p-8"
              style={{ background: `${A}08`, borderColor: `${A}26` }}
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center mb-5 relative" style={{ background: `${A}1a` }}>
                <div className="w-3 h-0.5 rounded" style={{ background: A }} />
                <div className="w-0.5 h-3 rounded absolute" style={{ background: A }} />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink mb-4 tracking-tight">The Solution</h3>
              <p className="text-ink/60 leading-[1.8] text-sm">
                Design an app that is <strong className="text-ink/80">easy to use for NBU users</strong>. The
                onboarding process should be clear and concise, the home page well-organized and easy to navigate,
                with clear instructions on how to use each feature — so even first-time smartphone users can bank
                with confidence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── 4. Understanding The Users ──────────────────────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Empathize — Understanding the Users" />
          <SectionHeading>Who are the target users?</SectionHeading>
          <p className="text-ink/60 leading-[1.85] text-sm mb-10 max-w-2xl">
            The app primarily targets the existing and potential customers of RUB Bank — residents of Hisar,
            Haryana spanning diverse ages, occupations, and technology proficiency levels.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: "📍",
                label: "Geographic Location",
                text: "The primary target audience is the residents of Hisar, Haryana, where RUB Bank has a strong presence.",
              },
              {
                icon: "👥",
                label: "Demographics",
                text: "All age groups — young adults, middle-aged, and senior citizens — across students, salaried employees, self-employed, business owners, and retirees.",
              },
              {
                icon: "₹",
                label: "Economy",
                text: "Hisar is a major agricultural and industrial hub in Haryana with numerous educational institutions and diverse income levels.",
              },
              {
                icon: "🗣",
                label: "Linguistic Preferences",
                text: "The most common languages in Hisar are Hindi, Haryanvi, and English.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="bg-card-bg rounded-2xl border border-ink/[0.07] p-6"
              >
                <span className="text-2xl block mb-4">{item.icon}</span>
                <p className="font-display font-semibold text-ink text-sm mb-2">{item.label}</p>
                <p className="text-ink/55 text-xs leading-[1.75]">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. Persona ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Define — User Persona" />
          <SectionHeading>Amit Sharma — Sharma Ji</SectionHeading>
          <p className="text-ink/55 text-sm leading-[1.85] mb-10 max-w-2xl">
            A persona was developed to represent the primary user archetype for RUB Bank Ease — an NBU user
            upgrading to a smartphone for the first time.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card-bg rounded-3xl border border-ink/[0.07] overflow-hidden grid md:grid-cols-[260px_1fr]"
          >
            {/* Left — photo & vitals */}
            <div className="p-8 flex flex-col items-center gap-5 border-b md:border-b-0 md:border-r border-ink/[0.06]" style={{ background: `${A}08` }}>
              <div className="w-24 h-24 rounded-full overflow-hidden border-2" style={{ borderColor: `${A}44` }}>
                <img src={imgEllipse1} alt="Amit Sharma" className="w-full h-full object-cover" />
              </div>
              <div className="text-center">
                <p className="font-display font-semibold text-ink text-lg">Amit Sharma</p>
                <p className="text-ink/45 text-xs mt-1">Shop Owner · Hisar, Haryana</p>
                <p className="text-xs italic mt-3 font-medium" style={{ color: A }}>"I want to understand the new app."</p>
              </div>
              <div className="w-full text-xs text-ink/55 space-y-1.5 pt-4 border-t border-ink/[0.07]">
                {[["Age", "45"], ["Education", "5th Class"], ["Location", "Hisar, Haryana"], ["Occupation", "Shop Owner"]].map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-ink/35 font-mono">{k}</span>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
              <div className="w-full pt-3 border-t border-ink/[0.07]">
                <p className="text-[0.6rem] font-mono text-ink/35 tracking-[0.14em] uppercase mb-2">Most Used Apps</p>
                <div className="flex gap-2 flex-wrap">
                  {["WhatsApp", "YouTube", "Ludo"].map((app) => (
                    <span key={app} className="text-[0.65rem] px-2.5 py-1 rounded-full font-medium" style={{ background: `${A}18`, color: A }}>{app}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — bio, goals, challenges */}
            <div className="p-8 grid sm:grid-cols-[1fr_1fr] gap-6">
              <div className="sm:col-span-2 pb-5 border-b border-ink/[0.06]">
                <p className="text-[0.65rem] font-mono tracking-[0.2em] uppercase mb-2" style={{ color: A }}>Bio</p>
                <p className="text-ink/65 text-sm leading-[1.85]">
                  Sharma Ji is a well-respected family man in Hisar, Haryana. He has been running a small shop for
                  many years and has developed strong ties within the local community. Despite not having advanced
                  education, he is considered knowledgeable about financial matters and has been a loyal customer
                  of RUB Bank for the past 23 years. Recently, Sharma Ji upgraded his old phone to a smartphone.
                </p>
              </div>
              <div>
                <p className="text-[0.65rem] font-mono tracking-[0.2em] uppercase mb-3" style={{ color: A }}>Goals</p>
                <ul className="space-y-2 text-ink/65 text-sm">
                  {[
                    "Make his banking experience faster, easier, and more convenient.",
                    "Use the app to make payments and transfers.",
                    "Use the app to track his spending.",
                  ].map((g) => (
                    <li key={g} className="flex gap-2"><span className="mt-0.5 shrink-0" style={{ color: A }}>•</span>{g}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[0.65rem] font-mono tracking-[0.2em] uppercase mb-3" style={{ color: A }}>Challenges</p>
                <ul className="space-y-2 text-ink/65 text-sm">
                  {[
                    "No familiarity with digital banking — may need assistance with the app's functionalities.",
                    "Hesitant to adopt new technology if it appears complicated or difficult to understand.",
                    "Worried about security and privacy of personal financial information.",
                  ].map((c) => (
                    <li key={c} className="flex gap-2"><span className="mt-0.5 shrink-0" style={{ color: A }}>•</span>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 6. Empathy Map ──────────────────────────────────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Define — Empathy Map" />
          <SectionHeading>{"Sharma Ji's world"}</SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            {[
              {
                q: "FEELS",
                items: [
                  "Open to adopting new technology but may feel apprehensive if it seems complicated.",
                  "Wants reassurance about the security of his personal and financial information.",
                  "Excited about the introduction of the new app.",
                  "Curious about the purposes and benefits of the app.",
                ],
              },
              {
                q: "SAYS",
                items: [
                  '"I\'ve been a customer of RUB Bank for 23 years."',
                  '"I enjoy using YouTube, WhatsApp, and LUDO on my phone."',
                  '"I upgraded my phone to a smartphone recently."',
                  '"I want to understand the new app and its purposes."',
                ],
              },
              {
                q: "THINKS",
                items: [
                  '"Will the new app make banking easier for me?"',
                  '"I hope the app is user-friendly and not too complicated."',
                  '"I want to stay updated with technology and improve my banking experience."',
                  '"I hope the app will have features that are relevant to my banking needs."',
                ],
              },
              {
                q: "DOES",
                items: [
                  "Upgraded his old phone to a smartphone.",
                  "Uses YouTube, WhatsApp, and LUDO on his phone for entertainment.",
                  "Visits the RUB Bank branch for traditional banking tasks.",
                  "Seeks assistance when using new technology.",
                ],
              },
            ].map((quad, i) => (
              <motion.div
                key={quad.q}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="bg-card-bg rounded-2xl border border-ink/[0.07] p-6"
              >
                <p className="text-[0.65rem] font-mono tracking-[0.2em] uppercase mb-4 font-semibold" style={{ color: A }}>{quad.q}</p>
                <ul className="space-y-2">
                  {quad.items.map((item) => (
                    <li key={item} className="flex gap-2 text-ink/65 text-sm leading-[1.7]">
                      <span className="shrink-0 mt-1 w-1 h-1 rounded-full" style={{ background: A }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. Problem Statement ────────────────────────────────────────── */}
      <section className="py-20 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Define — Problem Statement" />
          <SectionHeading>Design challenge</SectionHeading>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card-bg rounded-3xl border border-ink/[0.07] p-8 md:p-12 max-w-4xl"
          >
            <p className="text-ink/70 text-sm leading-[1.85]">
              <span className="font-semibold" style={{ color: A }}>Design</span>{" "}
              an onboarding process and home page for the new digital banking app for the RUB Bank in Hisar, Haryana,
              that caters to users like Sharma Ji, who have moderate or very limited technological proficiency and are
              looking for a convenient and user-friendly digital banking experience. The goal is to ensure that Sharma
              Ji <strong className="text-ink/80">understands the purpose and benefits</strong> of the app,
              feels <strong className="text-ink/80">confident</strong> in using it, and can easily navigate through its
              features to manage his banking transactions effectively.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── 8. Value Proposition ────────────────────────────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Ideate — Value Proposition" />
          <SectionHeading>What RUB Bank Ease offers</SectionHeading>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {[
              { n: "01", label: "Simplified Banking Experience", desc: "User-friendly interface making it easy to navigate and perform transactions." },
              { n: "02", label: "Enhanced Security Measures", desc: "Encryption and multi-factor authentication with clear security communication." },
              { n: "03", label: "Convenient Account Management", desc: "Check balances, view history, transfer funds, and pay bills without visiting the branch." },
              { n: "04", label: "24/7 Customer Support", desc: "Round-the-clock support for any queries or concerns that arise while using the app." },
              { n: "05", label: "Personalized Services and Offers", desc: "Tailored recommendations & offers based on users' history and preferences." },
            ].map(({ n, label, desc }, i) => (
              <motion.div
                key={n}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="relative bg-card-bg rounded-2xl border border-ink/[0.07] p-6 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-0.5" style={{ background: `linear-gradient(to right, ${A}cc, transparent)` }} />
                <p className="text-xs font-mono mb-2 tracking-widest" style={{ color: `${A}99` }}>{n}</p>
                <p className="font-display font-semibold text-ink text-base mb-2">{label}</p>
                <p className="text-sm text-ink/55 leading-[1.65]">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 9. Design Guide — Typography ────────────────────────────────── */}
      <section className="py-20 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Design Guide — Typography" />
          <SectionHeading>Type system</SectionHeading>
          <p className="text-ink/55 text-sm leading-[1.85] mb-10 max-w-2xl">
            Colour, Typography and Icons have been chosen considering the visual feel and accessibility. We tried to
            reflect trust and friendliness of the brand. Visual design follows Gestalt principles, resulting in a
            user-friendly and intuitive interface.
          </p>

          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { family: "General Sans", weight: "Medium", role: "Body text & descriptions" },
              { family: "Round Elegance", weight: "Regular", role: "Brand wordmark & logo" },
              { family: "Raleway", weight: "Semi-Bold", role: "Headings & section titles" },
            ].map((f) => (
              <div key={f.family} className="bg-card-bg rounded-2xl border border-ink/[0.07] p-6 text-center">
                <div className="text-5xl mb-3 leading-none text-ink" style={{ fontFamily: f.family }}>Aa</div>
                <p className="font-display font-semibold text-ink text-sm">{f.family}</p>
                <p className="text-ink/40 text-xs mt-0.5">{f.weight}</p>
                <p className="text-ink/35 text-[0.65rem] mt-3 font-mono">{f.role}</p>
                <p className="text-ink/20 text-[0.6rem] mt-2 tracking-wider">abcdefghijklmnopqrstuvwxyz</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 10. Design Guide — Colour ───────────────────────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <SectionLabel text="Design Guide — Colour" />
          <SectionHeading>Colour palette</SectionHeading>

          <div className="grid lg:grid-cols-[1fr_auto] gap-4 items-start">

            {/* Primary scale */}
            <div className="bg-card-bg rounded-2xl border border-ink/[0.07] p-4 min-w-0">
              <p className="text-xs font-mono text-ink/35 tracking-[0.18em] uppercase mb-4">Primary Brand Scale</p>
              <div className="flex rounded-xl overflow-hidden h-36">
                {[
                  { hex: "#000205", name: "Darkest" },
                  { hex: "#001533", name: "900" },
                  { hex: "#002966", name: "800" },
                  { hex: "#003e99", name: "700" },
                  { hex: "#0052cc", name: "600" },
                  { hex: "#0067ff", name: "Primary" },
                  { hex: "#3385ff", name: "400" },
                  { hex: "#66a4ff", name: "300" },
                  { hex: "#99c2ff", name: "200" },
                  { hex: "#cce1ff", name: "100" },
                  { hex: "#f0f6ff", name: "Lightest" },
                ].map(({ hex, name }) => (
                  <div
                    key={hex}
                    className="flex-1 flex flex-col justify-end pb-2 px-0.5 transition-all duration-300 hover:flex-[2]"
                    style={{ background: hex }}
                  >
                    <p
                      className="text-[0.6rem] font-mono leading-tight text-center truncate"
                      style={{ color: hex < "#008000" ? "rgba(255,255,255,0.65)" : "rgba(0,0,0,0.5)", writingMode: "vertical-rl", transform: "rotate(180deg)", margin: "0 auto" }}
                    >
                      {name}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2 px-1">
                <span className="text-[0.6rem] font-mono text-ink/30">#000205</span>
                <span className="text-[0.6rem] font-mono" style={{ color: A }}>Primary — #0067FF</span>
                <span className="text-[0.6rem] font-mono text-ink/30">#f0f6ff</span>
              </div>
            </div>

            {/* Neutral + Semantic — always side by side */}
            <div className="flex gap-3">
              <div className="bg-card-bg rounded-2xl border border-ink/[0.07] p-4 flex-1 min-w-0">
                <p className="text-xs font-mono text-ink/35 tracking-[0.18em] uppercase mb-4">Neutral</p>
                <div className="flex rounded-xl overflow-hidden h-36">
                  {[
                    { hex: "#ffffff", name: "White", light: true },
                    { hex: "#000205", name: "Black", light: false },
                  ].map(({ hex, name, light }) => (
                    <div
                      key={hex}
                      className="flex-1 flex flex-col justify-end pb-2 px-0.5 transition-all duration-300 hover:flex-[2]"
                      style={{ background: hex, border: light ? "1px solid rgba(0,0,0,0.08)" : undefined }}
                    >
                      <p
                        className="text-[0.6rem] font-mono leading-tight text-center truncate"
                        style={{ color: light ? "rgba(0,0,0,0.45)" : "rgba(255,255,255,0.6)", writingMode: "vertical-rl", transform: "rotate(180deg)", margin: "0 auto" }}
                      >
                        {name}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-2 px-1">
                  <span className="text-[0.6rem] font-mono text-ink/30">#fff</span>
                  <span className="text-[0.6rem] font-mono text-ink/30">#000</span>
                </div>
              </div>

              <div className="bg-card-bg rounded-2xl border border-ink/[0.07] p-4 flex-1 min-w-0">
                <p className="text-xs font-mono text-ink/35 tracking-[0.18em] uppercase mb-4">Semantic</p>
                <div className="flex rounded-xl overflow-hidden h-36">
                  {[
                    { hex: "#fa2525", name: "Error" },
                    { hex: "#008c0e", name: "Success" },
                  ].map(({ hex, name }) => (
                    <div
                      key={hex}
                      className="flex-1 flex flex-col justify-end pb-2 px-0.5 transition-all duration-300 hover:flex-[2]"
                      style={{ background: hex }}
                    >
                      <p
                        className="text-[0.6rem] font-mono leading-tight text-center truncate"
                        style={{ color: "rgba(255,255,255,0.7)", writingMode: "vertical-rl", transform: "rotate(180deg)", margin: "0 auto" }}
                      >
                        {name}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-2 px-1">
                  <span className="text-[0.6rem] font-mono text-ink/30">#fa2525</span>
                  <span className="text-[0.6rem] font-mono text-ink/30">#008c0e</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 11. Accessibility ───────────────────────────────────────────── */}
      <section className="py-20 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Design Guide — Accessibility Considerations" />
          <SectionHeading>Designed for everyone</SectionHeading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {ACCESSIBILITY.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-card-bg rounded-2xl border border-ink/[0.07] p-5 flex gap-4 items-start"
              >
                <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: A }} />
                <p className="text-ink/65 text-sm leading-[1.7]">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 12a. Onboarding Screens ─────────────────────────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-center gap-10">
            {/* Left — text ~38% */}
            <div className="lg:w-1/3 shrink-0">
              <SectionLabel text="Design — Onboarding" />
              <SectionHeading>Getting users started with ease</SectionHeading>
              <p className="text-ink/55 text-sm leading-[1.85]">
                The onboarding flow is intentionally simple and welcoming — each screen introduces one idea
                at a time, ensuring that even first-time smartphone users can follow along without confusion
                or anxiety before they begin their banking journey.
              </p>
            </div>
            {/* Right — overlapping screens, scrollable on mobile */}
            <div className="flex-1 min-w-0 overflow-x-auto pb-2 pt-4 -mr-6 -ml-6 lg:ml-0 lg:-mr-12">
              <div className="flex justify-center lg:justify-end items-end pb-4 pl-6 lg:pl-0 pr-6 lg:pr-12" style={{ minWidth: "min-content" }}>
              {[
                { src: imgRectangle207, label: "Splash Screen" },
                { src: imgRectangle3, label: "Onboarding 1" },
                { src: imgRectangle4, label: "Onboarding 2" },
                { src: imgRectangle6, label: "Onboarding 3" },
              ].map(({ src, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col items-center gap-3 group"
                  style={{ marginLeft: i === 0 ? 0 : -24, zIndex: i, position: "relative" }}
                >
                  <div className="transition-transform duration-300 group-hover:-translate-y-3 group-hover:z-10" style={{ position: "relative", zIndex: "inherit" }}>
                    <PhoneShell src={src} alt={label} />
                  </div>
                  <span className="text-[0.6rem] font-mono text-ink/35 tracking-[0.12em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-200">{label}</span>
                </motion.div>
              ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 12b. Registration Screens ───────────────────────────────────── */}
      <section className="py-20 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-center gap-10">
            {/* Left — text ~38% */}
            <div className="lg:w-1/3 shrink-0">
              <SectionLabel text="Design — Registration" />
              <SectionHeading>A smooth path to account setup</SectionHeading>
              <p className="text-ink/55 text-sm leading-[1.85]">
                New users are guided step by step through registration — from basic details and mobile
                verification to KYC authentication and PIN creation. Every screen uses plain language and
                large inputs to reduce friction for NBU users.
              </p>
            </div>
            {/* Right — overlapping screens, scrollable on mobile */}
            <div className="flex-1 min-w-0 overflow-x-auto pb-2 pt-4 -mr-6 -ml-6 lg:ml-0 lg:-mr-12">
              <div className="flex justify-center lg:justify-end items-end pb-4 pl-6 lg:pl-0 pr-6 lg:pr-12" style={{ minWidth: "min-content" }}>
              {[
                { src: imgRectangle206, label: "Registration" },
                { src: imgRectangle203, label: "Mobile Verification" },
                { src: imgRectangle196, label: "KYC Authentication" },
                { src: imgRectangle197, label: "PIN Creation" },
              ].map(({ src, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col items-center gap-3 group"
                  style={{ marginLeft: i === 0 ? 0 : -24, zIndex: i, position: "relative" }}
                >
                  <div className="transition-transform duration-300 group-hover:-translate-y-3" style={{ position: "relative", zIndex: "inherit" }}>
                    <PhoneShell src={src} alt={label} />
                  </div>
                  <span className="text-[0.6rem] font-mono text-ink/35 tracking-[0.12em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-200">{label}</span>
                </motion.div>
              ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 12c. Main Screens — Light & Dark ────────────────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-center gap-10">
            {/* Left — text ~38% */}
            <div className="lg:w-1/3 shrink-0">
              <SectionLabel text="Design — Main Screens" />
              <SectionHeading>Home screen —{" "}<br />light & dark</SectionHeading>
              <p className="text-ink/55 text-sm leading-[1.85]">
                The home screen is the heart of RUB Bank Ease — offering clear account summaries, quick
                access to key actions, and visual hierarchy designed for users of all proficiency levels.
                Both light and dark themes are fully supported.
              </p>
            </div>
            {/* Right — 2 phones, evenly spaced */}
            <div className="flex flex-1 justify-center items-end gap-3 pb-6">
              {[
                { src: imgRectangle7, label: "Home — Light" },
                { src: imgRectangle202, label: "Home — Dark" },
              ].map(({ src, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="flex flex-col items-center gap-3 group"
                >
                  <div className="transition-transform duration-300 group-hover:-translate-y-3">
                    <PhoneShell src={src} alt={label} />
                  </div>
                  <span className="text-[0.6rem] font-mono text-ink/35 tracking-[0.12em] uppercase">{label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 13. Interactive Prototype ───────────────────────────────────── */}
      <section className="py-20 bg-surf overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-center">

            {/* Left — heading & description */}
            <div className="lg:w-1/2 flex flex-col justify-center pr-0 lg:pr-12 mb-12 lg:mb-0">
              <SectionLabel text="Interactive Prototype" />
              <SectionHeading>Experience RUB Bank Ease</SectionHeading>
              <p className="text-ink/55 text-sm leading-[1.85] max-w-md">
                Click through the fully interactive prototype to explore the complete onboarding flow,
                registration journey, and home screen experience exactly as designed.
              </p>
            </div>

            {/* Right — phone with embedded prototype */}
            <div className="lg:w-1/2 flex justify-center">
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
                style={{
                  width: 280,
                  height: 606,
                  borderRadius: 44,
                  background: "linear-gradient(160deg, #2e2e2e 0%, #111 55%, #1c1c1c 100%)",
                  boxShadow: "0 0 0 1.5px #3d3d3d, inset 0 0 0 1px #4a4a4a, 0 32px 64px rgba(0,0,0,0.5), 0 6px 20px rgba(0,0,0,0.35)",
                  padding: "12px 9px",
                }}
              >
                {/* Silent switch */}
                <div className="absolute" style={{ left: -4, top: 90, width: 4, height: 14, borderRadius: "3px 0 0 3px", background: "#252525", boxShadow: "-1px 0 0 #505050" }} />
                {/* Volume buttons */}
                <div className="absolute" style={{ left: -4, top: 124, width: 4, height: 30, borderRadius: "3px 0 0 3px", background: "#252525", boxShadow: "-1px 0 0 #505050" }} />
                <div className="absolute" style={{ left: -4, top: 164, width: 4, height: 30, borderRadius: "3px 0 0 3px", background: "#252525", boxShadow: "-1px 0 0 #505050" }} />
                {/* Power button */}
                <div className="absolute" style={{ right: -4, top: 144, width: 4, height: 48, borderRadius: "0 3px 3px 0", background: "#252525", boxShadow: "1px 0 0 #505050" }} />

                <div
                  className="relative overflow-hidden"
                  style={{ width: "100%", height: "100%", borderRadius: 34, background: "#000" }}
                >
                  <iframe
                    src="https://embed.figma.com/proto/6B3F2Z8DJMe5AvleeDrBIn/Portfolio-Pages?node-id=225-2451&scaling=scale-down-width&content-scaling=fixed&page-id=187%3A19054&starting-point-node-id=225%3A2451&embed-host=share&hide-ui=1"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: 360,
                      height: 800,
                      border: "none",
                      transform: "scale(0.728)",
                      transformOrigin: "top left",
                    }}
                    allowFullScreen
                    title="RUB Bank Ease Interactive Prototype"
                  />
                  {/* Dynamic island */}
                  <div className="absolute left-1/2 -translate-x-1/2 z-10 pointer-events-none" style={{ top: 10, width: 96, height: 24, borderRadius: 14, background: "#000" }} />
                  {/* Home indicator */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 pointer-events-none" style={{ width: 100, height: 4, borderRadius: 3, background: "rgba(255,255,255,0.3)" }} />
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
