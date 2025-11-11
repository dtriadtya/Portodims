"use client";

// ==============================
// 📁 File path: src/app/page.tsx (main page)
// ✅ Fixed: Completed JSX for BLOG.map rendering to avoid syntax error around an incomplete tag
// ==============================

// ====== Imports (start) ======
import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Github,
  Linkedin,
  Mail,
  PhoneCall,
  Download,
  ExternalLink,
  MapPin,
  Moon,
  Sun,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  Rocket,
  ArrowRight,
  Smartphone,
  Globe,
  Sparkles,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
// ====== Imports (end) ======

// ====== Types & Data (start) ======
type Profile = {
  name: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  socials: { github: string; linkedin: string; website: string };
  resumeUrl: string;
};

type Skill = { name: string; level: number };

type Service = { icon: React.ReactElement; title: string; desc: string };

type Project = { title: string; tags: string[]; blurb: string; link: string };

type Experience = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

type Education = { school: string; degree: string; year: string };

type BlogPost = { title: string; date: string; url: string };

const PROFILE: Profile = {
  name: "Dimas Aditya",
  role: "Software Engineer",
  tagline: "I build reliable, scalable apps with clean code.",
  location: "Jakarta, Indonesia",
  email: "triadtyax1@gmail.com",
  phone: "+62-812-0000-0000",
  socials: {
    github: "https://github.com/yourhandle",
    linkedin: "https://www.linkedin.com/in/yourhandle/",
    website: "https://yourdomain.dev",
  },
  resumeUrl: "/Dimas-Aditya-Resume.pdf",
};

const SKILLS: Skill[] = [
  { name: "TypeScript", level: 90 },
  { name: "React / Next.js", level: 90 },
  { name: "Node.js", level: 85 },
  { name: "Go", level: 70 },
  { name: "Python", level: 80 },
  { name: "PostgreSQL", level: 80 },
  { name: "DevOps (Docker, CI/CD)", level: 75 },
  { name: "Cloud (GCP/AWS)", level: 70 },
];

const SERVICES: Service[] = [
  { icon: <Code2 className="w-6 h-6" />, title: "Web App Development", desc: "Frontend & backend for SPA/SSR, optimized for performance and UX." },
  { icon: <Smartphone className="w-6 h-6" />, title: "Mobile Development", desc: "Crafting performant and intuitive mobile experiences for Android & iOS using modern frameworks like Flutter." },
  { icon: <Globe className="w-6 h-6" />, title: "API & Integrations", desc: "Designing REST/GraphQL APIs, third‑party integrations, auth & billing.." },
];

const PROJECTS: Project[] = [
  { title: "Fleetly – Vehicle IoT Dashboard", tags: ["Next.js", "tRPC", "Postgres", "Tailwind"], blurb: "Real‑time telemetry, geofencing alerts, and route analytics for 2k+ devices.", link: "https://example.com/fleetly" },
  { title: "KantinQ – Smart Ordering", tags: ["React Native", "Node.js", "Redis"], blurb: "Queue‑less mobile ordering with live kitchen status; 30% faster service.", link: "https://example.com/kantinq" },
  { title: "SnapDocs AI – OCR Pipeline", tags: ["Python", "FastAPI", "OpenCV", "GCP"], blurb: "Document scanner with async workers; 92% extraction accuracy.", link: "https://example.com/snapdocs" },
];

const EXPERIENCE: Experience[] = [
  { role: "Senior Software Engineer", company: "Techworks", period: "2023 – Now", points: ["Led migration to micro‑frontends; cut deployment time by 65%.", "Shipped pricing engine handling 40k req/min with <120ms p95."] },
  { role: "Software Developer", company: "Startup XYZ", period: "2020 – 2023", points: ["Built multi‑tenant SaaS with RBAC and subscription billing.", "Introduced testing culture; +220% coverage, fewer regressions."] },
];

const EDUCATION: Education[] = [
  { school: "Universitas Pamulang", degree: "B.Sc. – Informatics", year: "2024" },
];

