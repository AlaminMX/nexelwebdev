import { useEffect, useRef, useState } from "react";
import { Sun, Moon } from "lucide-react";

/* ─── Scroll Animation Hook ─────────────────────────── */
function useScrollAnimation() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-up, .fade-up-child");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ─── Stagger Wrapper ───────────────────────────────── */
function StaggerGroup({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const parent = ref.current;
    if (!parent) return;
    const children = parent.querySelectorAll(".fade-up-child");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const kids = (entry.target as HTMLElement).querySelectorAll(".fade-up-child");
            kids.forEach((kid, i) => {
              setTimeout(() => kid.classList.add("visible"), i * 120);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}

/* ─── Projects Data ─────────────────────────────────── */
const projects = [
  {
    name: "AgroTrust",
    tagline: "Agricultural Marketplace",
    problem:
      "Farmers depend on middlemen, which increases food prices and reduces their earnings. Consumers struggle with trust in direct farm purchases.",
    solution:
      "A digital marketplace that connects verified farmers directly to consumers within the same state.",
    systemDesign: [
      "Farmer registration and verification process",
      "Location-based browsing",
      "Secure payment held until delivery confirmation",
      "Admin-controlled approval and dispute system",
    ],
    vision:
      "To build a trusted agricultural marketplace that reduces food costs and improves farmer income across Nigeria.",
  },
  {
    name: "PDFNest",
    tagline: "Document Management Platform",
    problem:
      "Students and professionals lack a structured way to organize and access academic documents in one place.",
    solution:
      "A centralized platform for uploading, organizing, and accessing PDF resources.",
    systemDesign: [
      "Organized document categories",
      "Structured upload system",
      "Easy access interface",
      "Scalable backend structure",
    ],
    vision:
      "To become a reliable digital document hub for academic and professional use.",
  },
  {
    name: "Easestore",
    tagline: "Closed-Community E-Commerce",
    problem:
      "Students within AFIT need reliable access to phone accessories without dealing with unverified sellers.",
    solution:
      "A restricted e-commerce platform accessible only to AFIT members.",
    systemDesign: [
      "Controlled access platform",
      "Product listing and ordering system",
      "Local delivery within campus",
      "Lean operational workflow",
    ],
    vision:
      "A focused e-commerce model built specifically for closed communities.",
  },
  {
    name: "Pixlim",
    tagline: "Image Resizing Utility",
    problem:
      "Resizing images precisely can be difficult and inefficient.",
    solution:
      "A web-based image resizing tool controlled by an interactive progress bar.",
    systemDesign: [
      "Image upload",
      "Adjustable size slider",
      "Real-time preview",
      "Downloadable optimized output",
    ],
    vision:
      "A simple, fast, and precise image utility tool for everyday users.",
  },
];

/* ─── Approach Steps ────────────────────────────────── */
const approachSteps = [
  {
    number: "01",
    title: "Define the Core Problem",
    description:
      "Every system begins with a clear problem statement. No vague pain points — specific, observable inefficiencies.",
  },
  {
    number: "02",
    title: "Design the System Structure",
    description:
      "Map the full operational flow before writing a single line of code. Architecture first, implementation second.",
  },
  {
    number: "03",
    title: "Integrate Automation Where Needed",
    description:
      "Automation is applied only where it genuinely reduces friction. Not as a feature — as a structural decision.",
  },
  {
    number: "04",
    title: "Launch Lean and Improve",
    description:
      "Ship a working core, measure what matters, and iterate based on real usage — not assumptions.",
  },
];

/* ─── Tools Data ────────────────────────────────────── */
const tools = ["ChatGPT", "Claude", "Manus AI", "v0.dev", "Supabase", "Replit", "Lovable", "Google AI Studio", "GitHub", "Gemini", "and more"];

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════ */
const Index = () => {
  const [isDark, setIsDark] = useState(true);
  useScrollAnimation();

  /* Theme toggle */
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* ── Theme Toggle ──────────────────────────────── */}
      <button
        onClick={() => setIsDark((v) => !v)}
        aria-label="Toggle theme"
        className="fixed top-5 right-5 z-50 w-10 h-10 flex items-center justify-center border border-border rounded-none bg-background hover:bg-muted transition-colors"
      >
        {isDark ? (
          <Sun className="w-4 h-4 text-foreground" />
        ) : (
          <Moon className="w-4 h-4 text-foreground" />
        )}
      </button>

      {/* ════════════════════════════════════════════════
          1. HERO
          ════════════════════════════════════════════════ */}
      <section
        id="hero"
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
      >
        {/* Animated grid background */}
        <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        {/* Radial fade overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, hsl(var(--background)) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          {/* Name + title */}
          <div className="fade-up flex flex-col items-center text-center space-y-1.5">
            <p className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
              Muhammad
            </p>
            <p className="text-sm font-medium text-muted-foreground tracking-wide">
              Founder · Nexel
            </p>
            <p className="text-sm text-muted-foreground">
              AI Systems Architect &amp; Product Builder
            </p>
          </div>

          {/* Headline */}
          <h1
            className="fade-up text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight text-foreground"
            style={{ transitionDelay: "0.1s" }}
          >
            Building AI-Powered Digital Products for Scalable Markets
          </h1>

          {/* Subheadline */}
          <p
            className="fade-up text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto"
            style={{ transitionDelay: "0.2s" }}
          >
            I design and build structured digital platforms that solve operational
            problems using automation and intelligent system design.
          </p>

          {/* CTAs */}
          <div
            className="fade-up flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
            style={{ transitionDelay: "0.3s" }}
          >
            <button
              onClick={() => scrollTo("projects")}
              className="w-full sm:w-auto px-7 py-3 border border-foreground text-foreground text-sm font-semibold tracking-wide hover:bg-foreground hover:text-background transition-colors duration-200"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="w-full sm:w-auto px-7 py-3 bg-foreground text-background text-sm font-semibold tracking-wide hover:opacity-85 transition-opacity duration-200"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-1.5 fade-up" style={{ transitionDelay: "0.5s" }}>
          <span className="text-xs text-muted-foreground tracking-widest uppercase text-center w-full">Scroll</span>
          <div className="w-px h-8 bg-border" />
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          2. FOUNDER STATEMENT
          ════════════════════════════════════════════════ */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="border-t border-border mb-16" />

          <div className="fade-up mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Clear Systems. Real Problems. Scalable Solutions.
            </h2>
          </div>

          <div className="fade-up mb-14 max-w-2xl">
            <p className="text-muted-foreground leading-relaxed">
              I focus on building digital platforms that remove inefficiencies, reduce manual
              processes, and create systems users can trust. Every product I build starts with a
              specific problem and ends with a structure that can grow without adding unnecessary
              complexity.
            </p>
          </div>

          {/* Four-step approach */}
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { n: "01", t: "Identify a real problem" },
              { n: "02", t: "Design a clear system" },
              { n: "03", t: "Apply automation where it adds value" },
              { n: "04", t: "Build lean and prepare for scale" },
            ].map(({ n, t }) => (
              <div key={n} className="fade-up-child flex items-start gap-5 py-5 border-b border-border">
                <span className="text-2xl font-bold text-muted-foreground/40 tabular-nums shrink-0">{n}</span>
                <p className="text-sm font-medium text-foreground leading-snug pt-1">{t}</p>
              </div>
            ))}
          </StaggerGroup>

          <div className="border-b border-border mt-16" />
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          3. FEATURED PROJECTS
          ════════════════════════════════════════════════ */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="fade-up mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
              Work
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Featured Projects
            </h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((project) => (
              <article key={project.name} className="fade-up-child project-card p-7 space-y-6">
                {/* Header */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h3 className="text-lg font-bold text-foreground">{project.name}</h3>
                    <span className="section-tag shrink-0">{project.tagline}</span>
                  </div>
                </div>

                {/* Problem */}
                <div className="space-y-2">
                  <span className="section-tag">Problem</span>
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.problem}</p>
                </div>

                {/* Solution */}
                <div className="space-y-2">
                  <span className="section-tag">Solution</span>
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.solution}</p>
                </div>

                {/* System Design */}
                <div className="space-y-2">
                  <span className="section-tag">System Design</span>
                  <ul className="space-y-1.5">
                    {project.systemDesign.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-[5px] w-1 h-1 rounded-full bg-muted-foreground/50 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Vision */}
                <div className="space-y-2 border-t border-border pt-5">
                  <span className="section-tag">Vision</span>
                  <p className="text-sm text-foreground font-medium leading-relaxed">{project.vision}</p>
                </div>
              </article>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          4. DEVELOPMENT APPROACH
          ════════════════════════════════════════════════ */}
      <section id="approach" className="py-24 px-6 bg-muted/20">
        <div className="max-w-5xl mx-auto">
          <div className="fade-up mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
              Process
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Product Development Framework
            </h2>
          </div>

          {/* Desktop: horizontal stepper | Mobile: vertical */}
          <StaggerGroup className="relative">
            {/* Connector line — desktop only */}
            <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-border" aria-hidden="true" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {approachSteps.map((step) => (
                <div key={step.number} className="fade-up-child relative">
                  {/* Step number bubble */}
                  <div className="w-14 h-14 flex items-center justify-center border border-border bg-background mb-5 md:mb-7 relative z-10">
                    <span className="text-sm font-bold text-foreground tabular-nums">{step.number}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-2 leading-snug">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </StaggerGroup>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          5. TECHNOLOGY STACK
          ════════════════════════════════════════════════ */}
      <section id="stack" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="border-t border-border mb-16" />

          <div className="fade-up mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
              Tools
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Execution Tools
            </h2>
          </div>

          <div className="fade-up mb-10 max-w-xl">
            <p className="text-muted-foreground leading-relaxed text-sm">
              These tools are selected for speed, structure, and operational efficiency — not as a
              skills list. Each one serves a specific role in the build process.
            </p>
          </div>

          <StaggerGroup className="flex flex-wrap gap-3">
            {tools.map((tool) =>
              tool === "and more" ? (
                <div
                  key={tool}
                  className="fade-up-child border border-border/50 px-5 py-2.5 text-sm italic text-muted-foreground"
                >
                  {tool}
                </div>
              ) : (
                <div
                  key={tool}
                  className="fade-up-child border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:border-foreground hover:bg-muted/30 transition-colors duration-200"
                >
                  {tool}
                </div>
              )
            )}
          </StaggerGroup>

          <div className="border-b border-border mt-16" />
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          6. LONG-TERM DIRECTION
          ════════════════════════════════════════════════ */}
      <section id="direction" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="fade-up mb-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Direction
            </p>
          </div>
          <h2 className="fade-up text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-10" style={{ transitionDelay: "0.1s" }}>
            Long-Term Focus
          </h2>

          <div className="fade-up space-y-5 max-w-xl mx-auto" style={{ transitionDelay: "0.2s" }}>
            <p className="text-muted-foreground leading-relaxed">
              My goal is to build scalable digital systems that solve operational challenges in
              agriculture, education, and commerce across emerging markets.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I focus on lean platforms designed for growth without heavy operational overhead.
            </p>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          7. CONTACT + FOOTER
          ════════════════════════════════════════════════ */}
      <section id="contact" className="py-28 px-6 border-t border-border">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="fade-up space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Contact
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Open to Strategic Collaboration
            </h2>
            <p className="text-muted-foreground leading-relaxed text-sm max-w-md mx-auto">
              If you are building something that requires structured thinking, system design,
              or AI-driven automation — reach out directly.
            </p>
          </div>

          <div className="fade-up" style={{ transitionDelay: "0.15s" }}>
            <a
              href="https://wa.me/2348091994767"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-foreground text-background text-sm font-semibold tracking-wide hover:opacity-85 transition-opacity duration-200"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────── */}
      <footer className="border-t border-border py-6 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Muhammad</span>
          <a
            href="https://nexel.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors underline underline-offset-2"
          >
            Nexel
          </a>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </main>
  );
};

export default Index;
