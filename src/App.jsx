import { useState, useEffect, useRef } from "react";

const PERSONAL = {
  name: "Parth Patel",
  phone: "+91-9106671456",
  email: "parthtech3010@gmail.com",
  linkedin: "https://linkedin.com/in/parth-tech",
  github: "https://github.com/parthbpatel",
  resume: "https://drive.google.com/file/d/1nWh1smeYgxL4hgNmW4bA8kYgcR-Xx89F/view?usp=sharing",
};

const LINKS = {
  email: "mailto:parthtech3010@gmail.com",
  linkedin: "https://www.linkedin.com/in/parth-tech",
  github: "https://github.com/parthbpatel",
  resume: "https://drive.google.com/file/d/1nWh1smeYgxL4hgNmW4bA8kYgcR-Xx89F/view?usp=sharing",
};

const NAV_LINKS = ["About", "Capabilities", "Impact", "Projects", "Approach", "Experience", "Contact"];

const METRICS = [
  { value: "200K+", label: "CRM Records Synced", sub: "Real-time bidirectional sync" },
  { value: "5", label: "Years Backend Engineering", sub: "Ruby on Rails & beyond" },
  { value: "99.9%", label: "Uptime Achieved", sub: "Sidekiq reliability overhaul" },
  { value: "5+", label: "Industries Served", sub: "Healthcare, IoT, Legal, SaaS" },
];

const ENGINEERING_SKILLS = [
  { icon: "⬡", title: "Scalable Backend Systems", desc: "Rails monoliths to service-oriented architectures that handle real production load." },
  { icon: "⬡", title: "REST API Design", desc: "Clean contracts, versioning, rate limiting, and documentation that teams actually use." },
  { icon: "⬡", title: "Database Optimization", desc: "Query tuning, indexing strategies, and migrations that don't break prod at 3am." },
  { icon: "⬡", title: "Background Job Systems", desc: "Sidekiq, queues, retries, and dead-letter handling for async workloads." },
];

const AI_SKILLS = [
  { icon: "◈", title: "AI-Assisted Coding Workflows", desc: "Using Claude and Copilot to prototype, review, and ship features 3x faster." },
  { icon: "◈", title: "Intelligent Automation", desc: "CRM pipelines, data sync, and reporting — automated end-to-end." },
  { icon: "◈", title: "Prompt Engineering", desc: "Designing system prompts for reliable, structured AI output in production." },
  { icon: "◈", title: "AI API Integration", desc: "OpenAI, Anthropic, and specialized models embedded into real product workflows." },
];

