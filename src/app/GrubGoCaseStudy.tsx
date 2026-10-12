import image_44132_1 from '@/imports/44132_1.png'
import image_80_c2VsZl9pc29sYXRpb24tMDg_1 from '@/imports/80_c2VsZl9pc29sYXRpb24tMDg_1.png'
import { type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, CheckCircle } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

// ── Image Imports ──────────────────────────────────────────────────────────────

import imgToolFigma from "@/imports/GrabGoCaseStudy/c08ca8976786667ab190bb7074a1a33056db5058.png";
import imgToolPhotoshop from "@/imports/GrabGoCaseStudy/8085f3f6ff115d29c2d158579b55691d85152eda.png";
import imgToolIllustrator from "@/imports/GrabGoCaseStudy/ffa6ed5694b4d6143fb36945fb3c355dcf0c5f6f.png";
import imgToolForms from "@/imports/ToolsUsed/98c004cb5d7cef5620e155c19eb5985aaf9e2ef9.png";
import imgToolMiro from "@/imports/ToolsUsed/b032f83b5f0e4d4044529d2d595fdd5a1e5257e6.png";
import imgPeopleWithPhone from "@/imports/GrabGoCaseStudy/f89e189ac93b4169f8a6c0926dc2ce7af0abec48.png";
import imgPersonaEldhoPic from "@/imports/GrabGoCaseStudy/eb4a32c46349e97fb8de3de7ea26e88e72def8e0.png";
import imgPersonaKumarPic from "@/imports/GrabGoCaseStudy/37e259d023d48caf67e98c6fbbabc8d8fe12e281.png";
import imgStoryboardBig from "@/imports/GrabGoCaseStudy/acdab6d7d11ee672a4c150ca82f20180d186afeb.png";
import imgStoryboardClose from "@/imports/GrabGoCaseStudy/bd450de9c0fe32fd10cbb74f71a472065bbc1e38.png";
import imgSwiggyIcon from "@/imports/Frame268/eb75636d3a4f4578a43ee531d08cb64839ffd899.png";
import imgPaperWireframes from "@/imports/image.png";
import imgWireframe from "@/imports/GrabGoCaseStudy/0d7f78102c30975f31ab22c0c550e739477fde1f.png";
import imgUsability1Before from "@/imports/GrabGoCaseStudy/98079918b8e855e81cddff02ad230c59fdacff85.png";
import imgUsability1After from "@/imports/GrabGoCaseStudy/7ec109de0c88fd1ab29593323c61bc03abf78a8e.png";
import imgUsability2Before from "@/imports/GrabGoCaseStudy/15f638550876cb4816a406caa40c73f054461a1b.png";
import imgUsability2After from "@/imports/GrabGoCaseStudy/f5d45ee89b75f5c7d217735022809868c79b3dfc.png";
import imgUsability3Before from "@/imports/GrabGoCaseStudy/4406bbef3d9543290da3450ce2dc4bd0f26981a6.png";
import imgUsability3After from "@/imports/GrabGoCaseStudy/8cf489d1e24ad9a792ae6bd31c63cfb9a0011fc1.png";

// Final screen imports (phone gallery)
import imgScreen1 from "@/imports/GrabGoCaseStudy/a0ccf0437e55191a82afeb96239ec14d1da9b684.png";
import imgScreen2 from "@/imports/GrabGoCaseStudy/6e6eca4bc14140e776c946b33834b9e0b702b889.png";
import imgScreen3 from "@/imports/GrabGoCaseStudy/cec1f7dfe713f527b584fccfafe8984dc76a29e7.png";
import imgScreen4 from "@/imports/GrabGoCaseStudy/5673ff4d01946ec5200e9484b6502d07c56249ce.png";
import imgScreen5 from "@/imports/GrabGoCaseStudy/47439c7f8a2a59c76ae971837e449d3327455826.png";
import imgScreen6 from "@/imports/GrabGoCaseStudy/c8d528c433b85ddbd180b47548054ebac9d8d255.png";
import imgScreen7 from "@/imports/GrabGoCaseStudy/db96c2c15f9a43de981311ffbb78526f0077e566.png";
import imgScreen8 from "@/imports/GrabGoCaseStudy/f5247a26489fd7abd5ce270a76904258742e398f.png";
import imgScreen9 from "@/imports/GrabGoCaseStudy/fe5af76568064f648c3062ab586c28e0853f0dbd.png";
import imgScreen10 from "@/imports/GrabGoCaseStudy/d3a559649517d0331844ca07a01ae24d2263383d.png";
import imgScreen11 from "@/imports/GrabGoCaseStudy/3eaa186b6dba5b5557efc67a228e2a8d7dd2616d.png";
import imgScreen12 from "@/imports/GrabGoCaseStudy/4223fcee979d041289a1217f789fbadd394b97d4.png";
import imgScreen13 from "@/imports/GrabGoCaseStudy/78fc5746bfa1e2a4f4dea29f2a7afc35251ae63d.png";
import imgScreen14 from "@/imports/GrabGoCaseStudy/fc328660697451234737c71847d51dcc5b315c9d.png";
import imgScreen15 from "@/imports/GrabGoCaseStudy/109695cded488c98411a6a0b3667c6a84abf7054.png";
import imgUsabNew1 from "@/imports/DesignUsabilityStudy/14ad319c05d6dc44633e25341f0f16b33b33b81e.png";
import imgUsabNew2 from "@/imports/DesignUsabilityStudy/28c0dc0eac3f9c437889969e4df8313d76a5bffa.png";
import imgUsabNew3 from "@/imports/DesignUsabilityStudy/240f0292dc1e7dc3d2be61ea7156843f5290a0c8.png";
import imgUsabNew4 from "@/imports/DesignUsabilityStudy/8b31506d43eaad7bc753c39fa018c80275e3b732.png";
import imgScreen16 from "@/imports/GrabGoCaseStudy/bd13122223220ccdea24f6705dd8df639198dea1.png";
import imgScreen17 from "@/imports/GrabGoCaseStudy/3097a5ab177c80b88c113794ba1a26f43d541d07.png";
import imgScreen18 from "@/imports/GrabGoCaseStudy/7652aab571066efd992a4bc605271860dcd61a68.png";
import imgScreen19 from "@/imports/GrabGoCaseStudy/02555daabf3b8672392406df06c8e17513a2cf56.png";
import imgScreen20 from "@/imports/GrabGoCaseStudy/12c609f2ca26f02333d2f754ab33e6b05409120f.png";
import imgScreen21 from "@/imports/GrabGoCaseStudy/aa69b954b764daf4eef557c5605a3a5e01e17fc0.png";
import imgScreen22 from "@/imports/GrabGoCaseStudy/645ea798cfee8b998f974a446aff13c0b637a90f.png";

// ── Helpers ────────────────────────────────────────────────────────────────────

function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <div className="w-8 h-[1.5px] bg-[#B9121B]" />
      <span className="text-[0.68rem] font-mono tracking-[0.22em] text-[#B9121B] uppercase">{text}</span>
    </div>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2
      className="font-display font-semibold text-ink tracking-[-0.025em] mb-6"
      style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}
    >
      {children}
    </h2>
  );
}

// ── Chart Helper Components ────────────────────────────────────────────────────

const SURVEY_COLORS = ["#D1485B", "#E15E0B", "#E0A114", "#45AC9B", "#405F93"] as const;

type BarItem = { label: string; value: number; pct: string; color: string };