const BLOG: BlogPost[] = [
  { title: "Optimizing React Server Components in Next 15", date: "Oct 2025", url: "#" },
  { title: "Practical Guide to Event‑Driven Architecture", date: "Aug 2025", url: "#" },
  { title: "tRPC vs GraphQL: When to Choose What", date: "Jun 2025", url: "#" },
];
// ====== Types & Data (end) ======

// ====== UI Helpers (start) ======
const variants = {
  fadeUp: {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.5 },
  },
} as const;

function SectionTitle({ icon, title, subtitle }: { icon: React.ReactElement; title: string; subtitle?: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="p-2 rounded-2xl bg-primary/10">{icon}</div>
      <div>
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight">{title}</h2>
        {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>
    </div>
  );
}

function SkillBar({ name, level }: Skill) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1"><span>{name}</span><span>{level}%</span></div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div className="h-full bg-primary" style={{ width: `${level}%` }} />
      </div>
    </div>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <a href={to} className="text-sm md:text-base hover:underline underline-offset-4">{children}</a>
  );
}
// ====== UI Helpers (end) ======

// ====== Theme Setup (start) ======
function ThemeVars() {
  return (
    <style>{":root { --background: 0 0% 100%; --foreground: 222.2 47.4% 11.2%; --muted: 210 40% 96.1%; --muted-foreground: 215.4 16.3% 46.9%; --popover: 0 0% 100%; --popover-foreground: 222.2 47.4% 11.2%; --card: 0 0% 100%; --card-foreground: 222.2 47.4% 11.2%; --border: 214.3 31.8% 91.4%; --input: 214.3 31.8% 91.4%; --primary: 221.2 83.2% 53.3%; --primary-foreground: 210 40% 98%; --secondary: 210 40% 96.1%; --secondary-foreground: 222.2 47.4% 11.2%; --accent: 210 40% 96.1%; --accent-foreground: 222.2 47.4% 11.2%; --destructive: 0 84.2% 60.2%; --destructive-foreground: 210 40% 98%; --ring: 221.2 83.2% 53.3%; --radius: 0.75rem; } .dark { --background: 222.2 84% 4.9%; --foreground: 210 40% 98%; --muted: 217.2 32.6% 17.5%; --muted-foreground: 215 20.2% 65.1%; --popover: 222.2 84% 4.9%; --popover-foreground: 210 40% 98%; --card: 222.2 84% 4.9%; --card-foreground: 210 40% 98%; --border: 217.2 32.6% 17.5%; --input: 217.2 32.6% 17.5%; --primary: 217.2 91.2% 59.8%; --primary-foreground: 222.2 47.4% 11.2%; --secondary: 217.2 32.6% 17.5%; --secondary-foreground: 210 40% 98%; --accent: 217.2 32.6% 17.5%; --accent-foreground: 210 40% 98%; --destructive: 0 62.8% 30.6%; --destructive-foreground: 210 40% 98%; --ring: 224.3 76.3% 48%; }"}</style>
  );
}

function getInitialTheme() {
  if (typeof window === "undefined") return true;
  const stored = window.localStorage.getItem("theme");
  if (stored === "dark") return true;
  if (stored === "light") return false;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
}
// ====== Theme Setup (end) ======