const PROJECTS = [
  {
    tag: "Engineering",
    title: "CRM Sync Platform",
    company: "AspireEdge",
    problem: "Disconnected CRM data across systems caused sales teams to operate on stale records.",
    solution: "Built a bidirectional sync engine processing 200K+ records with conflict resolution and audit trails.",
    impact: "Zero data inconsistencies post-launch. Ops team saved 12+ hours/week of manual reconciliation.",
    tech: ["Ruby on Rails", "Sidekiq", "PostgreSQL", "REST APIs"],
    color: "blue",
  },
  {
    tag: "Engineering",
    title: "IoT Emergency Response System",
    company: "IoT Platform",
    problem: "Delayed emergency alerts in real-time IoT sensor networks caused critical response failures.",
    solution: "Designed event-driven pipeline for real-time sensor data ingestion, threshold detection, and instant alert dispatch.",
    impact: "Sub-second alert latency. System handles 10K+ events/min with zero message loss.",
    tech: ["Rails", "WebSockets", "Redis", "Background Jobs"],
    color: "teal",
  },
  {
    tag: "Engineering",
    title: "Donation SaaS Platform",
    company: "Non-profit Tech",
    problem: "Manual donation processing with fragmented Stripe integrations and no analytics visibility.",
    solution: "End-to-end SaaS with Stripe integration, recurring donations, and an analytics dashboard for fund managers.",
    impact: "Donation processing time cut by 80%. Clients gained real-time fund visibility for the first time.",
    tech: ["Ruby on Rails", "Stripe", "PostgreSQL", "Charts"],
    color: "coral",
  },
  {
    tag: "Engineering",
    title: "Legal API Platform",
    company: "LegalTech",
    problem: "Law firms needed programmatic access to case data locked in legacy systems.",
    solution: "Architected a secure REST API layer with role-based access, rate limiting, and full audit logging.",
    impact: "Enabled 3rd-party integrations. API became the firm's primary revenue-driving product.",
    tech: ["Rails API", "JWT Auth", "PostgreSQL", "Swagger"],
    color: "purple",
  },
  {
    tag: "AI-Enhanced",
    title: "AI CRM Auto-Update System",
    company: "Conceptual · Built in AI sprint",
    problem: "Sales reps spent 45+ minutes/day manually updating CRM notes after calls.",
    solution: "Call transcript → GPT-4 extraction → structured CRM update. Fully automated, zero human input.",
    impact: "Estimated 95% reduction in post-call admin. CRM data accuracy improved dramatically.",
    tech: ["OpenAI API", "Webhooks", "Rails", "Prompt Engineering"],
    color: "amber",
    ai: true,
  },
  {
    tag: "AI-Enhanced",
    title: "AI Support Ticket Summarizer",
    company: "Conceptual · Built in AI sprint",
    problem: "Support teams wasted time re-reading long ticket threads to understand context.",
    solution: "Claude-powered summarization + priority scoring on every incoming ticket. One-click triage.",
    impact: "Average ticket handle time reduced by 40%. Onboarding new agents cut from days to hours.",
    tech: ["Anthropic API", "Rails", "Background Jobs", "Webhooks"],
    color: "pink",
    ai: true,
  },
];

const EXPERIENCE = [
  {
    company: "AspireEdge Solutions",
    role: "Ruby on Rails Developer",
    period: "July 2023 – Feb 2026",
    projects: [
      {
        name: "Aquifer (MedU) – HubSpot Sync",
        impact: "200K+ records synchronized with zero inconsistency",
        details: [
          "Real-time CRM sync architecture",
          "Sidekiq migration improved reliability",
          "Audit logging + retry system",
        ],
      },
      {
        name: "Call SOS – IoT Platform",
        impact: "Sub-second emergency response alerts",
        details: [
          "Webhook processing from Telefónica Kite",
          "Real-time GPS + incident mapping",
        ],
      },
      {
        name: "Donation SaaS",
        impact: "80% faster donation processing",
        details: [
          "Analytics dashboards",
          "XLSX + XML compliance reports",
        ],
      },
      {
        name: "Legal First API",
        impact: "Mobile-first legal workflow system",
        details: [
          "REST APIs for case management",
          "2FA authentication",
        ],
      },
    ],
  },

  {
    company: "Botree Technologies",
    role: "Ruby on Rails Developer",
    period: "Aug 2019 – Mar 2021",
    projects: [
      {
        name: "TapGoods Rental Platform",
        impact: "Enabled secure Stripe payments",
        details: [
          "Inventory + booking system",
          "React + Rails APIs",
        ],
      },
      {
        name: "BoTrack Asset System",
        impact: "Handled 50K+ asset data",
        details: [
          "Bulk CSV pipelines",
          "RBAC systems",
        ],
      },
    ],
  },

  // {
  //   company: "Civil Services Preparation",
  //   role: "Full-time Study",
  //   period: "Jul 2021 – Jun 2023",
  //   projects: [
  //     {
  //       name: "UPSC Preparation",
  //       impact: "Developed analytical thinking + discipline",
  //       details: [
  //         "Economics, governance, policy analysis",
  //         "Continued tech learning in parallel",
  //       ],
  //     },
  //   ],
  // },
];