function ResearchBarChart({ title, data, maxValue, compact = false }: { title: string; data: BarItem[]; maxValue: number; compact?: boolean }) {
  return (
    <div className={`bg-card-bg rounded-2xl border border-ink/[0.07] h-full ${compact ? "p-4" : "p-6"}`}>
      <p className={`font-display font-semibold text-ink leading-snug ${compact ? "text-xs mb-3" : "text-sm mb-5"}`}>{title}</p>
      <div className={compact ? "space-y-2" : "space-y-3.5"}>
        {data.map(({ label, value, pct, color }) => (
          <div key={label}>
            <div className={`flex justify-between items-baseline ${compact ? "mb-1" : "mb-1.5"}`}>
              <span className="text-ink/60 text-[11px] leading-tight truncate">{label}</span>
              <span className="text-ink/70 text-[11px] font-mono ml-2 shrink-0">{pct}</span>
            </div>
            <div className={`bg-ink/[0.06] rounded-full overflow-hidden ${compact ? "h-3" : "h-5"}`}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: color }}
                initial={{ width: 0 }}
                whileInView={{ width: `${(value / maxValue) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type LikertSegment = { label: string; pct: number; color: string };

function LikertScaleCard({
  title,
  segments,
  leftLabel = "Very Unlikely",
  rightLabel = "Very Likely",
}: {
  title: string;
  segments: LikertSegment[];
  leftLabel?: string;
  rightLabel?: string;
}) {
  return (
    <div className="bg-card-bg rounded-2xl border border-ink/[0.07] p-6">
      <p className="font-display font-semibold text-ink text-sm mb-5 leading-snug">{title}</p>
      <div className="flex h-9 rounded-lg overflow-hidden mb-2 gap-px">
        {segments.map(({ label, pct, color }) => (
          <div
            key={label}
            style={{ width: `${pct}%`, background: color }}
            title={`${label}: ${pct}%`}
            className="transition-all"
          />
        ))}
      </div>
      <div className="flex justify-between text-ink/35 text-[10px] font-mono mb-3 tracking-wide">
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2">
        {segments.map(({ label, pct, color }) => (
          <div key={label} className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-sm shrink-0" style={{ background: color }} />
            <span className="text-ink/50 text-[10px]">{label} · {pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

type PieData = { name: string; value: number; color: string };

function PieTooltip({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; payload: { color: string } }> }) {
  if (!active || !payload?.length) return null;
  const { name, value, payload: { color } } = payload[0];
  return (
    <div className="bg-[#1a1a1a] border border-white/10 rounded-xl px-3 py-2.5 shadow-2xl pointer-events-none">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
        <span className="text-white/90 text-xs font-medium leading-tight">{name}</span>
        <span className="text-white/50 text-xs font-mono ml-1">{value}%</span>
      </div>
    </div>
  );
}

function SurveyPieChart({ title, data, compact = false }: { title: string; data: PieData[]; compact?: boolean }) {
  const [ir, or] = compact ? [32, 52] : [38, 60];
  return (
    <div className={`bg-card-bg rounded-2xl border border-ink/[0.07] ${compact ? "p-4" : "p-6"}`}>
      <p className={`font-display font-semibold text-ink leading-snug ${compact ? "text-xs mb-2" : "text-sm mb-3"}`}>{title}</p>
      <div className={compact ? "h-32" : "h-36"}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={ir} outerRadius={or} dataKey="value" strokeWidth={0}>
              {data.map((entry, idx) => (
                <Cell key={idx} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<PieTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className={`${compact ? "space-y-1 mt-1.5" : "space-y-1.5 mt-2"}`}>
        {data.map(({ name, value, color }) => (
          <div key={name} className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: color }} />
            <span className="text-ink/55 text-[10px] flex-1 leading-tight truncate">{name}</span>
            <span className="text-ink/70 text-[10px] font-mono">{value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

export function GrubGoCaseStudyContent() {
  const SCREENS = [
    imgScreen1, imgScreen2, imgScreen3, imgScreen4, imgScreen5, imgScreen6,
    imgScreen7, imgScreen8, imgScreen9, imgScreen10, imgScreen11, imgScreen12,
    imgScreen13, imgScreen14, imgScreen15, imgScreen16, imgScreen17, imgScreen18,
    imgScreen19, imgScreen20, imgScreen21, imgScreen22,
  ];

  const PROCESS_STEPS = [
    { label: "Empathize", desc: "User interviews & surveys" },
    { label: "Define", desc: "Problem & hypothesis statements" },
    { label: "Ideate", desc: "Competitive audit, user flows, storyboard" },
    { label: "Design", desc: "Wireframes & hi-fi screens" },
    { label: "Prototype", desc: "Interactive prototype in Figma" },
    { label: "Test", desc: "Usability study & iteration" },
  ];

  const COMPETITORS = [
    {
      name: "Where's the Foodtruck",
      abbr: "WTF",
      region: "USA",
      type: "Food Truck App",
      icon: imgUsability2After,
      screenshot: imgUsability1Before,
      strengths: [
        "Locate & pre-order food from nearby trucks",
        "Book a truck for private events",
        "Multiple search modes — Nearby, By Cuisine, Browse",
        "Special deals and merchandise store",
      ],
      weaknesses: [
        "Slow app response times",
        "Very small list of available food trucks",
        "User flow and navigation not user-friendly",
        "Accessibility not considered",
      ],
    },
    {
      name: "Truckster",
      abbr: "TRK",
      region: "USA",
      type: "Food Truck App",
      icon: imgUsability3Before,
      screenshot: imgUsability1After,
      strengths: [
        "Locate & pre-order food from nearby trucks",
        "Multi-city selection support",
        "Search modes — Nearby, Explore, Featured",
        "Rewards & credits to retain customers",
        "Photo-sharing and review system",
      ],
      weaknesses: [
        "Limited number of food trucks listed",
        "Low engagement features",
        "Accessibility not properly considered",
      ],
    },
    {
      name: "Food Truck Pub",
      abbr: "FTP",
      region: "USA",
      type: "Food Truck App",
      icon: imgUsability3After,
      screenshot: imgUsability2Before,
      strengths: [
        "Locate & pre-order food from nearby trucks",
        "Push notification when food is ready for pickup",
      ],
      weaknesses: [
        "Too much text — not visually appealing",
        "Very limited list of food trucks",
      ],
    },
    {
      name: "Swiggy",
      abbr: "SWG",
      region: "India",
      type: "Food Delivery App",
      icon: imgSwiggyIcon,
      screenshot: imgWireframe,
      strengths: [
        "Huge restaurant catalogue",
        "Personalised recommendations",
        "Clean, easy-to-use UI",
        "Strong branding and visual design",
      ],
      weaknesses: [
        "Does not list food trucks",
      ],
    },
  ];

  const AUDIT_GAPS = [
    "Health-conscious options are absent across all platforms",
    "Food truck apps consistently lack user-friendly UI",
    "Accessibility features are minimal or missing",
    "Payment flows are often confusing or incomplete",
  ];

  const AUDIT_OPPS = [
    "No direct competitors currently operating in India's food truck space",
    "Offer healthy ingredient customisation and dietary alternatives",
    "Build-in voice assistive tech and full accessibility from day one",
    "Streamline the full flow — order, checkout, and live order tracking",
  ];

  const USABILITY_FINDINGS = [
    {
      title: "Scheduling order time format",
      finding: "User found scheduling the order difficult. Earlier, the scheduling option showed time duration to pickup, which created confusion. It was updated to show the actual time of day for pickup.",
      screens: [imgScreen16, imgScreen17, imgScreen18],
    },
    {
      title: "Order status visual progress bar",
      finding: "Order status was given just in text, but users preferred a graphical view. A progress bar was added in the later iteration. Users also wanted to know the departure time to reach for pickup on time — a feature was added to the tracking bar for this.",
      screens: [imgScreen19, imgScreen20, imgScreen21],
    },
    {
      title: "Language accessibility across all pages",
      finding: "Usability study showed that not all users are comfortable with English. The language change button was only available on the home page in the initial design — it was added to all pages in the updated version.",
      screens: [imgScreen22, imgUsabNew1, imgUsabNew2],
    },
    {
      title: "Larger quantity controls for the cart",
      finding: "Users were taking more time and often misclicking while adjusting cart quantities due to the small + and − tap targets. The size of the controls and response area was increased to elevate the experience.",
      screens: [imgUsabNew3, imgUsabNew4],
    },
  ];

  const GRUBGO_COLORS = [
    { name: "Primary", hex: "#B9121B", label: "Primary colour" },
    { name: "Secondary", hex: "#373737", label: "Secondary colour" },
    { name: "Tertiary", hex: "#696969", label: "Tertiary colour" },
    { name: "Primary BG", hex: "#F3E0D1", label: "Primary background" },
    { name: "Secondary BG", hex: "#FFF7F1", label: "Secondary background" },
  ];

  const ACCESSIBILITY = [
    "Added alt text to all images to support screen readers for visually impaired users.",
    "Used icons alongside text to make navigation easier regardless of reading ability.",
    "Used detailed imagery to help all users better understand the interface.",
    "Applied 60-30-10 colour scheme with contrast ratios meeting WCAG guidelines.",
    "Added a language-change button on every page of the app for non-English speakers.",
  ];

  return (
    <div>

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
                  A smarter way to discover, order, and enjoy food trucks.
                </SectionHeading>
                <p className="text-ink/65 leading-[1.85] text-base mb-4">
                  <span className="text-[#B9121B] font-semibold">GrubGo</span> is an innovative{" "}
                  <span className="text-[#B9121B] font-semibold">mobile app</span> designed to
                  revolutionize the way people enjoy food on the go. With GrubGo, users can easily{" "}
                  <span className="text-[#B9121B] font-semibold">find food trucks</span> nearby,{" "}
                  <span className="text-[#B9121B] font-semibold">browse their menus</span>, and{" "}
                  <span className="text-[#B9121B] font-semibold">place orders ahead of time</span>.
                  The app lets users pay securely, skip the line, and pick up their food on time.
                </p>
                <p className="text-ink/55 leading-[1.85] text-base">
                  Whether you're a foodie looking for exciting culinary experiences or just need a
                  quick and convenient bite on the go, GrubGo has you covered.
                </p>
              </div>

              {/* Stat cards */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { stat: "06", unit: "Weeks", label: "Project Duration" },
                  { stat: "20+", unit: "Screens", label: "Designed" },
                  { stat: "22", unit: "Users", label: "Survey Respondents" },
                  { stat: "3", unit: "Rounds", label: "Usability Testing" },
                ].map(({ stat, unit, label }) => (
                  <div key={label} className="bg-card-bg rounded-2xl border border-ink/[0.07] p-5">
                    <p className="font-display text-3xl font-semibold text-[#B9121B] leading-none mb-0.5">
                      {stat}
                    </p>
                    <p className="text-[0.7rem] font-mono text-ink/35 tracking-[0.14em] uppercase">
                      {unit}
                    </p>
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
                { src: imgToolPhotoshop, name: "Photoshop" },
                { src: imgToolIllustrator, name: "Illustrator" },
                { src: imgToolForms, name: "Forms" },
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
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#B9121B]/80 to-transparent" />
                  <p className="text-xs font-mono text-[#B9121B] tracking-[0.2em] uppercase mb-2">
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
              className="bg-card-bg rounded-3xl border border-[#B9121B]/20 p-8"
            >
              <div className="w-8 h-8 rounded-full bg-[#B9121B]/10 flex items-center justify-center mb-5">
                <div className="w-3 h-3 rounded-full bg-[#B9121B]" />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink mb-4 tracking-tight">Problem</h3>
              <p className="text-ink/60 leading-[1.8] text-sm">
                People are finding it <strong className="text-ink/80">difficult to locate good food trucks</strong> and order
                their favourite meals. Food preparation time and long queues are making the process
                time-consuming and frustrating.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="bg-[#B9121B]/[0.04] rounded-3xl border border-[#B9121B]/15 p-8"
            >
              <div className="w-8 h-8 rounded-full bg-[#B9121B]/12 flex items-center justify-center mb-5">
                <div className="w-3 h-0.5 bg-[#B9121B]" />
                <div className="w-0.5 h-3 bg-[#B9121B] absolute" />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink mb-4 tracking-tight">Solution</h3>
              <p className="text-ink/60 leading-[1.8] text-sm">
                Provide food truck customers with an improved experience where they can{" "}
                <strong className="text-ink/80">locate trucks in real-time, pre-order, and pay in advance</strong> — so they can
                save time, skip the queue, and enjoy their meal without stress.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── 4. User Research ────────────────────────────────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

          {/* ── Header ───────────────────────────────────────────────── */}
          <SectionLabel text="Empathize — User Research" />
          <SectionHeading>Data-driven design decisions</SectionHeading>
          <p className="text-ink/60 leading-[1.85] text-sm mb-10 max-w-2xl">
            A mixed-methods research approach was used to uncover user behaviours, motivations, and
            pain points with existing food truck discovery and ordering experiences.
          </p>

          {/* ── Method Cards ─────────────────────────────────────────── */}
          <div className="grid sm:grid-cols-2 gap-5 mb-8">
            {[
              {
                icon: "QL",
                accent: "#B9121B",
                method: "Qualitative",
                name: "Focus Group",
                desc: (
                  <>Conducted in-depth discussions with <strong className="text-ink/80">6 participants</strong> to explore attitudes, discovery habits, and pain points with food trucks.</>
                ),
              },
              {
                icon: "QN",
                accent: "#405F93",
                method: "Quantitative",
                name: "Online Survey",
                desc: (
                  <><strong className="text-ink/80">22 respondents</strong> aged 15–50 across student, professional, and general demographics — multi-select questions on behaviours, needs, and preferences.</>
                ),
              },
            ].map(({ icon, accent, method, name, desc }) => (
              <div key={method} className="bg-card-bg rounded-2xl border border-ink/[0.07] p-6 flex gap-5">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-display font-bold text-sm"
                  style={{ background: `${accent}18`, color: accent }}
                >
                  {icon}
                </div>
                <div>
                  <p className="font-mono text-[0.62rem] tracking-[0.16em] mb-1" style={{ color: accent }}>{method}</p>
                  <p className="font-display font-semibold text-ink text-base mb-2">{name}</p>
                  <p className="text-ink/55 text-sm leading-[1.7]">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ── Row 1: All 5 Pie Charts ───────────────────────────────── */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-5">
            <SurveyPieChart compact title="You are?" data={[
              { name: "Working Professional", value: 41, color: SURVEY_COLORS[1] },
              { name: "Student", value: 36, color: SURVEY_COLORS[0] },
              { name: "Unemployed", value: 14, color: SURVEY_COLORS[2] },
              { name: "Others", value: 9, color: SURVEY_COLORS[3] },
            ]} />
            <SurveyPieChart compact title="Frequency of visit" data={[
              { name: "Once/twice a month", value: 36, color: SURVEY_COLORS[0] },
              { name: "Once/twice a week", value: 32, color: SURVEY_COLORS[1] },
              { name: "Once in few months", value: 18, color: SURVEY_COLORS[2] },
              { name: "Very Rarely", value: 9, color: SURVEY_COLORS[3] },
              { name: "Daily", value: 5, color: SURVEY_COLORS[4] },
            ]} />
            <SurveyPieChart compact title="Time in queue" data={[
              { name: "5–10 min", value: 32, color: SURVEY_COLORS[1] },
              { name: "10–20 min", value: 32, color: SURVEY_COLORS[2] },
              { name: "Less than 5 min", value: 18, color: SURVEY_COLORS[0] },
              { name: "More than 20 min", value: 18, color: SURVEY_COLORS[3] },
            ]} />
            <SurveyPieChart compact title="Max advance order time" data={[
              { name: "10–20 min", value: 36, color: SURVEY_COLORS[1] },
              { name: "More than 20 min", value: 23, color: SURVEY_COLORS[2] },
              { name: "Prefer at truck", value: 18, color: SURVEY_COLORS[4] },
              { name: "5–10 min", value: 18, color: SURVEY_COLORS[0] },
              { name: "More than 24 hrs", value: 5, color: SURVEY_COLORS[3] },
            ]} />
            <SurveyPieChart compact title="Preferred payment" data={[
              { name: "Credit/debit card", value: 41, color: SURVEY_COLORS[1] },
              { name: "Mobile payment", value: 32, color: SURVEY_COLORS[4] },
              { name: "Cash", value: 27, color: SURVEY_COLORS[0] },
            ]} />
          </div>

          {/* ── Row 2: All 4 Bar Charts ───────────────────────────────── */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-5">
            <ResearchBarChart compact title="How do you find food trucks?" data={[
              { label: "Randomly walking by", value: 12, pct: "54.5%", color: SURVEY_COLORS[0] },
              { label: "Social media", value: 11, pct: "50%", color: SURVEY_COLORS[1] },
              { label: "Word of mouth", value: 9, pct: "40.9%", color: SURVEY_COLORS[2] },
              { label: "Festivals / events", value: 6, pct: "27.3%", color: SURVEY_COLORS[3] },
              { label: "Locator apps", value: 1, pct: "4.5%", color: SURVEY_COLORS[4] },
            ]} maxValue={22} />
            <ResearchBarChart compact title="Motivation to visit" data={[
              { label: "Lower cost", value: 15, pct: "68%", color: SURVEY_COLORS[0] },
              { label: "Social experience", value: 8, pct: "36.4%", color: SURVEY_COLORS[1] },
              { label: "Convenience", value: 7, pct: "31.8%", color: SURVEY_COLORS[2] },
              { label: "Support small biz", value: 7, pct: "31.8%", color: SURVEY_COLORS[3] },
              { label: "Unique cuisine", value: 5, pct: "22.7%", color: SURVEY_COLORS[4] },
            ]} maxValue={22} />
            <ResearchBarChart compact title="Factors for pre-order" data={[
              { label: "Saving time", value: 14, pct: "63.6%", color: SURVEY_COLORS[0] },
              { label: "Convenience", value: 12, pct: "54.5%", color: SURVEY_COLORS[1] },
              { label: "Saving money", value: 8, pct: "36.4%", color: SURVEY_COLORS[2] },
              { label: "Food availability", value: 8, pct: "36.4%", color: SURVEY_COLORS[3] },
              { label: "Others", value: 1, pct: "4.5%", color: SURVEY_COLORS[4] },
            ]} maxValue={22} />
            <ResearchBarChart compact title="Info needed before visiting" data={[
              { label: "Menu & prices", value: 16, pct: "72.7%", color: SURVEY_COLORS[0] },
              { label: "Location", value: 11, pct: "50%", color: SURVEY_COLORS[1] },
              { label: "Reviews & ratings", value: 11, pct: "50%", color: SURVEY_COLORS[2] },
              { label: "Hours of operation", value: 7, pct: "31.8%", color: SURVEY_COLORS[3] },
              { label: "Promotions", value: 6, pct: "27.3%", color: SURVEY_COLORS[4] },
            ]} maxValue={22} />
            <ResearchBarChart compact title="App features wanted" data={[
              { label: "Customer reviews", value: 13, pct: "59.1%", color: SURVEY_COLORS[0] },
              { label: "Promotions", value: 12, pct: "54.5%", color: SURVEY_COLORS[1] },
              { label: "Real-time locator", value: 11, pct: "50%", color: SURVEY_COLORS[2] },
              { label: "Pre-order & pay", value: 10, pct: "45.5%", color: SURVEY_COLORS[3] },
              { label: "Photo sharing", value: 4, pct: "18.2%", color: SURVEY_COLORS[4] },
            ]} maxValue={22} />
          </div>

          {/* ── Row 3: Likert Scales ─────────────────────────────────── */}
          <div className="grid lg:grid-cols-2 gap-3 mb-5">
            {/* ── Likert Scales as compact table ───────────────────────── */}
            <div className="lg:col-span-2">
              <p className="font-display font-semibold text-ink text-sm mb-4">Attitude & Importance Ratings</p>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    title: "Likely to pre-order & pay in advance",
                    left: "Very Unlikely", right: "Very Likely",
                    segments: [
                      { label: "Very Unlikely", pct: 5, color: SURVEY_COLORS[0] },
                      { label: "Unlikely", pct: 9, color: SURVEY_COLORS[1] },
                      { label: "Neutral", pct: 18, color: SURVEY_COLORS[2] },
                      { label: "Likely", pct: 23, color: SURVEY_COLORS[3] },
                      { label: "Very Likely", pct: 45, color: SURVEY_COLORS[4] },
                    ],
                  },
                  {
                    title: "Likely to pre-order for pickup on arrival",
                    left: "Very Unlikely", right: "Very Likely",
                    segments: [
                      { label: "Very Unlikely", pct: 9, color: SURVEY_COLORS[0] },
                      { label: "Unlikely", pct: 5, color: SURVEY_COLORS[1] },
                      { label: "Neutral", pct: 5, color: SURVEY_COLORS[2] },
                      { label: "Likely", pct: 36, color: SURVEY_COLORS[3] },
                      { label: "Very Likely", pct: 45, color: SURVEY_COLORS[4] },
                    ],
                  },
                  {
                    title: "Importance of healthy food options",
                    left: "Not Important", right: "Very Important",
                    segments: [
                      { label: "Not Important", pct: 5, color: SURVEY_COLORS[0] },
                      { label: "Low", pct: 1, color: SURVEY_COLORS[1] },
                      { label: "Neutral", pct: 14, color: SURVEY_COLORS[2] },
                      { label: "Important", pct: 30, color: SURVEY_COLORS[3] },
                      { label: "Very Important", pct: 50, color: SURVEY_COLORS[4] },
                    ],
                  },
                  {
                    title: "Importance of real-time food truck location",
                    left: "Not Important", right: "Very Important",
                    segments: [
                      { label: "Not Important", pct: 1, color: SURVEY_COLORS[0] },
                      { label: "Low", pct: 9, color: SURVEY_COLORS[1] },
                      { label: "Neutral", pct: 15, color: SURVEY_COLORS[2] },
                      { label: "Important", pct: 25, color: SURVEY_COLORS[3] },
                      { label: "Very Important", pct: 50, color: SURVEY_COLORS[4] },
                    ],
                  },
                  {
                    title: "Importance of time-saving when ordering",
                    left: "Not Important", right: "Very Important",
                    segments: [
                      { label: "Not Important", pct: 19, color: SURVEY_COLORS[0] },
                      { label: "Low", pct: 1, color: SURVEY_COLORS[1] },
                      { label: "Neutral", pct: 5, color: SURVEY_COLORS[2] },
                      { label: "Important", pct: 25, color: SURVEY_COLORS[3] },
                      { label: "Very Important", pct: 50, color: SURVEY_COLORS[4] },
                    ],
                  },
                  {
                    title: "Importance of nutritional information",
                    left: "Not Important", right: "Very Important",
                    segments: [
                      { label: "Not Important", pct: 14, color: SURVEY_COLORS[0] },
                      { label: "Low", pct: 1, color: SURVEY_COLORS[1] },
                      { label: "Neutral", pct: 29, color: SURVEY_COLORS[2] },
                      { label: "Important", pct: 30, color: SURVEY_COLORS[3] },
                      { label: "Very Important", pct: 26, color: SURVEY_COLORS[4] },
                    ],
                  },
                ].map(({ title, left, right, segments }) => (
                  <div key={title} className="bg-card-bg rounded-2xl border border-ink/[0.07] p-4">
                    <p className="font-display font-semibold text-ink text-xs leading-snug mb-4">{title}</p>
                    <div className="flex h-6 rounded-lg overflow-hidden gap-px mb-2">
                      {segments.map(({ label, pct, color }) => (
                        <div key={label} style={{ width: `${pct}%`, background: color }} title={`${label}: ${pct}%`} />
                      ))}
                    </div>
                    <div className="flex justify-between text-ink/30 text-[9px] font-mono mb-3">
                      <span>{left}</span>
                      <span>{right}</span>
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {segments.map(({ label, pct, color }) => (
                        <div key={label} className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-sm shrink-0" style={{ background: color }} />
                          <span className="text-ink/45 text-[9px]">{label} {pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Key Insights ─────────────────────────────────────────── */}
          <div>
            <h3 className="font-display text-sm font-semibold text-ink tracking-tight mb-4">Key Insights</h3>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                {
                  title: "Explore",
                  insight: "54.5% find trucks by walking by. A real-time location feature would dramatically improve discovery.",
                },
                {
                  title: "Healthy picks",
                  insight: "56% find nutritional info important. Clear labelling helps users make informed choices faster.",
                },
                {
                  title: "Pre-order",
                  insight: "68% cite time-saving as the top pre-order motivation. Users want food ready on arrival.",
                },
              ].map(({ title, insight }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-card-bg rounded-2xl border border-ink/[0.07] p-5"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#B9121B] mb-3" />
                  <h4 className="font-display font-semibold text-ink text-sm mb-2">{title}</h4>
                  <p className="text-ink/55 text-xs leading-[1.7]">{insight}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. Empathize & Define — User Personas ───────────────────────── */}
      <section className="py-20 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Empathize & Define" />
          <SectionHeading>Understanding the users</SectionHeading>
          <p className="text-ink/55 text-sm leading-[1.85] mb-12 max-w-2xl">
            With user research interviews, empathy maps were created to understand users and their needs.
            The primary user group identified was <strong className="text-ink/75">working adults</strong> and{" "}
            <strong className="text-ink/75">students</strong> who don't have time to cook. Research also
            revealed <strong className="text-ink/75">food explorers</strong> and{" "}
            <strong className="text-ink/75">tourists</strong> as key secondary groups.
          </p>

          {/* Persona 1: Eldho Jose */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card-bg rounded-3xl border border-ink/[0.07] overflow-hidden mb-6"
          >
            <div className="grid md:grid-cols-[280px_1fr] min-h-[360px]">
              <div className="bg-[#B9121B]/[0.06] p-8 flex flex-col items-center justify-center gap-5 border-r border-ink/[0.06]">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#B9121B]/30">
                  <img src={image_80_c2VsZl9pc29sYXRpb24tMDg_1} alt="Eldho Jose" className="w-full h-full object-cover" />
                </div>
                <div className="text-center">
                  <p className="font-display font-semibold text-ink text-lg">Eldho Jose</p>
                  <p className="text-ink/45 text-xs mt-1">3rd Year Student · Bangalore</p>
                  <p className="text-[#B9121B] text-xs italic mt-3 font-medium">"Work hard, play hard"</p>
                </div>
                <div className="w-full text-xs text-ink/55 space-y-1.5 pt-2 border-t border-ink/[0.07]">
                  {[["Age", "22"], ["Education", "B.Com, Christ College"], ["Hometown", "Kerala"], ["Occupation", "Student + Musician"]].map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="text-ink/35 font-mono">{k}</span>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-8 grid sm:grid-cols-[1fr_1fr] gap-6">
                <div className="sm:col-span-2 pb-4 border-b border-ink/[0.06]">
                  <p className="text-[0.65rem] font-mono text-[#B9121B] tracking-[0.2em] uppercase mb-2">Bio</p>
                  <p className="text-ink/65 text-sm leading-[1.85]">
                    Eldho is a 22-year-old commerce student at Christ College, Bangalore, balancing a demanding
                    academic schedule with his passion for music. Originally from Kerala, he navigates a new city
                    with limited local language knowledge and a mild visual impairment. Between lectures and
                    rehearsals, he has little time to spare — making affordable, healthy food nearby essential
                    to his daily routine.
                  </p>
                </div>
                <div>
                  <p className="text-[0.65rem] font-mono text-[#B9121B] tracking-[0.2em] uppercase mb-3">Goals</p>
                  <ul className="space-y-2 text-ink/65 text-sm">
                    <li className="flex gap-2"><span className="text-[#B9121B] mt-0.5">•</span>Finish degree with a strong score and join a reputed firm</li>
                    <li className="flex gap-2"><span className="text-[#B9121B] mt-0.5">•</span>Perform well in the "Music Now" reality show</li>
                    <li className="flex gap-2"><span className="text-[#B9121B] mt-0.5">•</span>Maintain a consistent diet and stay healthy</li>
                  </ul>
                </div>
                <div>
                  <p className="text-[0.65rem] font-mono text-[#B9121B] tracking-[0.2em] uppercase mb-3">Frustrations</p>
                  <ul className="space-y-2 text-ink/65 text-sm">
                    <li className="flex gap-2"><span className="text-[#B9121B] mt-0.5">•</span>"Hard to find healthy food options with my busy schedule"</li>
                    <li className="flex gap-2"><span className="text-[#B9121B] mt-0.5">•</span>"I struggle to communicate with locals as I don't know Kannada"</li>
                    <li className="flex gap-2"><span className="text-[#B9121B] mt-0.5">•</span>Products rarely accommodate his visual impairment</li>
                  </ul>
                </div>
                <div className="sm:col-span-2 bg-card-subtle rounded-2xl p-5">
                  <p className="text-[0.65rem] font-mono text-[#B9121B] tracking-[0.2em] uppercase mb-2">Problem Statement</p>
                  <p className="text-ink/65 text-sm leading-[1.75]">
                    Eldho Jose is a busy student who needs an easy-to-use app to locate food trucks nearby,
                    place orders in advance, and view menus in detail — because he is often running between
                    schedules, has visual impairment, and needs healthy food that fits his diet.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Persona 2: Kumar Reddy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-card-bg rounded-3xl border border-ink/[0.07] overflow-hidden"
          >
            <div className="grid md:grid-cols-[280px_1fr] min-h-[360px]">
              <div className="bg-[#B9121B]/[0.06] p-8 flex flex-col items-center justify-center gap-5 border-r border-ink/[0.06]">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#B9121B]/30">
                  <img src={image_44132_1} alt="Kumar Reddy" className="w-full h-full object-cover" />
                </div>
                <div className="text-center">
                  <p className="font-display font-semibold text-ink text-lg">Kumar Reddy</p>
                  <p className="text-ink/45 text-xs mt-1">Shopkeeper · Bengaluru, Karnataka</p>
                  <p className="text-[#B9121B] text-xs italic mt-3 font-medium">"Enjoy what life has to offer"</p>
                </div>
                <div className="w-full text-xs text-ink/55 space-y-1.5 pt-2 border-t border-ink/[0.07]">
                  {[["Age", "52"], ["Education", "7th Grade"], ["Hometown", "Bengaluru, KA"], ["Family", "Wife, Son, Daughter-in-law"]].map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="text-ink/35 font-mono">{k}</span>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-8 grid sm:grid-cols-[1fr_1fr] gap-6">
                <div className="sm:col-span-2 pb-4 border-b border-ink/[0.06]">
                  <p className="text-[0.65rem] font-mono text-[#B9121B] tracking-[0.2em] uppercase mb-2">Bio</p>
                  <p className="text-ink/65 text-sm leading-[1.85]">
                    Kumar is a 52-year-old shopkeeper from Bengaluru who runs a small store while actively
                    participating in community service. A lifelong food enthusiast, he loves exploring new
                    cuisines and flavours but finds most food apps intimidating due to his limited English
                    literacy. A leg condition makes standing in queues painful, so he often skips food trucks
                    altogether — despite genuinely wanting to try them.
                  </p>
                </div>
                <div>
                  <p className="text-[0.65rem] font-mono text-[#B9121B] tracking-[0.2em] uppercase mb-3">Goals</p>
                  <ul className="space-y-2 text-ink/65 text-sm">
                    <li className="flex gap-2"><span className="text-[#B9121B] mt-0.5">•</span>Try different food, flavors, and cultures</li>
                    <li className="flex gap-2"><span className="text-[#B9121B] mt-0.5">•</span>Grow his small store into a larger business</li>
                    <li className="flex gap-2"><span className="text-[#B9121B] mt-0.5">•</span>Continue volunteering and community service</li>
                  </ul>
                </div>
                <div>
                  <p className="text-[0.65rem] font-mono text-[#B9121B] tracking-[0.2em] uppercase mb-3">Frustrations</p>
                  <ul className="space-y-2 text-ink/65 text-sm">
                    <li className="flex gap-2"><span className="text-[#B9121B] mt-0.5">•</span>"Often hard to find the locations of food trucks"</li>
                    <li className="flex gap-2"><span className="text-[#B9121B] mt-0.5">•</span>"Many apps are confusing — I'm not comfortable with English"</li>
                    <li className="flex gap-2"><span className="text-[#B9121B] mt-0.5">•</span>"With my leg problem, I can't stand in a queue for long"</li>
                  </ul>
                </div>
                <div className="sm:col-span-2 bg-card-subtle rounded-2xl p-5">
                  <p className="text-[0.65rem] font-mono text-[#B9121B] tracking-[0.2em] uppercase mb-2">Problem Statement</p>
                  <p className="text-ink/65 text-sm leading-[1.75]">
                    Kumar Reddy is a food-loving shopkeeper who needs a simple, intuitive app to locate food trucks
                    and explore their menus — because he is not comfortable with English, has difficulty standing in
                    queues, and wants to discover new culinary experiences without confusion.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 6. Storyboard ───────────────────────────────────────────────── */}
      <section className="py-20 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Ideate — Storyboard" />
          <SectionHeading>Mapping the user journey</SectionHeading>
          <p className="text-ink/55 text-sm leading-[1.85] mb-10 max-w-2xl">
            A storyboard was created to visualise how a typical user would interact with GrubGo from
            discovery through to food collection — capturing the emotional journey at each stage.
          </p>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              {
                src: imgStoryboardBig,
                alt: "Storyboard — big picture view",
                label: "Big Picture",
                desc: "Overview of the complete user scenario from need identification to meal pickup.",
                id: "dlg-storyboard-big",
                delay: 0,
              },
              {
                src: imgStoryboardClose,
                alt: "Storyboard — close-up view",
                label: "Close-up",
                desc: "Detailed view of key interaction moments within the app flow.",
                id: "dlg-storyboard-close",
                delay: 0.1,
              },
            ].map(({ src, alt, label, desc, id, delay }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay }}
                className="bg-card-bg rounded-3xl border border-ink/[0.07] overflow-hidden"
              >
                <button
                  className="block w-full relative group bg-card-subtle cursor-zoom-in text-left"
                  onClick={() => (document.getElementById(id) as HTMLDialogElement)?.showModal()}
                >
                  <img src={src} alt={alt} className="w-full object-contain" />
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/15 transition-colors duration-200 flex items-end justify-end p-3">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1.5 bg-[#111]/75 text-white/90 rounded-lg px-2.5 py-1.5 text-[11px] font-mono tracking-wide backdrop-blur-sm">
                      View full image <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
                <dialog
                  id={id}
                  className="bg-transparent border-0 p-0 outline-none max-w-[95vw] max-h-[95vh] [&::backdrop]:bg-black/85"
                  onClick={(e) => {
                    if (e.target === e.currentTarget)
                      (e.currentTarget as HTMLDialogElement).close();
                  }}
                >
                  <div className="relative">
                    <img src={src} alt={alt} className="block max-w-[92vw] max-h-[88vh] object-contain rounded-2xl shadow-2xl" />
                    <button
                      aria-label="Close"
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 transition-colors flex items-center justify-center text-white text-xl leading-none backdrop-blur-sm"
                      onClick={(e) => (e.currentTarget.closest("dialog") as HTMLDialogElement)?.close()}
                    >×</button>
                    <p className="absolute bottom-3 left-0 right-0 text-center text-white/40 text-[11px] font-mono tracking-wide">
                      {label} — click outside or press Esc to close
                    </p>
                  </div>
                </dialog>
                <div className="p-5">
                  <p className="text-xs font-mono text-ink/35 tracking-[0.14em] uppercase mb-1">{label}</p>
                  <p className="text-sm text-ink/65">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-14"
          >
            {/* Header */}
            <div className="mb-8">
              <p className="font-display font-semibold text-[#B9121B] text-2xl mb-1.5">Value Proposition</p>
              <p className="text-ink/50 text-sm">The product is an app for food trucks in Bengaluru, India</p>
            </div>

            {/* Body: 2/3 features + 1/3 UX */}
            <div className="grid lg:grid-cols-3 gap-4">

              {/* App Features — 2 cols wide */}
              <div className="lg:col-span-2 bg-card-subtle rounded-2xl p-6">
                <p className="text-[0.58rem] font-mono tracking-[0.2em] uppercase text-ink/35 mb-4 font-semibold">App Features</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { n: "01", emoji: "📍", label: "Locate food trucks nearby" },
                    { n: "02", emoji: "🍽", label: "View menu with ingredients & calorie info" },
                    { n: "03", emoji: "⭐", label: "Review & comment on food trucks" },
                    { n: "04", emoji: "🕐", label: "Advance ordering options" },
                    { n: "05", emoji: "📦", label: "Track status of placed orders" },
                    { n: "06", emoji: "💳", label: "Online bill payment" },
                  ].map(({ n, emoji, label }, i) => (
                    <motion.div
                      key={n}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: i * 0.06 }}
                      className="flex items-start gap-3 bg-card-bg rounded-xl p-4"
                    >
                      <span className="text-lg shrink-0 mt-0.5">{emoji}</span>
                      <div>
                        <p className="text-[0.58rem] font-mono text-ink/25 mb-0.5 tracking-widest">{n}</p>
                        <p className="text-sm text-ink/70 leading-snug">{label}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Designed for Users — 1 col */}
              <div className="bg-[#B9121B]/[0.05] border border-[#B9121B]/[0.10] rounded-2xl p-6 flex flex-col">
                <p className="text-[0.58rem] font-mono tracking-[0.2em] uppercase text-[#B9121B] mb-4 font-semibold">Designed for Users</p>
                <div className="flex flex-col gap-3 flex-1">
                  {[
                    { emoji: "🖥", label: "Intuitive UI", desc: "Images alongside text for effortless navigation at any skill level" },
                    { emoji: "♿", label: "Accessible by design", desc: "Full alt-text coverage and screen reader compatibility built in from day one" },
                  ].map(({ emoji, label, desc }) => (
                    <div key={label} className="bg-card-bg/60 rounded-xl p-4 flex-1">
                      <span className="text-xl block mb-2.5">{emoji}</span>
                      <p className="font-semibold text-ink text-sm mb-1">{label}</p>
                      <p className="text-ink/50 text-xs leading-[1.7]">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 7. Competitive Audit ────────────────────────────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Ideate — Competitive Audit" />
          <SectionHeading>What the market already offers</SectionHeading>
          <p className="text-ink/55 text-sm leading-[1.85] mb-10 max-w-2xl">
            A competitive audit was conducted to compare user experience across indirect competitors.
            The first three operate in the USA with similar functions and audience; Swiggy operates
            in the same target location but with different goals. No direct competitors currently
            exist in India's food truck space.
          </p>

          {/* Per-competitor cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {COMPETITORS.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-card-bg rounded-2xl border border-ink/[0.07] overflow-hidden flex flex-col"
              >
                {/* Header */}
                <div className="flex items-center gap-3 p-4 border-b border-ink/[0.06]">
                  <img src={c.icon} alt={c.name} className="w-11 h-11 rounded-xl object-cover shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-ink text-sm leading-snug truncate">{c.name}</p>
                    <p className="text-[0.6rem] font-mono text-ink/35 tracking-[0.14em] uppercase mt-0.5">{c.region} · {c.type}</p>
                  </div>
                </div>

                {/* App screenshot */}
                <div className="h-40 bg-card-subtle overflow-hidden">
                  <img src={c.screenshot} alt={`${c.name} app screenshot`} className="w-full h-full object-cover object-top" />
                </div>

                {/* Strengths */}
                <div className="p-4 border-b border-ink/[0.05] bg-[#45AC9B]/[0.04]">
                  <p className="text-[0.58rem] font-mono tracking-[0.2em] uppercase text-[#45AC9B] mb-2.5 font-semibold">Strengths</p>
                  <ul className="space-y-1.5">
                    {c.strengths.map((s) => (
                      <li key={s} className="flex gap-1.5 text-xs text-ink/65 leading-snug">
                        <span className="text-[#45AC9B] shrink-0 font-bold mt-px">+</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weaknesses */}
                <div className="p-4 flex-1 bg-[#D1485B]/[0.03]">
                  <p className="text-[0.58rem] font-mono tracking-[0.2em] uppercase text-[#D1485B] mb-2.5 font-semibold">Weaknesses</p>
                  <ul className="space-y-1.5">
                    {c.weaknesses.map((w) => (
                      <li key={w} className="flex gap-1.5 text-xs text-ink/65 leading-snug">
                        <span className="text-[#D1485B] shrink-0 font-bold mt-px">−</span>
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Gaps & Opportunities */}
          <div className="grid md:grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card-bg rounded-2xl border border-ink/[0.07] p-6"
            >
              <p className="text-[0.6rem] font-mono tracking-[0.2em] uppercase text-ink/40 mb-4 font-semibold">Gaps Across All Competitors</p>
              <ul className="space-y-3">
                {AUDIT_GAPS.map((g) => (
                  <li key={g} className="flex gap-2.5 text-sm text-ink/65 leading-snug">
                    <span className="w-5 h-5 rounded-full bg-ink/[0.06] flex items-center justify-center shrink-0 mt-0.5 text-ink/30 text-[9px] font-mono">—</span>
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="bg-[#B9121B]/[0.05] rounded-2xl border border-[#B9121B]/[0.12] p-6"
            >
              <p className="text-[0.6rem] font-mono tracking-[0.2em] uppercase text-[#B9121B] mb-4 font-semibold">Opportunities for GrubGo</p>
              <ul className="space-y-3">
                {AUDIT_OPPS.map((o) => (
                  <li key={o} className="flex gap-2.5 text-sm text-ink/70 leading-snug">
                    <span className="w-5 h-5 rounded-full bg-[#B9121B]/[0.10] flex items-center justify-center shrink-0 mt-0.5 text-[#B9121B] text-[9px] font-bold">→</span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── 8. Paper Wireframes ─────────────────────────────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Design — Wireframes" />
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            {/* Left 1/3 — heading + description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <SectionHeading>Paper-first ideation</SectionHeading>
              <p className="text-ink/60 leading-[1.85] text-sm">
                Six home screen layout options were sketched to rapidly explore different information
                hierarchies and navigation patterns before committing to pixels. Paper wireframes kept
                iteration cost-free, making it easy to evaluate approaches side by side and select the
                best structure to carry into digital wireframes.
              </p>
            </motion.div>

            {/* Right 2/3 — wireframe image */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-2 rounded-3xl overflow-hidden border border-ink/[0.07] bg-card-bg"
            >
              <img
                src={imgPaperWireframes}
                alt="Six paper wireframe options for the GrubGo home screen"
                className="w-full h-auto object-contain"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── 9. Lo-fi Prototype & App Flows ─────────────────────────────── */}
      <section className="py-20 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Design — Low-Fidelity Prototype" />

          {/* Header: 1/3 text + 2/3 stats */}
          <div className="grid lg:grid-cols-3 gap-8 items-start mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <SectionHeading>Low-fidelity prototype</SectionHeading>
              <p className="text-ink/60 leading-[1.85] text-sm mb-5">
                Paper wireframes were updated to digital wireframes incorporating user research feedback.
                The completed digital wireframes were then linked into a low-fidelity prototype for usability testing.
              </p>
            </motion.div>
            <div className="lg:col-span-2 grid grid-cols-3 gap-3 self-center">
              {[
                { num: "15", label: "Wireframe screens" },
                { num: "3", label: "User flows" },
                { num: "1", label: "Usability study round" },
              ].map(({ num, label }) => (
                <div key={label} className="bg-card-subtle rounded-2xl border border-ink/[0.07] p-5 text-center">
                  <p className="font-display font-semibold text-[#B9121B] text-3xl mb-1">{num}</p>
                  <p className="text-ink/45 text-xs leading-snug">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Flow rows */}
          <div className="space-y-3">
            {([
              {
                flow: "01", label: "Onboarding", color: "#405F93",
                screens: [
                  { img: imgScreen1, name: "Splash" },
                  { img: imgScreen2, name: "Location" },
                  { img: imgScreen3, name: "Home" },
                  { img: imgScreen5, name: "Profile" },
                  { img: imgScreen4, name: "Language" },
                ],
              },
              {
                flow: "02", label: "Discovery", color: "#45AC9B",
                screens: [
                  { img: imgScreen10, name: "Map" },
                  { img: imgScreen9, name: "Browse" },
                  { img: imgScreen6, name: "Offer Zone" },
                  { img: imgScreen7, name: "Food You Love" },
                  { img: imgScreen8, name: "Healthy Picks" },
                ],
              },
              {
                flow: "03", label: "Ordering", color: "#B9121B",
                screens: [
                  { img: imgScreen11, name: "Truck Menu" },
                  { img: imgScreen12, name: "Menu Detail" },
                  { img: imgScreen13, name: "Your Order" },
                  { img: imgScreen14, name: "Bill Detail" },
                  { img: imgScreen15, name: "Order Status" },
                ],
              },
            ] as const).map(({ flow, label, color, screens }, rowIdx) => (
              <div key={flow}>
                {/* Down connector between rows */}
                {rowIdx > 0 && (
                  <div className="flex pl-[9.5%] mb-3">
                    <div className="flex flex-col items-center gap-0">
                      <div className="w-[2px] h-5 border-l-2 border-dashed" style={{ borderColor: `${color}55` }} />
                      <svg width="10" height="7" viewBox="0 0 10 7" fill="none">
                        <path d="M5 7L0 0H10L5 7Z" fill={color} fillOpacity="0.5" />
                      </svg>
                    </div>
                  </div>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: rowIdx * 0.1 }}
                >
                  {/* Row label */}
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-mono font-bold text-white shrink-0"
                      style={{ background: color }}
                    >
                      {flow}
                    </span>
                    <p className="text-[0.6rem] font-mono tracking-[0.16em] uppercase" style={{ color }}>{label}</p>
                    <div className="flex-1 h-px bg-ink/[0.06]" />
                  </div>

                  {/* Phones + arrows */}
                  <div className="overflow-x-auto md:overflow-visible pb-2 pt-3 -ml-6 -mr-6 lg:ml-0 lg:mr-0">
                  <div className="flex items-end gap-2 pl-6 pr-6 lg:pl-0 lg:pr-0" style={{ minWidth: "min-content" }}>
                    {screens.flatMap(({ img, name }, si) => {
                      const phoneEl = (
                        <div key={name} className="w-[140px] md:w-auto md:flex-1 md:min-w-0 flex flex-col items-center gap-1.5">
                          {/* CSS phone frame */}
                          <div className="relative w-full" style={{ paddingBottom: "211%" }}>
                            <div
                              className="absolute inset-0 rounded-[20%] shadow-lg overflow-hidden"
                              style={{ border: `2px solid ${color}35`, background: "var(--card-bg)" }}
                            >
                              {/* Speaker notch */}
                              <div className="absolute top-[2.2%] left-1/2 -translate-x-1/2 w-[22%] h-[1.8%] rounded-full bg-ink/15" />
                              {/* Screen content */}
                              <div className="absolute inset-[6.5%_3.5%_4.5%] rounded-[9%] overflow-hidden">
                                <img
                                  src={img}
                                  alt={name}
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>
                              {/* Home bar */}
                              <div className="absolute bottom-[1.8%] left-1/2 -translate-x-1/2 w-[22%] h-[0.9%] rounded-full bg-ink/20" />
                            </div>
                          </div>
                          <p className="text-[9px] font-mono text-ink/35 text-center leading-tight tracking-wide">{name}</p>
                        </div>
                      );
                      if (si < screens.length - 1) {
                        return [
                          phoneEl,
                          <div key={`arr-${flow}-${si}`} className="shrink-0 self-center mb-5">
                            <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
                              <path d="M0 5H14M14 5L9 1M14 5L9 9" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.55" />
                            </svg>
                          </div>,
                        ];
                      }
                      return [phoneEl];
                    })}
                  </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 10. Usability Findings ───────────────────────────────────────── */}
      <section className="py-20 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Test — Usability Study" />
          <SectionHeading>Findings that shaped the design</SectionHeading>
          <p className="text-ink/55 text-sm leading-[1.85] mb-12 max-w-2xl">
            Conducted two rounds of usability studies. Findings from the first study helped guide the
            designs from wireframes to mockups. The second study used a high-fidelity prototype and
            revealed what aspects of the mockups needed refining.
          </p>

          <div className="space-y-6">
            {USABILITY_FINDINGS.map((finding, i) => (
              <motion.div
                key={finding.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.07 }}
                className="bg-card-subtle rounded-3xl overflow-hidden"
              >
                <div className="flex flex-col lg:flex-row gap-0">
                  {/* Text — left 1/3 */}
                  <div className="lg:w-72 xl:w-80 shrink-0 p-8 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-ink/[0.06]">
                    <span className="text-[0.58rem] font-mono text-[#B9121B] tracking-[0.2em] uppercase mb-3 block">Finding 0{i + 1}</span>
                    <h4 className="font-display font-semibold text-ink text-base leading-snug mb-3">{finding.title}</h4>
                    <p className="text-ink/55 text-sm leading-[1.75]">{finding.finding}</p>
                  </div>

                  {/* Phone screens — desktop: original centered layout; mobile: horizontal scroll */}
                  <div className="flex-1 min-w-0 overflow-x-auto overflow-y-hidden md:overflow-visible md:flex md:items-center md:justify-center md:p-8 pb-10 pt-4">
                    <div className="flex items-center gap-3 md:flex-wrap md:justify-center pl-6 pr-6 md:pl-0 md:pr-0" style={{ minWidth: "min-content" }}>
                      {finding.screens.map((src, si) => (
                        <div key={si} className="flex items-center gap-3">
                          <div className="relative shrink-0" style={{ width: 140, height: 296 }}>
                            <div className="absolute inset-0 rounded-[22%] border-2 border-ink/20 bg-card-bg shadow-xl overflow-hidden">
                              <div className="absolute top-[2.5%] left-1/2 -translate-x-1/2 w-[22%] h-[2%] rounded-full bg-ink/15" />
                              <div className="absolute inset-[6.5%_3.5%_4.5%] rounded-[9%] overflow-hidden">
                                <img src={src} alt={`${finding.title} screen ${si + 1}`} className="w-full h-full object-cover object-top" />
                              </div>
                              <div className="absolute bottom-[1.8%] left-1/2 -translate-x-1/2 w-[22%] h-[0.9%] rounded-full bg-ink/20" />
                            </div>
                            <p className="absolute -bottom-6 left-0 right-0 text-center text-[9px] font-mono text-ink/30 tracking-wide">
                              {si === 0 ? "Before" : si === finding.screens.length - 1 ? "After" : "Iteration"}
                            </p>
                          </div>
                          {si < finding.screens.length - 1 && (
                            <p className="text-[#B9121B] text-4xl font-bold leading-none shrink-0 opacity-60 select-none">»</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 10. Design System ───────────────────────────────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Design — Style Guide" />
          <SectionHeading>Design Guide</SectionHeading>
          <p className="text-ink/55 text-sm leading-[1.85] mb-14 max-w-3xl">
            While designing the interface, we have knowingly tried to be consistent and predictable in
            our choice of interface elements. It is done to achieve maximum efficiency in task completion
            and satisfaction. We have also tried to maintain consistency in visual elements like
            Typography, Iconography, Colour, Images etc.
          </p>

          {/* Colour Palette — full-width horizontal strip */}
          <div className="mb-8">
            <p className="text-[0.65rem] font-mono text-ink/35 tracking-[0.2em] uppercase mb-5">Colour Pallet</p>
            <div className="flex rounded-2xl overflow-hidden border border-ink/[0.08] h-28">
              {GRUBGO_COLORS.map(({ hex }, i) => (
                <motion.div
                  key={hex}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="flex-1"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
            <div className="flex mt-3">
              {GRUBGO_COLORS.map(({ hex, label }) => (
                <div key={hex} className="flex-1 px-1">
                  <p className="text-[0.68rem] font-mono font-semibold text-ink/70">{hex}</p>
                  <p className="text-[0.6rem] text-ink/40 mt-0.5 leading-tight">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Typography — two side-by-side panels */}
          <div className="grid md:grid-cols-2 gap-5">
            {/* Playfair Display */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-ink/[0.10] bg-card-bg overflow-hidden"
            >
              <div className="px-8 pt-8 pb-4 border-b border-ink/[0.06]">
                <p
                  className="text-ink leading-none"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "5rem" }}
                >Aa</p>
              </div>
              <div className="px-8 py-5">
                <p className="text-sm font-semibold text-ink mb-0.5" style={{ fontFamily: "'Playfair Display', serif" }}>Playfair Display</p>
                <p className="text-xs text-ink/40 mb-4">SemiBold — Headings</p>
                <p
                  className="text-ink/60 leading-snug break-all"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "0.95rem" }}
                >abcdefghijklmnopqrstuvwxyz</p>
              </div>
            </motion.div>

            {/* Lato */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="rounded-2xl border border-ink/[0.10] bg-card-bg overflow-hidden"
            >
              <div className="px-8 pt-8 pb-4 border-b border-ink/[0.06]">
                <p
                  className="text-ink leading-none"
                  style={{ fontFamily: "'Lato', sans-serif", fontSize: "5rem" }}
                >Aa</p>
              </div>
              <div className="px-8 py-5">
                <p className="text-sm font-semibold text-ink mb-0.5" style={{ fontFamily: "'Lato', sans-serif" }}>Lato</p>
                <p className="text-xs text-ink/40 mb-4">Regular — Body copy</p>
                <p
                  className="text-ink/60 leading-snug break-all"
                  style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.95rem" }}
                >abcdefghijklmnopqrstuvwxyz 0123456789</p>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* ─── 11. Final Screens Gallery ───────────────────────────────────── */}
      <section className="py-20 bg-surf overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-center">

            {/* Left half — heading & description, centred vertically */}
            <div className="lg:w-1/2 flex flex-col justify-center pr-0 lg:pr-12 mb-12 lg:mb-0">
              <SectionLabel text="Design — Final Screens" />
              <SectionHeading>High-fidelity mockups</SectionHeading>
              <p className="text-ink/55 text-sm leading-[1.85] max-w-md">
                Over 20 screens designed across the core user flows — discovery, ordering, tracking, and
                account management — each iterated based on usability study feedback.
              </p>
            </div>

            {/* Right half — phone centred within the half */}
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

                {/* Screen bezel — 262×582 matches 360×800 at 0.728× scale */}
                <div
                  className="relative overflow-hidden"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 34,
                    background: "#000",
                  }}
                >
                  {/* Figma prototype iframe */}
                  <iframe
                    src="https://embed.figma.com/proto/6B3F2Z8DJMe5AvleeDrBIn/Portfolio-Pages?node-id=21-4123&scaling=min-zoom&page-id=20%3A2&starting-point-node-id=21%3A4123&embed-host=share&hide-ui=1"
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
                    title="GrubGo Interactive Prototype"
                  />

                  {/* Dynamic island */}
                  <div
                    className="absolute left-1/2 -translate-x-1/2 z-10 pointer-events-none"
                    style={{ top: 10, width: 96, height: 24, borderRadius: 14, background: "#000" }}
                  />

                  {/* Home indicator */}
                  <div
                    className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
                    style={{ width: 100, height: 4, borderRadius: 3, background: "rgba(255,255,255,0.3)" }}
                  />
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>


{/* ─── 12. Accessibility ───────────────────────────────────────────── */}
      <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionLabel text="Accessibility Considerations" />
          <SectionHeading>Designed for everyone</SectionHeading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {ACCESSIBILITY.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-card-bg rounded-2xl border border-ink/[0.07] p-5 flex gap-4 items-start"
              >
                <CheckCircle className="w-4 h-4 text-[#B9121B] shrink-0 mt-0.5" />
                <p className="text-ink/65 text-sm leading-[1.7]">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 13. Prototype CTA ───────────────────────────────────────────── */}
      <section className="py-24 bg-surf">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            {/* Decorative accent */}
            <div className="flex items-center justify-center gap-2 mb-8">
              <div className="h-px w-12 bg-[#B9121B]/30" />
              <div className="w-2 h-2 rounded-full bg-[#B9121B]/60" />
              <div className="h-px w-12 bg-[#B9121B]/30" />
            </div>

            <p className="text-[0.7rem] font-mono tracking-[0.25em] uppercase text-[#B9121B]/70 mb-4">GrubGo — UX Case Study</p>

            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ink tracking-[-0.02em] mb-5">
              Thank you for reading
            </h2>

            <p className="text-ink/50 text-sm leading-[1.9] mb-10 max-w-lg mx-auto">
              This case study explored how thoughtful UX design can make ordering from food trucks
              faster, more accessible, and genuinely enjoyable. I hope you enjoyed the journey
              as much as I enjoyed designing it.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.behance.net/gallery/167162795/UI-UX-Case-Study-FoodTruck-App"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 px-6 py-3 bg-[#B9121B] text-white text-sm font-semibold rounded-full hover:bg-[#9a0f15] transition-colors duration-300"
              >
                View on Behance
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href="mailto:safiyudheen@gmail.com"
                className="flex items-center gap-2 px-6 py-3 border border-ink/15 text-ink text-sm font-semibold rounded-full hover:border-ink/40 transition-colors"
              >
                Ask about this project
              </a>
            </div>

            {/* Bottom rule */}
            <div className="mt-12 h-px bg-ink/[0.06] w-full" />
          </motion.div>
        </div>
      </section>

    </div>
  );
}