// ====== Subcomponents (start) ======
function Navbar({ resumeUrl, dark, onToggle }: { resumeUrl: string; dark: boolean; onToggle: () => void }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#home" className="font-semibold flex items-center gap-2">
          <Sparkles className="w-5 h-5" /> Dimas.dev
        </a>
        <nav className="hidden md:flex gap-6 items-center">
          <NavLink to="#about">About</NavLink>
          <NavLink to="#skills">Skills</NavLink>
          <NavLink to="#projects">Projects</NavLink>
          <NavLink to="#experience">Experience</NavLink>
          <NavLink to="#blog">Blog</NavLink>
          <NavLink to="#contact">Contact</NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={onToggle} aria-label="Toggle theme" aria-pressed={dark}>
            {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
          <a href={resumeUrl} className="hidden md:inline-flex">
            <Button>
              <Download className="w-4 h-4 mr-2" />Resume
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero({ profile }: { profile: Profile }) {
  return (
    <section id="home" className="max-w-6xl mx-auto px-4 py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <motion.div {...variants.fadeUp}>
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs mb-4">
            <Rocket className="w-3.5 h-3.5" /> Available for freelance & remote roles
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Hi, I’m {profile.name}. <span className="text-primary">{profile.role}</span>
          </h1>
          <p className="mt-4 text-muted-foreground md:text-lg">{profile.tagline}</p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href="#projects"><Button>View Projects <ArrowRight className="w-4 h-4 ml-2"/></Button></a>
            <a href={profile.resumeUrl}><Button variant="outline"><Download className="w-4 h-4 mr-2"/>Download CV</Button></a>
          </div>
          <div className="flex gap-4 mt-6 text-muted-foreground">
            <a href={profile.socials.github} className="hover:text-foreground"><Github /></a>
            <a href={profile.socials.linkedin} className="hover:text-foreground"><Linkedin /></a>
            <a href={`mailto:${profile.email}`} className="hover:text-foreground"><Mail /></a>
          </div>
          <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4"/> {profile.location}
          </div>
        </motion.div>

        <motion.div {...variants.fadeUp} className="relative">
          <div className="relative w-full aspect-square">
            <Image
              src="/IMG_1588.JPG"
              alt={`${profile.name} portrait`}
              fill
              priority
              className="rounded-3xl object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <Card className="group">
      <CardHeader><CardTitle className="text-lg">{p.title}</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{p.blurb}</p>
        <div className="flex flex-wrap gap-2">
          {p.tags.map((t) => (<Badge key={`${p.title}-${t}`} variant="secondary">{t}</Badge>))}
        </div>
        <a href={p.link} className="inline-flex items-center gap-2 text-sm hover:underline">Visit <ExternalLink className="w-4 h-4"/></a>
      </CardContent>
    </Card>
  );
}
// ====== Subcomponents (end) ======

// ====== Main Page Component (start) ======
export default function Portfolio() {
  const [dark, setDark] = useState(getInitialTheme());
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    try { window.localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  }, [dark, mounted]);

  const filteredProjects = useMemo(() => {
    if (!query) return PROJECTS;
    const q = query.toLowerCase();
    return PROJECTS.filter((p) => [p.title, p.blurb, ...(p.tags || [])].join(" ").toLowerCase().includes(q));
  }, [query]);

  if (!mounted) return null;

  return (
    <>
      <ThemeVars />
      <div className="min-h-screen bg-background text-foreground">
        {/* ===== Navbar (start) ===== */}
        <Navbar resumeUrl={PROFILE.resumeUrl} dark={dark} onToggle={() => setDark((v) => !v)} />
        {/* ===== Navbar (end) ===== */}

        {/* ===== Hero Section (start) ===== */}
        <Hero profile={PROFILE} />
        {/* ===== Hero Section (end) ===== */}

        {/* ===== About & Services Section (start) ===== */}
        <section id="about" className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <SectionTitle icon={<BriefcaseBusiness/>} title="About me" subtitle="Who I am & what I do" />
              <Card>
                <CardContent className="p-6 space-y-4">
                  <p>I’m a software developer focused on building robust web apps end‑to‑end. I love clean architecture, readable tests, and solving real problems with thoughtful UX.</p>
                  <p>My toolbox includes TypeScript, React/Next.js, Node.js, and Postgres—plus DevOps basics to ship with confidence. Recently, I’ve been exploring edge runtimes and AI‑assisted workflows.</p>
                </CardContent>
              </Card>
            </div>
            <div>
              <SectionTitle icon={<Code2/>} title="Services" subtitle="How I can help" />
              <div className="grid gap-4">
                {SERVICES.map((s, i) => (
                  <Card key={i}>
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3">
                        <div className="mt-1">{s.icon}</div>
                        <div>
                          <div className="font-medium">{s.title}</div>
                          <div className="text-sm text-muted-foreground">{s.desc}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* ===== About & Services Section (end) ===== */}

        {/* ===== Projects Section (start) ===== */}
        <section id="projects" className="max-w-6xl mx-auto px-4 py-12">
          <div className="flex items-end justify-between gap-4 mb-6">
            <SectionTitle icon={<Rocket/>} title="Projects" subtitle="Selected work" />
            <div className="w-full max-w-xs">
              <Input placeholder="Filter projects…" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {filteredProjects.map((p) => (<ProjectCard key={p.title} p={p} />))}
          </div>
        </section>
        {/* ===== Projects Section (end) ===== */}

        {/* ===== Skills Section (start) ===== */}
        <section id="skills" className="max-w-6xl mx-auto px-4 py-12">
          <SectionTitle icon={<GraduationCap/>} title="Skills" subtitle="A quick overview" />
          <div className="grid md:grid-cols-2 gap-6">
            {SKILLS.map((s) => (
              <Card key={s.name}>
                <CardContent className="p-5">
                  <SkillBar name={s.name} level={s.level} />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        {/* ===== Skills Section (end) ===== */}

        {/* ===== Experience Section (start) ===== */}
        <section id="experience" className="max-w-6xl mx-auto px-4 py-12">
          <SectionTitle icon={<BriefcaseBusiness/>} title="Experience" subtitle="Career timeline" />
          <div className="grid md:grid-cols-2 gap-6">
            {EXPERIENCE.map((e, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <CardTitle>{e.role} · <span className="text-muted-foreground font-normal">{e.company}</span></CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 space-y-3">
                  <div className="text-sm text-muted-foreground">{e.period}</div>
                  <ul className="list-disc pl-5 space-y-2">
                    {e.points.map((pt, i) => (<li key={i}>{pt}</li>))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        {/* ===== Experience Section (end) ===== */}

        {/* ===== Education & Blog Section (start) ===== */}
        <section id="blog" className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <SectionTitle icon={<GraduationCap/>} title="Education" />
              <Card>
                <CardContent className="p-6 space-y-3">
                  {EDUCATION.map((ed, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{ed.school}</div>
                        <div className="text-sm text-muted-foreground">{ed.degree}</div>
                      </div>
                      <div className="text-sm">{ed.year}</div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
            <div>
              <SectionTitle icon={<Sparkles/>} title="Latest writing" />
              <div className="grid gap-4">
                {BLOG.map((b, i) => (
                  <Card key={i}>
                    <CardContent className="p-5 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-medium">{b.title}</div>
                        <div className="text-sm text-muted-foreground">{b.date}</div>
                      </div>
                      <a href={b.url}><Button variant="outline" size="sm">Read</Button></a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* ===== Education & Blog Section (end) ===== */}

        {/* ===== Contact Section (start) ===== */}
        <section id="contact" className="max-w-6xl mx-auto px-4 py-12">
          <SectionTitle icon={<Mail/>} title="Contact" subtitle="Let’s build something together" />
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input placeholder="Your name" />
                  <Input placeholder="Email" type="email" />
                </div>
                <Input placeholder="Subject" />
                <Textarea placeholder="Message" rows={5} />
                <Button className="inline-flex items-center"><Send className="w-4 h-4 mr-2"/>Send</Button>
                <p className="text-xs text-muted-foreground">This demo form isn’t wired to a backend. Replace with Formspree, Resend, or your API.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3"><Mail className="w-4 h-4"/> {PROFILE.email}</div>
                <div className="flex items-center gap-3"><PhoneCall className="w-4 h-4"/> {PROFILE.phone}</div>
                <div className="flex items-center gap-3"><MapPin className="w-4 h-4"/> {PROFILE.location}</div>
                <div className="flex gap-3 pt-2">
                  <a href={PROFILE.socials.github}><Button variant="outline" size="sm"><Github className="w-4 h-4 mr-2"/>GitHub</Button></a>
                  <a href={PROFILE.socials.linkedin}><Button variant="outline" size="sm"><Linkedin className="w-4 h-4 mr-2"/>LinkedIn</Button></a>
                  <a href={PROFILE.socials.website}><Button variant="outline" size="sm"><Globe className="w-4 h-4 mr-2"/>Website</Button></a>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
        {/* ===== Contact Section (end) ===== */}

        {/* ===== Footer (start) ===== */}
        <footer className="border-t">
          <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-2">
            <div>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</div>
            <div className="flex items-center gap-4"><a href="#home" className="hover:underline">Back to top</a></div>
          </div>
        </footer>
        {/* ===== Footer (end) ===== */}
      </div>
    </>
  );
}
// ====== Main Page Component (end) ======
