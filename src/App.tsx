import { useEffect, useState } from "react";
import ecellLogo from "./assets/ecell-logo.png";
import electroforgePoster from "./assets/electroforge-poster.jpg";

const joinUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSeXpcnxdvm8UPNG2KKL-Gi2C2v7J0_Eq40-TUzf4ZztXbeXuw/viewform?usp=dialog";

type IconName =
  | "arrow"
  | "bulb"
  | "build"
  | "launch"
  | "impact"
  | "mentor"
  | "workshop"
  | "hackathon"
  | "incubate"
  | "linkedin"
  | "instagram"
  | "mail"
  | "phone"
  | "calendar"
  | "clock"
  | "location"
  | "users"
  | "chip";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    bulb: <><path d="M9 18h6" /><path d="M10 22h4" /><path d="M8.4 14.6A7 7 0 1 1 15.6 14.6C14.6 15.4 14 16.4 14 18h-4c0-1.6-.6-2.6-1.6-3.4Z" /></>,
    build: <><path d="m14.7 6.3 3-3a5 5 0 0 1-6.4 6.4l-6.6 6.6a2.1 2.1 0 0 0 3 3l6.6-6.6a5 5 0 0 1 6.4-6.4l-3 3-3-3Z" /></>,
    launch: <><path d="M14 5c3.5-3.5 6.5-2.5 7-2-.5 4.5-2 7-5 9l-4-4c.5-1 1.2-2 2-3Z" /><path d="m10 10-4 1-3 3 6 1 1-5ZM14 14l-1 4-3 3-1-6 5-1Z" /><path d="M5 19c-1.5 0-2 .5-2 2 1.5 0 2-.5 2-2Z" /></>,
    impact: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 2V0M22 12h2M12 22v2M2 12H0" /></>,
    mentor: <><circle cx="9" cy="7" r="4" /><path d="M2 21a7 7 0 0 1 14 0M16 4h6M19 1v6" /></>,
    workshop: <><path d="M4 3h16v12H4zM8 21h8M12 15v6" /><path d="m8 10 2-2 2 2 3-3" /></>,
    hackathon: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m8 10-2 2 2 2M16 10l2 2-2 2M13 9l-2 6" /></>,
    incubate: <><path d="M12 3v18M5 8h14M5 16h14" /><circle cx="12" cy="12" r="10" /></>,
    linkedin: <><path d="M6 9v11M6 5v.01M10 20V9h5a4 4 0 0 1 4 4v7M10 14a5 5 0 0 1 5-5" /></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    phone: <path d="M6.6 2.8 10 6.2 8 9c1.3 2.8 3.2 4.7 6 6l2.8-2 3.4 3.4-1.7 3c-.5.9-1.5 1.4-2.5 1.2C8.9 19.1 4.9 15.1 3.4 8c-.2-1 .3-2 1.2-2.5l2-1.1Z" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    users: <><circle cx="9" cy="8" r="4" /><path d="M2 21a7 7 0 0 1 14 0M16 5a4 4 0 0 1 0 7M17 15a6 6 0 0 1 5 6" /></>,
    chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 1v5M15 1v5M9 18v5M15 18v5M1 9h5M1 15h5M18 9h5M18 15h5M10 10h4v4h-4z" /></>,
  };
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const pillars = [
  { title: "Ideate", icon: "bulb" as IconName, copy: "Find meaningful problems and shape ambitious ideas around them." },
  { title: "Build", icon: "build" as IconName, copy: "Turn concepts into working hardware and software prototypes." },
  { title: "Launch", icon: "launch" as IconName, copy: "Validate, pitch, and take your first steps toward a real venture." },
  { title: "Impact", icon: "impact" as IconName, copy: "Create solutions that move campus, community, and industry forward." },
];

const programs = [
  { title: "Mentorship & Guidance", icon: "mentor" as IconName, copy: "1:1 sessions with faculty mentors, alumni founders, and industry practitioners." },
  { title: "Hands-On Workshops", icon: "workshop" as IconName, copy: "Practical technical and venture-building bootcamps in embedded systems, prototyping, and pitching." },
  { title: "Campus Hackathons", icon: "hackathon" as IconName, copy: "Fast-paced build sprints turning ideas into functional prototypes." },
  { title: "Startup Incubation", icon: "incubate" as IconName, copy: "Early-stage validation, team formation, and support through IIC and campus resources." },
];

