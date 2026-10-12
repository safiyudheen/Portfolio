import { motion } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";

const ACCENT = "#004384";
const ACCENT_LIGHT = "#62b1ff";

const DESKTOP_PROTO = "https://embed.figma.com/proto/6B3F2Z8DJMe5AvleeDrBIn/Portfolio-Pages?node-id=142-18596&scaling=min-zoom&content-scaling=fixed&page-id=134%3A10015&starting-point-node-id=142%3A18596&show-proto-sidebar=1&embed-host=share&hide-ui=1";
const MOBILE_PROTO  = "https://embed.figma.com/proto/6B3F2Z8DJMe5AvleeDrBIn/Portfolio-Pages?node-id=141-1966&scaling=min-zoom&content-scaling=fixed&page-id=134%3A10015&starting-point-node-id=141%3A1966&show-proto-sidebar=1&embed-host=share&hide-ui=1";

function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-8 h-[1.5px]" style={{ background: ACCENT }} />
      <span className="text-[0.7rem] font-mono tracking-[0.22em] uppercase" style={{ color: ACCENT }}>
        {text}
      </span>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ink tracking-[-0.02em] mb-6">
      {children}
    </h2>
  );
}

const FEATURES = [
  "Organised design following Gestalt Principles for seamless navigation",
  "Consolidated dashboard with key information at a glance",
  "One-click access to favourite banking methods",
  "Easy-to-digest data beautifully presented through visualisations",
  "Visual design reflecting brand identity — trust and friendliness",
  "Mobile-optimised responsive layout",
];

const BRAND_COLORS = [
  { hex: "#002040", label: "Navy" },
  { hex: "#004384", label: "Blue" },
  { hex: "#62b1ff", label: "Sky" },
  { hex: "#89c4ff", label: "Light" },
  { hex: "#ddeeff", label: "Pale" },
];

const SECONDARY_COLORS = [
  { light: "#ff808c", dark: "#85000d", label: "Red" },
  { light: "#d980ff", dark: "#5c0084", label: "Purple" },
  { light: "#80ffa6", dark: "#008428", label: "Green" },
  { light: "#ffe97a", dark: "#a88c00", label: "Yellow" },
];

const SUPPORTING_COLORS = ["#ffffff", "#696969", "#373737", "#151718"];

const FONTS = [
  { name: "Raleway", weight: "Bold" },
  { name: "Montserrat", weight: "Medium" },
  { name: "Playfair Display", weight: "Semi Bold" },
];