function Tag({ children, variant = "default" }) {
  const styles = {
    default: { background: "rgba(255,255,255,0.06)", color: "#a1a1aa", border: "1px solid rgba(255,255,255,0.08)" },
    ai: { background: "rgba(99,102,241,0.15)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.3)" },
    engineering: { background: "rgba(20,184,166,0.12)", color: "#5eead4", border: "1px solid rgba(20,184,166,0.25)" },
  };
  return (
    <span style={{ ...styles[variant], fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", padding: "3px 10px", borderRadius: 20, textTransform: "uppercase" }}>
      {children}
    </span>
  );
}

function ProjectCard({ p, index }) {
  const [open, setOpen] = useState(false);
  const colorMap = {
    blue: "#38bdf8", teal: "#2dd4bf", coral: "#fb923c", purple: "#a78bfa", amber: "#fbbf24", pink: "#f472b6",
  };
  const accent = colorMap[p.color] || "#38bdf8";
  return (
    <div
      onClick={() => setOpen(!open)}
      style={{
        background: "rgba(255,255,255,0.03)",
        border: `1px solid rgba(255,255,255,0.07)`,
        borderRadius: 16,
        padding: "28px 32px",
        cursor: "pointer",
        transition: "all 0.2s ease",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = accent + "44"; e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 2, background: `linear-gradient(90deg, ${accent}00, ${accent}88, ${accent}00)` }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <Tag variant={p.ai ? "ai" : "engineering"}>{p.tag}</Tag>
        </div>
        <span style={{ color: "#52525b", fontSize: 12 }}>{p.company}</span>
      </div>
      <h3 style={{ fontSize: 20, fontWeight: 700, color: "#f4f4f5", margin: "0 0 8px", letterSpacing: "-0.02em" }}>{p.title}</h3>
      <p style={{ color: "#71717a", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{p.problem}</p>
      {open && (
        <div style={{ marginTop: 20, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 20 }}>
          <div style={{ marginBottom: 16 }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: accent, letterSpacing: "0.08em", textTransform: "uppercase" }}>Solution</span>
            <p style={{ color: "#a1a1aa", fontSize: 14, lineHeight: 1.7, margin: "6px 0 0" }}>{p.solution}</p>
          </div>
          <div style={{ marginBottom: 16 }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: "#22c55e", letterSpacing: "0.08em", textTransform: "uppercase" }}>Impact</span>
            <p style={{ color: "#a1a1aa", fontSize: 14, lineHeight: 1.7, margin: "6px 0 0" }}>{p.impact}</p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {p.tech.map(t => <Tag key={t}>{t}</Tag>)}
          </div>
        </div>
      )}
      <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 6, color: accent, fontSize: 13, fontWeight: 500 }}>
        <span>{open ? "Show less" : "View case"}</span>
        <span style={{ transform: open ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s", display: "inline-block" }}>→</span>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ background: "#09090b", color: "#f4f4f5", fontFamily: "'Sora', 'DM Sans', system-ui, sans-serif", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: rgba(99,102,241,0.3); color: #e0e7ff; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #09090b; }
        ::-webkit-scrollbar-thumb { background: #27272a; border-radius: 3px; }
        .nav-link { cursor: pointer; font-size: 13px; color: #71717a; padding: 6px 12px; border-radius: 8px; transition: all 0.15s; font-weight: 500; letter-spacing: -0.01em; }
        .nav-link:hover { color: #f4f4f5; background: rgba(255,255,255,0.05); }
        .cta-primary { background: #f4f4f5; color: #09090b; border: none; padding: 13px 28px; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: inherit; letter-spacing: -0.01em; }
        .cta-primary:hover { background: #e4e4e7; transform: translateY(-1px); }
        .cta-secondary { background: transparent; color: #a1a1aa; border: 1px solid rgba(255,255,255,0.12); padding: 13px 28px; border-radius: 10px; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; font-family: inherit; letter-spacing: -0.01em; }
        .cta-secondary:hover { color: #f4f4f5; border-color: rgba(255,255,255,0.25); background: rgba(255,255,255,0.04); transform: translateY(-1px); }
        .skill-card { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); border-radius: 14px; padding: 24px; transition: all 0.2s; }
        .skill-card:hover { background: rgba(255,255,255,0.04); border-color: rgba(255,255,255,0.1); transform: translateY(-2px); }
        .metric-card { background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.06); border-radius: 16px; padding: 32px 28px; text-align: center; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse-glow { 0%,100% { opacity: 0.4; } 50% { opacity: 0.7; } }
        .fade-up { animation: fadeUp 0.7s ease both; }
        .glow-dot { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; display: inline-block; animation: pulse-glow 2s ease-in-out infinite; }
        .word {
          display: inline-block;
          position: relative;
        }

        /* Building animation (rising blocks effect) */
        .building::after {
          content: "";
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, #818cf8, #38bdf8);
          transform: scaleX(0);
          transform-origin: left;
          animation: buildLine 2s ease forwards;
        }

        @keyframes buildLine {
          to {
            transform: scaleX(1);
          }
        }

        /* Scalable animation (expansion glow) */
        .scalable {
          animation: scalePulse 3s ease-in-out infinite;
        }

        @keyframes scalePulse {
          0%, 100% { letter-spacing: -0.02em; }
          50% { letter-spacing: 0.02em; }
        }

        /* AI animation (glow pulse) */
        .ai {
          position: relative;
        }

        .ai::after {
          content: "";
          position: absolute;
          inset: -4px;
          border-radius: 8px;
          background: radial-gradient(circle, rgba(99,102,241,0.25), transparent);
          opacity: 0;
          animation: aiGlow 2.5s ease-in-out infinite;
        }

        @keyframes aiGlow {
          0%,100% { opacity: 0; }
          50% { opacity: 1; }
        }
      `}</style>

      {/* Ambient background blobs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-20%", left: "-10%", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", top: "40%", right: "-15%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,184,166,0.05) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "20%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(251,191,36,0.04) 0%, transparent 70%)" }} />
      </div>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 32px",
        height: 60,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(9,9,11,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.3s ease",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, #6366f1, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "#fff" }}>P</div>
          <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: "-0.03em", color: "#f4f4f5" }}>Parth Patel</span>
        </div>
        <div style={{ display: "flex", gap: 2 }}>
          {NAV_LINKS.map(l => (
            <button key={l} className="nav-link" onClick={() => scrollTo(l)} style={{ background: "none", border: "none", fontFamily: "inherit" }}>{l}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div className="glow-dot" />
          <span style={{ fontSize: 12, color: "#52525b" }}>Available for work</span>
          <button
            className="cta-primary"
            style={{ padding: "8px 18px", fontSize: 13 }}
            onClick={() => window.open(LINKS.resume, "_blank")}
          >
            Resume ↓
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "100px 24px 80px", position: "relative", zIndex: 1 }}>
        <div className="fade-up" style={{ animationDelay: "0.1s" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: 20, padding: "6px 16px", marginBottom: 32 }}>
            <span style={{ fontSize: 11, color: "#818cf8", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>AI-Assisted System Builder · Open to Opportunities</span>
          </div>
        </div>
        <h1
          className="fade-up"
          style={{
            animationDelay: "0.2s",
            fontSize: "clamp(40px, 6vw, 80px)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            maxWidth: 900,
            color: "#fafafa",
            marginBottom: 28,
          }}
        >
          <span className="word building">Building</span>{" "}
          <span className="word scalable">Scalable</span> Systems
          <br />
          <span
            className="ai"
            style={{
              background:
                "linear-gradient(135deg, #818cf8 0%, #38bdf8 50%, #2dd4bf 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            with AI-Assisted Engineering
          </span>
        </h1>
        <p className="fade-up" style={{ animationDelay: "0.35s", fontSize: 18, color: "#71717a", maxWidth: 560, lineHeight: 1.75, marginBottom: 44 }}>
          5 years in backend systems, now leveraging AI to build faster, smarter, and more efficient software — without sacrificing correctness.
        </p>
        <div className="fade-up" style={{ animationDelay: "0.45s", display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <button className="cta-primary" onClick={() => scrollTo("Projects")}>View Work →</button>
          <button className="cta-secondary" onClick={() => scrollTo("Projects")}>Explore AI Projects</button>
          <button className="cta-secondary" onClick={() => scrollTo("Contact")}>Contact Me</button>
        </div>
        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: "#3f3f46" }}>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, transparent, #3f3f46)" }} />
          <span style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>Scroll</span>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ maxWidth: 1100, margin: "0 auto", padding: "100px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#818cf8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>About</div>
            <h2 style={{ fontSize: "clamp(32px, 3.5vw, 48px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.1, marginBottom: 24, color: "#fafafa" }}>
              Engineering discipline.<br />AI-powered velocity.
            </h2>
            <p style={{ color: "#71717a", lineHeight: 1.8, fontSize: 16, marginBottom: 20 }}>
              I started as a backend engineer — building the plumbing that makes software actually work. APIs, databases, background jobs, integrations. The unglamorous stuff that holds everything together.
            </p>
            <p style={{ color: "#71717a", lineHeight: 1.8, fontSize: 16, marginBottom: 20 }}>
              Now I'm layering AI on top of that foundation. Not as a buzzword — as a real force multiplier. Automating repetitive workflows. Integrating LLMs into production systems. Moving from "can I build this?" to "how fast can I ship this?"
            </p>
            <p style={{ color: "#a1a1aa", lineHeight: 1.8, fontSize: 16, fontStyle: "italic", borderLeft: "2px solid #6366f1", paddingLeft: 20 }}>
              "I use AI to accelerate development, but rely on engineering fundamentals to ensure scalability and correctness."
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { label: "Backend Mastery", icon: "⬡", desc: "Ruby on Rails, REST APIs, PostgreSQL, background jobs at scale." },
              { label: "AI Integration", icon: "◈", desc: "OpenAI, Anthropic, automation pipelines, prompt engineering." },
              { label: "Systems Thinking", icon: "◎", desc: "End-to-end architecture — from data model to deployment." },
              { label: "Domain Range", icon: "◇", desc: "Healthcare, IoT, Legal, SaaS — different constraints, same rigor." },
            ].map(c => (
              <div key={c.label} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: 20 }}>
                <div style={{ fontSize: 22, marginBottom: 10, color: "#818cf8" }}>{c.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#f4f4f5", marginBottom: 8 }}>{c.label}</div>
                <div style={{ fontSize: 13, color: "#52525b", lineHeight: 1.6 }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" style={{ maxWidth: 1100, margin: "0 auto", padding: "100px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#818cf8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Core Capabilities</div>
          <h2 style={{ fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 800, letterSpacing: "-0.04em", color: "#fafafa" }}>Two layers. One engineer.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: "#2dd4bf" }} />
              <span style={{ fontSize: 13, fontWeight: 700, color: "#2dd4bf", letterSpacing: "0.06em", textTransform: "uppercase" }}>Engineering Foundation</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {ENGINEERING_SKILLS.map(s => (
                <div key={s.title} className="skill-card">
                  <div style={{ fontSize: 18, color: "#2dd4bf", marginBottom: 8 }}>{s.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#f4f4f5", marginBottom: 6 }}>{s.title}</div>
                  <div style={{ fontSize: 13, color: "#52525b", lineHeight: 1.6 }}>{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: "#818cf8" }} />
              <span style={{ fontSize: 13, fontWeight: 700, color: "#818cf8", letterSpacing: "0.06em", textTransform: "uppercase" }}>AI-Assisted Capabilities</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {AI_SKILLS.map(s => (
                <div key={s.title} className="skill-card">
                  <div style={{ fontSize: 18, color: "#818cf8", marginBottom: 8 }}>{s.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#f4f4f5", marginBottom: 6 }}>{s.title}</div>
                  <div style={{ fontSize: 13, color: "#52525b", lineHeight: 1.6 }}>{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section id="impact" style={{ maxWidth: 1100, margin: "0 auto", padding: "100px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#818cf8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Impact</div>
          <h2 style={{ fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 800, letterSpacing: "-0.04em", color: "#fafafa" }}>Numbers that matter.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 48 }}>
          {METRICS.map(m => (
            <div key={m.value} className="metric-card">
              <div style={{ fontSize: "clamp(36px, 4vw, 52px)", fontWeight: 800, letterSpacing: "-0.04em", color: "#fafafa", marginBottom: 4 }}>{m.value}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#a1a1aa", marginBottom: 6 }}>{m.label}</div>
              <div style={{ fontSize: 12, color: "#3f3f46" }}>{m.sub}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[
            { icon: "◈", title: "Stripe Payments", desc: "End-to-end payment flows, subscriptions, and refund handling across multiple SaaS products." },
            { icon: "⬡", title: "Real-time IoT Events", desc: "Event-driven pipeline processing 10K+ sensor events/min with sub-second alerting." },
            { icon: "◎", title: "Analytics Dashboards", desc: "Business-facing dashboards giving stakeholders live visibility into product metrics." },
            { icon: "◇", title: "Sidekiq Migration", desc: "Full background job system migration — improved reliability, observability, and retry logic." },
          ].map(i => (
            <div key={i.title} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: "20px 24px", display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div style={{ fontSize: 20, color: "#818cf8", flexShrink: 0, marginTop: 2 }}>{i.icon}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#f4f4f5", marginBottom: 6 }}>{i.title}</div>
                <div style={{ fontSize: 13, color: "#52525b", lineHeight: 1.6 }}>{i.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ maxWidth: 1100, margin: "0 auto", padding: "100px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#818cf8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Projects</div>
          <h2 style={{ fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 800, letterSpacing: "-0.04em", color: "#fafafa", marginBottom: 12 }}>Problem → Solution → Impact</h2>
          <p style={{ color: "#52525b", fontSize: 15 }}>Click any project to expand the full case.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {PROJECTS.map((p, i) => <ProjectCard key={p.title} p={p} index={i} />)}
        </div>
      </section>

      {/* AI + ENGINEERING APPROACH */}
      <section id="approach" style={{ maxWidth: 1100, margin: "0 auto", padding: "100px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#818cf8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>My Approach</div>
            <h2 style={{ fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.1, color: "#fafafa", marginBottom: 28 }}>
              AI helps me move fast.<br />
              <span style={{ color: "#818cf8" }}>Engineering ensures I move right.</span>
            </h2>
            <p style={{ color: "#71717a", lineHeight: 1.8, fontSize: 16, marginBottom: 20 }}>
              Most developers either ignore AI (too slow) or trust it blindly (dangerous). I've found a middle path: use AI as an accelerant, not a crutch.
            </p>
            <p style={{ color: "#71717a", lineHeight: 1.8, fontSize: 16 }}>
              The result? Faster prototypes, cleaner boilerplate, better documentation — with the same production-grade correctness I'd ship without AI.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { phase: "Prototype", ai: "AI generates the skeleton — routes, models, CRUD, test stubs.", eng: "I define the data model and API contracts first.", color: "#818cf8" },
              { phase: "Implement", ai: "AI assists with boilerplate, repetitive transformations, regex.", eng: "Complex logic, security, and edge cases are mine.", color: "#38bdf8" },
              { phase: "Review", ai: "AI surfaces potential bugs, missing tests, unclear naming.", eng: "I make the final call on correctness and architecture.", color: "#2dd4bf" },
              { phase: "Automate", ai: "AI builds the workflow — trigger, transform, output.", eng: "I design the failure modes, retries, and audit trails.", color: "#fbbf24" },
            ].map(p => (
              <div key={p.phase} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: "20px 24px" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: p.color, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>{p.phase}</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <div style={{ fontSize: 11, color: "#818cf8", fontWeight: 600, marginBottom: 4 }}>AI does</div>
                    <div style={{ fontSize: 13, color: "#71717a", lineHeight: 1.5 }}>{p.ai}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "#2dd4bf", fontWeight: 600, marginBottom: 4 }}>I ensure</div>
                    <div style={{ fontSize: 13, color: "#71717a", lineHeight: 1.5 }}>{p.eng}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "100px 24px" }}>
        <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 40 }}>
          Tech Stack
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>

          {[
            { title: "Backend", items: ["Ruby", "Rails", "REST APIs"] },
            { title: "Database", items: ["PostgreSQL", "MySQL"] },
            { title: "AI & Integrations", items: ["OpenAI", "HubSpot", "Stripe", "IoT APIs"] },
            { title: "Infra", items: ["AWS EC2", "S3", "Nginx", "Linux"] },
            { title: "Auth & Security", items: ["Devise", "Pundit", "2FA"] },
            { title: "Frontend", items: ["React", "JS", "AJAX"] },
          ].map((block) => (
            <div key={block.title} className="skill-card">
              <div style={{ fontWeight: 700, marginBottom: 10 }}>{block.title}</div>
              <div style={{ fontSize: 13, color: "#71717a" }}>
                {block.items.join(" • ")}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ maxWidth: 1100, margin: "0 auto", padding: "100px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "#818cf8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Experience</div>
        <h2 style={{ fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 800, letterSpacing: "-0.04em", color: "#fafafa", marginBottom: 48 }}>Where I've built.</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {EXPERIENCE.map((e, i) => (
            <div key={e.company} style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 48, padding: "36px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 17, color: "#f4f4f5", marginBottom: 6 }}>{e.company}</div>
                <div style={{ fontSize: 14, color: "#818cf8", fontWeight: 500, marginBottom: 6 }}>{e.role}</div>
                <div style={{ fontSize: 13, color: "#3f3f46" }}>{e.period}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {e.projects.map((proj, idx) => (
                  <div key={idx} style={{ marginBottom: 12 }}>
                    
                    {/* Project Name */}
                    <div style={{ fontWeight: 600, color: "#f4f4f5", marginBottom: 4 }}>
                      {proj.name}
                    </div>

                    {/* Impact */}
                    <div style={{ fontSize: 13, color: "#22c55e", marginBottom: 6 }}>
                      {proj.impact}
                    </div>

                    {/* Details */}
                    <ul style={{ paddingLeft: 16, color: "#71717a", fontSize: 13 }}>
                      {proj.details.map((d, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>
                          {d}
                        </li>
                      ))}
                    </ul>

                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ maxWidth: 1100, margin: "0 auto", padding: "100px 24px 140px", position: "relative", zIndex: 1 }}>
        <div style={{ background: "rgba(99,102,241,0.05)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 24, padding: "80px 64px", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -80, left: "50%", transform: "translateX(-50%)", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
          <div style={{ fontSize: 11, fontWeight: 600, color: "#818cf8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>Let's Work Together</div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 54px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.1, color: "#fafafa", maxWidth: 600, margin: "0 auto 20px" }}>
            Looking to build scalable or AI-powered systems?
          </h2>
          <p style={{ color: "#71717a", fontSize: 16, lineHeight: 1.7, maxWidth: 460, margin: "0 auto 40px" }}>
            Whether you're a startup needing an AI-enabled engineer or a recruiter looking for backend talent — let's talk.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 40 }}>
            <button
              className="cta-primary"
              style={{ fontSize: 15, padding: "14px 32px" }}
              onClick={() => window.location.href = LINKS.email}
            >
              Send an Email →
            </button>

            <button
              className="cta-secondary"
              style={{ fontSize: 15, padding: "14px 32px" }}
              onClick={() => window.open(LINKS.linkedin, "_blank")}
            >
              LinkedIn Profile
            </button>

            <button
              className="cta-secondary"
              style={{ fontSize: 15, padding: "14px 32px" }}
              onClick={() => window.open(LINKS.github, "_blank")}
            >
              GitHub
            </button>
          </div>
          <div style={{ fontSize: 13, color: "#3f3f46" }}>Based in India · Open to remote roles in Europe & globally</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.04)", padding: "28px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 13, color: "#3f3f46" }}>© 2026 Parth Patel</div>
        <div style={{ fontSize: 13, color: "#3f3f46" }}>AI-Assisted System Builder · Backend Engineer</div>
        <div style={{ display: "flex", gap: 16 }}>
          {[
            { label: "GitHub", link: LINKS.github },
            { label: "LinkedIn", link: LINKS.linkedin },
            { label: "Resume", link: LINKS.resume },
          ].map(l => (
            <span
              key={l.label}
              onClick={() => window.open(l.link, "_blank")}
              style={{ fontSize: 13, color: "#52525b", cursor: "pointer", transition: "color 0.15s" }}
              onMouseEnter={e => e.target.style.color = "#a1a1aa"}
              onMouseLeave={e => e.target.style.color = "#52525b"}
            >
              {l.label}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
}