const domains = [
  "Disaster Management",
  "Robotics & Automation Systems",
  "Sustainable Energy & Environmental Solutions",
  "Healthcare & Assistive Technology",
];

const faculty = [
  { role: "IIC President / Convener", tag: "Faculty & IIC Advisor" },
  { role: "Faculty Coordinator — E-Cell CIT", tag: "Faculty & IIC Advisor" },
];

const students = [
  { role: "President", tag: "Student Leadership" },
  { role: "Vice President", tag: "Student Leadership" },
  { role: "Technical & Hardware Lead", tag: "Engineering" },
  { role: "Design & Media Lead", tag: "Creative & Communications" },
  { role: "Events & Operations Lead", tag: "Operations" },
  { role: "Outreach & Partnerships Lead", tag: "Partnerships" },
];

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#00E5FF]">{eyebrow}</p>
      <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">{title}</h2>
      {copy && <p className="mt-5 max-w-2xl text-base leading-7 text-[#CBD5E1]">{copy}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [teamTab, setTeamTab] = useState<"faculty" | "students">("faculty");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    const updatePointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("pointermove", updatePointer, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("pointermove", updatePointer);
    };
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main className="min-h-screen bg-[#040E26] text-white">
      <div className="pointer-aura" aria-hidden="true" />
      <div className="fixed left-0 top-0 z-[70] h-[2px] bg-[#00E5FF] shadow-[0_0_14px_#00E5FF]" style={{ width: `${scrollProgress}%` }} />
      <div className="noise-overlay" aria-hidden="true" />
      <header className="sticky top-0 z-50 border-b border-[#00E5FF]/15 bg-[#040E26]/82 backdrop-blur-xl">
        <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
          <button onClick={() => scrollToSection("home")} className="flex shrink-0 items-center gap-2 text-left" aria-label="E-Cell CIT home">
            <img src={ecellLogo} alt="E-Cell CIT Bengaluru" className="h-11 w-11 rounded-full object-cover ring-1 ring-[#00E5FF]/35" />
            <div className="hidden border-l border-white/15 pl-3 sm:block">
              <strong className="font-display block text-sm leading-none tracking-tight">E-CELL CIT</strong>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.16em] text-[#CBD5E1]/70">Bengaluru · IIC</span>
            </div>
            <div className="hidden items-center gap-2 border-l border-white/15 pl-3 xl:flex">
              <span className="grid h-7 w-7 place-items-center border border-[#FFB300]/40 text-[9px] font-bold text-[#FFB300]">CIT</span>
              <span className="grid h-7 w-7 place-items-center border border-[#00E5FF]/40 text-[9px] font-bold text-[#00E5FF]">IIC</span>
            </div>
          </button>

          <div className="hidden items-center gap-8 lg:flex">
            {[
              ["About", "about"],
              ["Programs", "programs"],
              ["ElectroForge", "electroforge"],
              ["Team", "team"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollToSection(id)} className="text-sm font-medium text-[#CBD5E1] transition hover:text-[#00E5FF]">
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href={joinUrl} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-lg bg-[#FFB300] px-5 py-3 text-sm font-bold text-[#040E26] shadow-[0_0_24px_rgba(255,179,0,0.2)] transition hover:-translate-y-0.5 hover:bg-[#ffc233] sm:flex">
              Join E-Cell <Icon name="arrow" className="h-4 w-4" />
            </a>
            <button className="grid h-11 w-11 place-items-center rounded-lg border border-[#00E5FF]/30 lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
              <span className="relative h-4 w-5">
                <span className={`absolute left-0 top-1 block h-px w-5 bg-[#00E5FF] transition ${menuOpen ? "translate-y-1 rotate-45" : ""}`} />
                <span className={`absolute bottom-1 left-0 block h-px w-5 bg-[#00E5FF] transition ${menuOpen ? "-translate-y-1 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="border-t border-[#00E5FF]/15 bg-[#06142E] px-5 py-5 lg:hidden">
            {[
              ["About", "about"],
              ["Programs", "programs"],
              ["ElectroForge", "electroforge"],
              ["Team", "team"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollToSection(id)} className="block w-full border-b border-white/10 py-3 text-left font-medium text-[#CBD5E1]">{label}</button>
            ))}
            <a href={joinUrl} target="_blank" rel="noreferrer" className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFB300] px-5 py-3 font-bold text-[#040E26]">
              Join E-Cell <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        )}
      </header>

      <section id="home" className="circuit-bg relative overflow-hidden px-5 pb-24 pt-16 sm:px-8 lg:px-12 lg:pb-28 lg:pt-24">
        <div className="pointer-events-none absolute left-[-12rem] top-[-8rem] h-[34rem] w-[34rem] rounded-full bg-[#0D3B8E]/35 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-[-10rem] right-[-5rem] h-[30rem] w-[30rem] rounded-full bg-[#0D3B8E]/30 blur-[110px]" />
        <div className="hero-orbit pointer-events-none absolute right-[6%] top-[8%] hidden h-24 w-24 rounded-full border border-[#00E5FF]/20 lg:block">
          <span className="absolute left-1/2 top-[-4px] h-2 w-2 rounded-full bg-[#FFB300] shadow-[0_0_12px_#FFB300]" />
        </div>
        <div data-reveal className="relative mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#00E5FF] backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB300] shadow-[0_0_10px_#FFB300]" />
              Cambridge Institute of Technology • IIC
            </div>
            <h1 className="hero-title font-display max-w-4xl text-[clamp(3.5rem,7vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.06em]">
              Where Campus Ideas{" "}
              <span className="text-gradient">Become Reality</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-[#CBD5E1] sm:text-lg">
              E-Cell CIT Bengaluru is a student-led innovation and entrepreneurship hub empowering engineers to ideate, build working prototypes, and launch real ventures.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={joinUrl} target="_blank" rel="noreferrer" className="group flex items-center justify-center gap-3 rounded-xl bg-[#FFB300] px-6 py-4 font-bold text-[#040E26] shadow-[0_0_35px_rgba(255,179,0,0.18)] transition hover:-translate-y-1 hover:bg-[#ffc233]">
                Join E-Cell CIT <Icon name="arrow" className="h-5 w-5 transition group-hover:translate-x-1" />
              </a>
              <button onClick={() => scrollToSection("electroforge")} className="rounded-xl border border-[#00E5FF]/45 bg-[#00E5FF]/5 px-6 py-4 font-bold text-[#00E5FF] backdrop-blur transition hover:border-[#00E5FF] hover:bg-[#00E5FF]/10">
                Explore ElectroForge ↓
              </button>
            </div>
            <div className="mt-12 flex items-center gap-4 text-xs uppercase tracking-[0.18em] text-[#CBD5E1]/55">
              <span className="h-px w-12 bg-[#00E5FF]/40" />
              Ideate • Build • Launch
            </div>
          </div>

          <div className="lg:col-span-5">
            <article className="event-glow glass-panel tech-card relative overflow-hidden rounded-2xl border border-[#00E5FF]/40 p-1">
              <div className="relative overflow-hidden rounded-[13px] bg-[#06142E]/90">
                <div className="grid sm:grid-cols-[0.72fr_1.28fr] lg:grid-cols-1 xl:grid-cols-[0.72fr_1.28fr]">
                  <div className="relative min-h-48 overflow-hidden">
                    <img src={electroforgePoster} alt="ElectroForge Hardware Hackathon poster" className="absolute inset-0 h-full w-full object-cover object-top" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06142E] via-transparent to-transparent" />
                  </div>
                  <div className="p-5 sm:p-6">
                    <span className="inline-flex rounded-md bg-[#FFB300] px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.17em] text-[#040E26]">Upcoming flagship</span>
                    <h2 className="font-display mt-4 text-2xl font-bold leading-tight tracking-[-0.03em]">
                      ELECTRO<span className="text-[#FFB300]">FORGE</span>
                    </h2>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[#00E5FF]">Hardware Hackathon · 8-HR</p>
                    <div className="mt-5 space-y-2.5 text-sm text-[#CBD5E1]">
                      <div className="flex items-center gap-3"><Icon name="calendar" className="h-4 w-4 text-[#FFB300]" /> Saturday, 12 December 2026</div>
                      <div className="flex items-center gap-3"><Icon name="clock" className="h-4 w-4 text-[#FFB300]" /> Starts at 9:00 AM</div>
                      <div className="flex items-center gap-3"><Icon name="location" className="h-4 w-4 text-[#FFB300]" /> CIT Bengaluru</div>
                    </div>
                  </div>
                </div>
                <div className="border-t border-[#00E5FF]/15 p-5 sm:p-6">
                  <div className="flex flex-wrap gap-2">
                    {["Prize Pool: ₹10,000", "Reg. Fee: ₹500", "Team: 2–4"].map((item) => (
                      <span key={item} className="rounded-md border border-[#00E5FF]/25 bg-[#00E5FF]/5 px-3 py-2 text-[11px] font-semibold text-[#CBD5E1]">{item}</span>
                    ))}
                  </div>
                  <p className="mt-4 text-xs leading-5 text-[#CBD5E1]/70">Exclusively for 1st & 2nd Year Engineering students • Hardware-only prototypes</p>
                  <button onClick={() => scrollToSection("electroforge")} className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-[#FFB300]/60 py-3 text-sm font-bold text-[#FFB300] transition hover:bg-[#FFB300] hover:text-[#040E26]">
                    View Hackathon Details <Icon name="arrow" className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <div className="relative z-10 overflow-hidden border-y border-[#00E5FF]/20 bg-[#00E5FF]/[0.035] py-4">
        <div className="signal-marquee flex min-w-max items-center gap-8 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#CBD5E1]/70">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-8">
              {["CIT INNOVATION NETWORK", "HARDWARE PROTOTYPING", "VENTURE BUILDING", "FOUNDER MINDSET", "8-HOUR BUILD SPRINT", "IMPACT AT CAMPUS"].map((item, index) => (
                <span key={`${copy}-${item}`} className="flex items-center gap-8">
                  <span>{item}</span>
                  <span className={index % 2 === 0 ? "text-[#00E5FF]" : "text-[#FFB300]"}>◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="about" className="relative border-y border-[#00E5FF]/10 bg-[#06142E] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div data-reveal className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#00E5FF]">01 / About & Mission</p>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">Engineering ideas for the real world.</h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#CBD5E1]">
              E-Cell CIT Bengaluru works alongside Cambridge Institute of Technology and the Institution&apos;s Innovation Council (IIC — Ministry of Education Initiative) to bridge classroom engineering with real-world problem solving, startup thinking, and hardware/software execution.
            </p>
            <div className="mt-8 flex items-center gap-4 border-l-2 border-[#FFB300] pl-5">
              <div>
                <strong className="block font-display text-lg">Cambridge Institute of Technology</strong>
                <span className="text-sm text-[#CBD5E1]/65">An Autonomous Institution · Bridge to the Future</span>
              </div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {pillars.map((pillar, index) => (
              <article key={pillar.title} className="glass-panel tech-card group rounded-2xl border border-[#00E5FF]/15 p-6 transition hover:-translate-y-1 hover:border-[#00E5FF]/55">
                <div className="flex items-start justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#00E5FF]/35 bg-[#00E5FF]/8 text-[#00E5FF]">
                    <Icon name={pillar.icon} className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-[10px] text-[#FFB300]">0{index + 1}</span>
                </div>
                <h3 className="font-display mt-7 text-2xl font-bold">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#CBD5E1]/75">{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="programs" className="circuit-bg px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div data-reveal className="mx-auto max-w-[1440px]">
          <SectionHeading eyebrow="02 / What we do" title="Programs built for builders." copy="From the first spark of an idea to a tested prototype and venture path, E-Cell creates the room, guidance, and momentum to keep moving." />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {programs.map((program, index) => (
              <article key={program.title} className="glass-panel tech-card group flex min-h-72 flex-col rounded-2xl border border-white/10 p-6 transition hover:-translate-y-1.5 hover:border-[#00E5FF]/55">
                <div className="flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#0D3B8E]/45 text-[#00E5FF] ring-1 ring-[#00E5FF]/25">
                    <Icon name={program.icon} className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-[10px] text-[#CBD5E1]/40">0{index + 1}</span>
                </div>
                <div className="mt-auto pt-10">
                  <h3 className="font-display text-2xl font-bold">{program.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#CBD5E1]/75">{program.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="electroforge" className="relative overflow-hidden border-y border-[#00E5FF]/10 bg-[#06142E] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute right-[-10rem] top-20 h-96 w-96 rounded-full bg-[#0D3B8E]/30 blur-[100px]" />
        <div className="electro-scan pointer-events-none absolute inset-0" />
        <div data-reveal className="relative mx-auto max-w-[1440px]">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="sticky top-28">
                <p className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFB300]">Flagship Hackathon</p>
                <h2 className="font-display text-5xl font-bold tracking-[-0.05em] sm:text-6xl">ELECTRO<span className="text-[#FFB300]">FORGE</span></h2>
                <p className="mt-3 font-display text-xl font-semibold uppercase tracking-[0.12em] text-[#00E5FF]">8-HR Hardware Hackathon</p>
                <p className="mt-6 leading-7 text-[#CBD5E1]">Think • Ideate • Collaborate • Innovate • Impact</p>
                <div className="poster-frame mt-8 w-full max-w-sm rounded-2xl">
                  <img src={electroforgePoster} alt="Full ElectroForge 2026 event poster" className="w-full rounded-2xl border border-[#00E5FF]/30 shadow-[0_0_40px_rgba(0,229,255,0.12)]" />
                  <span className="poster-scan" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="flex flex-col justify-between gap-6 border-b border-[#00E5FF]/15 pb-8 sm:flex-row sm:items-end">
                <div>
                  <span className="text-sm font-semibold text-[#CBD5E1]/65">Saturday, 12 December 2026</span>
                  <h3 className="font-display mt-2 text-3xl font-bold sm:text-4xl">Four domains. Eight hours. One working prototype.</h3>
                </div>
                <a href={joinUrl} target="_blank" rel="noreferrer" className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FFB300] px-5 py-3.5 font-bold text-[#040E26] transition hover:-translate-y-0.5">
                  Register team <Icon name="arrow" className="h-4 w-4" />
                </a>
              </div>
              <p className="mb-5 mt-9 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#00E5FF]">4 Available Domains</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {domains.map((domain, index) => (
                  <article key={domain} className="tech-card group flex min-h-28 items-center gap-5 rounded-xl border border-[#00E5FF]/20 bg-[#0A2463]/30 p-5 backdrop-blur transition hover:-translate-y-1 hover:border-[#00E5FF] hover:bg-[#00E5FF]/8 hover:shadow-[0_0_24px_rgba(0,229,255,0.1)]">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#00E5FF]/30 font-mono text-xs text-[#FFB300]">0{index + 1}</span>
                    <h4 className="font-display text-lg font-semibold leading-snug">{domain}</h4>
                  </article>
                ))}
              </div>
              <div className="mt-6 rounded-2xl border border-[#FFB300]/25 bg-[#FFB300]/5 p-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFB300]">Rules & Logistics</p>
                <p className="mt-3 leading-7 text-[#CBD5E1]">Bring your own kits, components & laptops • Valid college ID required • Original work built during the 8 hours</p>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="glass-panel rounded-xl border border-white/10 p-5">
                  <span className="text-xs text-[#CBD5E1]/55">Prize Pool</span>
                  <strong className="font-display mt-1 block text-2xl text-[#FFB300]">₹10,000</strong>
                </div>
                <div className="glass-panel rounded-xl border border-white/10 p-5">
                  <span className="text-xs text-[#CBD5E1]/55">Registration</span>
                  <strong className="font-display mt-1 block text-2xl text-[#FFB300]">₹500 / team</strong>
                </div>
                <div className="glass-panel rounded-xl border border-white/10 p-5">
                  <span className="text-xs text-[#CBD5E1]/55">Team Size</span>
                  <strong className="font-display mt-1 block text-2xl text-[#FFB300]">2–4 members</strong>
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#00E5FF]/15 bg-[#040E26]/50 p-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm font-semibold">Event Contacts</span>
                <div className="flex flex-col gap-2 text-sm text-[#CBD5E1] sm:flex-row sm:gap-6">
                  <a href="tel:+917619550431" className="flex items-center gap-2 hover:text-[#00E5FF]"><Icon name="phone" className="h-4 w-4 text-[#00E5FF]" /> Nagaraj (+91 761 955 0431)</a>
                  <a href="tel:+916363172644" className="flex items-center gap-2 hover:text-[#00E5FF]"><Icon name="phone" className="h-4 w-4 text-[#00E5FF]" /> Rishika (+91 63631 72644)</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="team" className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div data-reveal className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="03 / Team & Leadership" title="Led on campus. Built together." copy="A cross-functional student team supported by faculty and IIC advisors." />
            <div className="mb-12 flex w-fit rounded-xl border border-[#00E5FF]/20 bg-[#06142E] p-1">
              <button onClick={() => setTeamTab("faculty")} className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${teamTab === "faculty" ? "bg-[#00E5FF] text-[#040E26]" : "text-[#CBD5E1]"}`}>Faculty & IIC</button>
              <button onClick={() => setTeamTab("students")} className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${teamTab === "students" ? "bg-[#00E5FF] text-[#040E26]" : "text-[#CBD5E1]"}`}>Student Leadership</button>
            </div>
          </div>
          <div className={`grid gap-4 ${teamTab === "faculty" ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {(teamTab === "faculty" ? faculty : students).map((member, index) => (
              <article key={member.role} className="glass-panel tech-card group flex items-center gap-5 rounded-2xl border border-white/10 p-5 transition hover:-translate-y-1 hover:border-[#00E5FF]/45">
                <div className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl border border-[#00E5FF]/25 bg-[#0D3B8E]/30">
                  <div className="h-6 w-6 rotate-45 border border-[#00E5FF]/60" />
                  <span className="absolute font-mono text-[8px] text-[#FFB300]">0{index + 1}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#00E5FF]">{member.tag}</span>
                  <h3 className="font-display mt-1 text-lg font-semibold">{member.role}</h3>
                </div>
                <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label={`LinkedIn for ${member.role}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 text-[#CBD5E1] transition hover:border-[#00E5FF] hover:text-[#00E5FF]">
                  <Icon name="linkedin" className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <div data-reveal className="join-glow glass-panel relative mx-auto max-w-[1440px] overflow-hidden rounded-3xl border border-[#00E5FF]/30 px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
          <div className="absolute inset-0 circuit-bg opacity-40" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-4xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFB300]">Memberships now open</p>
              <h2 className="font-display mt-4 text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-6xl">Turn Ideas Into Impact — Join the Builders</h2>
              <p className="mt-6 max-w-2xl text-base leading-7 text-[#CBD5E1]">We invite 1st, 2nd, and senior-year students across hardware, software, design, and business to apply and build what comes next.</p>
              <a href={joinUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#FFB300] px-6 py-4 font-bold text-[#040E26] shadow-[0_0_30px_rgba(255,179,0,0.2)] transition hover:-translate-y-1">
                Apply via Google Form <Icon name="arrow" className="h-5 w-5" />
              </a>
            </div>
            <a href={joinUrl} target="_blank" rel="noreferrer" className="group mx-auto grid h-48 w-48 place-items-center rounded-2xl border border-[#00E5FF]/35 bg-white p-4 text-center text-[#040E26] transition hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(0,229,255,0.18)] lg:mx-0">
              <div>
                <div className="mx-auto grid h-24 w-24 place-items-center border-2 border-dashed border-[#040E26]/30">
                  <Icon name="chip" className="h-10 w-10 text-[#0D3B8E]" />
                </div>
                <strong className="mt-3 block text-sm">Scan to Join</strong>
                <span className="text-[10px] text-[#040E26]/60">QR Code</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#00E5FF]/15 bg-[#040E26] px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <img src={ecellLogo} alt="" className="h-12 w-12 rounded-full" />
                <div><strong className="font-display block">E-Cell CIT Bengaluru</strong><span className="text-xs text-[#CBD5E1]/55">A Student-Led Innovation Club</span></div>
              </div>
              <p className="mt-5 text-sm leading-6 text-[#CBD5E1]/65">Cambridge Institute of Technology<br />An Autonomous Institution · Bengaluru</p>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#00E5FF]">Quick links</h3>
              <div className="mt-4 grid gap-2 text-sm text-[#CBD5E1]/70">
                {["About", "Programs", "ElectroForge", "Team", "Contact"].map((item) => (
                  <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="w-fit hover:text-white">{item}</button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#00E5FF]">Event contacts</h3>
              <div className="mt-4 space-y-3 text-sm text-[#CBD5E1]/70">
                <a href="tel:+917619550431" className="block hover:text-white">Nagaraj · +91 761 955 0431</a>
                <a href="tel:+916363172644" className="block hover:text-white">Rishika · +91 63631 72644</a>
                <p className="pt-2 text-xs">In association with Institution&apos;s Innovation Council — Ministry of Education Initiative</p>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#00E5FF]">Connect</h3>
              <div className="mt-4 flex gap-3">
                {[["instagram", "Instagram"], ["linkedin", "LinkedIn"], ["mail", "Email"]].map(([icon, label]) => (
                  <a key={label} href={icon === "mail" ? "mailto:ecell@citbengaluru.edu.in" : "#home"} aria-label={label} className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-[#CBD5E1] hover:border-[#00E5FF] hover:text-[#00E5FF]">
                    <Icon name={icon as IconName} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#CBD5E1]/45 sm:flex-row">
            <span>© 2026 E-Cell CIT Bengaluru</span>
            <span className="uppercase tracking-[0.15em]">Think • Ideate • Collaborate • Innovate • Impact</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