export function NxtBankCaseStudyContent() {
  return (
    <>
      {/* ── 1. Overview ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left — description */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionLabel text="Project Overview" />
              <SectionHeading>What&apos;s NxtBank?</SectionHeading>
              <p className="text-ink/60 leading-[1.9] text-sm mb-8">
                <strong className="text-ink font-semibold">NxtBank</strong> is an online banking portal that gives users easy access to multiple bank accounts and common operations — all from a single, unified dashboard. The design aimed to balance information density with visual clarity, using Gestalt principles to create a layout that feels intuitive even for first-time users.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Year", value: "2022" },
                  { label: "Role", value: "UX Designer" },
                  { label: "Platform", value: "Desktop & Mobile" },
                ].map((s) => (
                  <div key={s.label} className="bg-card-bg rounded-2xl px-4 py-5 border border-ink/[0.06]">
                    <p className="text-[0.65rem] font-mono tracking-[0.2em] uppercase text-ink/40 mb-1">{s.label}</p>
                    <p className="font-semibold text-ink text-sm leading-snug">{s.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — feature list */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <SectionLabel text="Key Highlights" />
              <ul className="space-y-4">
                {FEATURES.map((f, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className="flex gap-3 items-start"
                  >
                    <span
                      className="mt-1 shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: `${ACCENT}18` }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: ACCENT }} />
                    </span>
                    <p className="text-ink/70 text-sm leading-[1.8]">{f}</p>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. Design Guide ──────────────────────────────────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Design Guide" />
          <SectionHeading>Typography &amp; Colour</SectionHeading>
          <p className="text-ink/55 text-sm leading-[1.9] mb-12 max-w-2xl">
            Colour, typography and icons were chosen considering visual feel and accessibility. The palette reflects trust and friendliness — a design language that follows Gestalt principles and results in a user-friendly, intuitive interface.
          </p>

          {/* Typography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="text-xs font-mono tracking-[0.18em] uppercase text-ink/40 mb-5">1. Typography</p>
            <div className="bg-card-bg rounded-2xl border border-ink/[0.06] p-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {FONTS.map((font) => (
                <div key={font.name} className="text-center">
                  <p className="text-5xl font-bold text-ink mb-2" style={{ fontFamily: `'${font.name}', serif` }}>
                    Aa
                  </p>
                  <p className="font-semibold text-ink text-sm mb-0.5">{font.name}</p>
                  <p className="text-ink/40 text-xs mb-3">{font.weight}</p>
                  <p className="text-ink/50 text-[0.6rem] tracking-wide break-all" style={{ fontFamily: `'${font.name}', serif` }}>
                    abcdefghijklmnopqrstuvwxyz
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Colour */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-xs font-mono tracking-[0.18em] uppercase text-ink/40 mb-5">2. Colour</p>
            <div className="bg-card-bg rounded-2xl border border-ink/[0.06] p-8 space-y-7">
              {/* Brand */}
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <p className="text-sm font-semibold text-ink/60 w-28 shrink-0">Brand</p>
                <div className="flex gap-2 flex-wrap">
                  {BRAND_COLORS.map((c) => (
                    <div key={c.hex} className="text-center">
                      <div className="w-14 h-14 rounded-xl mb-1.5" style={{ background: c.hex, boxShadow: "0 0 0 1px rgba(0,0,0,0.08)" }} />
                      <p className="text-[0.6rem] text-ink/40 font-mono">{c.hex}</p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Secondary */}
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <p className="text-sm font-semibold text-ink/60 w-28 shrink-0">Secondary</p>
                <div className="flex gap-3 flex-wrap">
                  {SECONDARY_COLORS.map((c) => (
                    <div key={c.label} className="flex rounded-xl overflow-hidden" style={{ boxShadow: "0 0 0 1px rgba(0,0,0,0.08)" }}>
                      <div className="w-10 h-10" style={{ background: c.light }} />
                      <div className="w-10 h-10" style={{ background: c.dark }} />
                    </div>
                  ))}
                </div>
              </div>
              {/* Supporting */}
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <p className="text-sm font-semibold text-ink/60 w-28 shrink-0">Supporting</p>
                <div className="flex rounded-xl overflow-hidden" style={{ boxShadow: "0 0 0 1px rgba(0,0,0,0.08)" }}>
                  {SUPPORTING_COLORS.map((c) => (
                    <div key={c} className="w-10 h-10" style={{ background: c }} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 3. Final Screens — Desktop (tablet frame + prototype) ─────────── */}
      <section className="py-20 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Final Screens" />
          <SectionHeading>Desktop Dashboard</SectionHeading>
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative w-full"
              style={{ maxWidth: 860 }}
            >
              <div
                className="relative"
                style={{
                  borderRadius: 28,
                  background: "linear-gradient(160deg, #2e2e2e 0%, #111 55%, #1c1c1c 100%)",
                  boxShadow: "0 0 0 1.5px #3d3d3d, inset 0 0 0 1px #4a4a4a, 0 40px 80px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.3)",
                  padding: "18px 14px",
                }}
              >
                <div className="absolute left-1/2 -translate-x-1/2" style={{ top: 7, width: 6, height: 6, borderRadius: "50%", background: "#333", boxShadow: "inset 0 0 0 1px #555" }} />
                <div className="absolute" style={{ top: -4, right: 120, width: 40, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                <div className="absolute" style={{ top: -4, right: 60, width: 28, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                <div className="absolute" style={{ top: -4, right: 24, width: 28, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                <div className="relative overflow-hidden" style={{ borderRadius: 14, background: "#000", aspectRatio: "16 / 9.5" }}>
                  <iframe
                    src="https://embed.figma.com/proto/6B3F2Z8DJMe5AvleeDrBIn/Portfolio-Pages?node-id=142-18596&p=f&scaling=scale-down-width&content-scaling=fixed&page-id=134%3A10015&starting-point-node-id=142%3A18596&embed-host=share&hide-ui=1"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      border: "none",
                    }}
                    allowFullScreen
                    title="NxtBank Desktop Prototype"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 4. Mobile Optimised (phone frame + prototype) ─────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2"
            >
              <SectionLabel text="Responsive Design" />
              <SectionHeading>Mobile Optimised</SectionHeading>
              <p className="text-ink/60 leading-[1.9] text-sm mb-6">
                The dashboard adapts seamlessly from desktop to mobile, prioritising the most-used banking actions on smaller screens. Account cards, quick transfers, and recent transactions are all accessible without scrolling past the fold.
              </p>
              <ul className="space-y-3">
                {["Thumb-friendly tap targets", "Compact account card carousel", "Bottom navigation for key actions"].map((item) => (
                  <li key={item} className="flex gap-2 items-center text-sm text-ink/60">
                    <span className="w-1 h-1 rounded-full shrink-0" style={{ background: ACCENT_LIGHT }} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Phone mockup with prototype */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:w-1/2 flex justify-center"
            >
              <div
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
                {/* Screen */}
                <div className="relative overflow-hidden" style={{ width: "100%", height: "100%", borderRadius: 34, background: "#000" }}>
                  <iframe
                    src="https://embed.figma.com/proto/6B3F2Z8DJMe5AvleeDrBIn/Portfolio-Pages?node-id=141-1966&p=f&scaling=scale-down-width&content-scaling=fixed&page-id=134%3A10015&starting-point-node-id=141%3A1966&embed-host=share&hide-ui=1"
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
                    title="NxtBank Mobile Prototype"
                  />
                  {/* Dynamic island */}
                  <div className="absolute left-1/2 -translate-x-1/2 z-10 pointer-events-none" style={{ top: 10, width: 96, height: 24, borderRadius: 14, background: "#000" }} />
                  {/* Home indicator */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 pointer-events-none" style={{ width: 100, height: 4, borderRadius: 3, background: "rgba(255,255,255,0.3)" }} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 5. Closing Thank You ─────────────────────────────────────────── */}
      <section className="py-24 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-8">
              <div className="h-px w-12" style={{ background: `${ACCENT}4d` }} />
              <div className="w-2 h-2 rounded-full" style={{ background: `${ACCENT}99` }} />
              <div className="h-px w-12" style={{ background: `${ACCENT}4d` }} />
            </div>
            <p className="text-[0.7rem] font-mono tracking-[0.25em] uppercase mb-4" style={{ color: `${ACCENT}b3` }}>
              NxtBank Dashboard
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ink tracking-[-0.02em] mb-5">
              Thank you for exploring
            </h2>
            <p className="text-ink/50 text-sm leading-[1.9] mb-10 max-w-lg mx-auto">
              A responsive banking dashboard designed to make managing multiple accounts feel effortless. Reach out if you would like to collaborate or learn more about the decisions behind this project.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.behance.net/gallery/172152437/NxtBank-Online-Banking-Portal"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 px-5 py-2.5 bg-ink text-surf text-sm font-semibold rounded-full hover:bg-[#004384] transition-colors duration-300"
              >
                View on Behance
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href="mailto:safiyudheen@gmail.com"
                className="flex items-center gap-2 px-5 py-2.5 border border-ink/15 text-ink text-sm font-semibold rounded-full hover:border-ink/40 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                Ask about this project
              </a>
            </div>
            <div className="mt-12 h-px bg-ink/[0.06] w-full" />
          </motion.div>
        </div>
      </section>
    </>
  );
}
