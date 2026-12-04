import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Copy, Check } from "lucide-react";
import {
  ArrowRight, ArrowUpRight, Award, BarChart3, BriefcaseBusiness, Database, Download,
  Github, GraduationCap, Linkedin, Mail, Target, Lightbulb, CheckCircle2, Info, Menu, Phone, Sparkles, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/portrait.webp.asset.json";
import portfolioPdf from "@/assets/portfolio.pdf.asset.json";
import resume from "@/assets/resume.pdf.asset.json";
import { profile, skillGroups, experience, projects, certifications, simulations, education } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ranadheer Renjarla — Data Analyst | Business Intelligence" },
      { name: "description", content: "Entry-level Data Analyst turning data into clear business insights with SQL, Python, Excel, Power BI and Tableau." },
      { property: "og:title", content: "Ranadheer Renjarla — Data Analyst | BI" },
      { property: "og:description", content: "Projects, skills and credentials of Ranadheer Renjarla, Data Analyst." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["About", "about"], ["Skills", "skills"], ["Experience", "experience"], ["Projects", "projects"],
  ["Credentials", "credentials"], ["Education", "education"], ["Contact", "contact"],
] as const;

function Section({ id, num, title, children }: { id: string; num: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="portfolio-section">
      <div className="section-heading">
        <span className="font-display text-sm font-bold text-primary">{num}</span>
        <h2 className="text-foreground">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground">{children}</span>;
}

function Index() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("ecommerce");
  const year = 2026;
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  };

  return (
    <div id="top" className="min-h-screen bg-background font-sans text-foreground antialiased">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-display text-lg font-semibold tracking-tight" aria-label="Back to top">
            Ranadheer<span className="text-primary">.</span>
          </a>
          <nav className="hidden gap-7 lg:flex" aria-label="Main">
            {nav.map(([l, id]) => (
              <a key={id} href={`#${id}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{l}</a>
            ))}
          </nav>
          <a href={`mailto:${profile.email}`} className="hidden rounded-md bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground lg:inline-flex">
            Hire me
          </a>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav className="flex flex-col gap-1 border-t border-border px-6 py-4 lg:hidden" aria-label="Mobile">
            {nav.map(([l, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-2 text-muted-foreground hover:text-foreground">{l}</a>
            ))}
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="portfolio-hero" aria-labelledby="portfolio-name">
          <div className="hero-intro"><div>
          <p className="hero-kicker">Available for entry-level Data Analyst / BI roles</p>
          <h1 id="portfolio-name" className="hero-name mt-6">Ranadheer<br /><span className="text-primary">Renjarla.</span></h1>
          </div><div className="hero-photo"><img src={portrait.url} alt="Ranadheer Renjarla in a navy suit" fetchPriority="high" width="900" height="900" /><span className="photo-caption">Data Analyst · Business Intelligence</span></div></div>
          <div className="hero-bottom">
            <div>
              <p className="hero-role">Data Analyst.<br />Business-minded problem solver.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild variant="editorial" size="lg"><a href="#projects">Explore my work <ArrowUpRight /></a></Button>
                <Button asChild variant="outline" size="lg"><a href="#contact">Let's connect</a></Button>
              </div>
            </div>
            <div>
              <p className="text-base leading-relaxed text-muted-foreground">Turning data into clear, actionable business insights. Computer Science graduate with hands-on experience in SQL, Python, Excel, Power BI and Tableau.</p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
                <Button asChild variant="link" className="px-0"><a href={resume.url} download="Ranadheer_Renjarla_Resume.pdf"><Download /> Resume</a></Button>
                <Button asChild variant="link" className="px-0"><a href={portfolioPdf.url} download="Ranadheer_Renjarla_Portfolio.pdf"><Download /> Portfolio PDF</a></Button>
                <Button asChild variant="link" className="px-0"><a href={profile.github} target="_blank" rel="noopener noreferrer"><Github /> GitHub <ArrowUpRight /></a></Button>
              </div>
            </div>
          </div>
          <div className="hero-index">
            <div><strong>{projects.length.toString().padStart(2, '0')}</strong><span>Project case studies</span></div>
            <div><strong>{certifications.length.toString().padStart(2, '0')}</strong><span>Certifications</span></div>
            <div><strong>{simulations.length.toString().padStart(2, '0')}</strong><span>Job simulations</span></div>
          </div>
        </section>

        <Section id="about" num="01" title="About me">
          <div className="reveal grid gap-10 md:grid-cols-[2fr_1fr]">
            <p className="text-xl leading-relaxed text-foreground/90">
              I'm a Computer Science graduate who enjoys solving business problems with data. I clean and prepare messy datasets, explore them to find what really drives the numbers, and turn the results into dashboards people can act on. Through internship work, Forage job simulations and personal projects, I've practised SQL, Python, Excel, Power BI and Tableau end to end. I'm now looking for an entry-level Data Analyst or Business Intelligence role where I can keep learning and add value quickly.
            </p>
            <ul className="space-y-4 text-sm">
              <li><a href={profile.github} target="_blank" rel="noreferrer" className="flex items-start gap-3 break-all hover:text-primary"><Github className="h-4 w-4 text-primary" />github.com/{profile.githubHandle}</a></li>
              <li className="flex items-center gap-3"><GraduationCap className="h-4 w-4 text-primary" />B.Tech Computer Science, 2024</li>
              <li className="flex items-center gap-3"><BriefcaseBusiness className="h-4 w-4 text-primary" />Fresher · Internship experience</li>
            </ul>
          </div>
        </Section>

        <Section id="skills" num="02" title="Technical skills">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g) => (
              <div key={g.title} className={`reveal rounded-lg border border-border bg-card p-6 transition-transform hover:border-primary/40 ${g.title === "Analytics Methods" ? "lg:col-span-2" : ""}`}>
                <Database className="h-5 w-5 text-primary" />
                <h3 className="mt-4 text-lg font-bold">{g.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">{g.items.map((i) => <Chip key={i}>{i}</Chip>)}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" num="03" title="Experience">
          <article className="reveal border-l-2 border-primary pl-6 md:pl-8">
            <div className="flex flex-col justify-between gap-2 md:flex-row md:items-start">
              <div>
                <h3 className="text-2xl font-bold">{experience.company}</h3>
                <p className="mt-1 text-muted-foreground">{experience.title}</p>
              </div>
              <span className="shrink-0 rounded-full bg-secondary px-4 py-1.5 text-sm font-medium">{experience.period}</span>
            </div>
            <ul className="mt-6 space-y-3">
              {experience.points.map((p) => (
                <li key={p} className="flex gap-3 text-foreground/90"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-glow" />{p}</li>
              ))}
            </ul>
            <div className="mt-6 flex gap-2">{experience.tools.map((t) => <Chip key={t}>{t}</Chip>)}</div>
          </article>
        </Section>

        <Section id="projects" num="04" title="Featured projects">
          <div className="reveal grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
            <div role="tablist" aria-label="Projects" className="flex gap-3 overflow-x-auto pb-2 lg:sticky lg:top-24 lg:flex-col lg:self-start lg:overflow-visible">
              {projects.map((p, idx) => (
                <Button variant="project" key={p.id} role="tab" aria-selected={active === p.id} onClick={() => setActive(p.id)}
                  className={`min-w-[240px] p-5 text-left lg:min-w-0 ${active === p.id ? "border-primary bg-secondary" : ""}`}>
                  <p className={`text-xs text-muted-foreground`}>0{idx + 1} · {p.context}</p>
                  <p className="mt-2 font-display text-lg font-semibold leading-snug">{p.title}</p>
                </Button>
              ))}
            </div>
            {projects.filter((p) => p.id === active).map((p) => (
              <article key={p.id} role="tabpanel" className="case-detail">
                <p className="text-sm font-medium text-primary">{p.tag}</p>
                <h3 className="mt-2 text-3xl font-semibold md:text-4xl">{p.title}</h3>
                <p className="mt-4 text-lg text-muted-foreground">{p.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">{p.tools.map((t) => <Chip key={t}>{t}</Chip>)}</div>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                  <div className="border-t border-border pt-5">
                    <p className="flex items-center gap-2 text-sm font-semibold"><Target className="h-4 w-4 text-primary" /> The challenge</p>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/85">{p.challenge}</p>
                  </div>
                  <div className="border-t border-border pt-5">
                    <p className="flex items-center gap-2 text-sm font-semibold"><Database className="h-4 w-4 text-primary" /> Data & scope</p>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/85">{p.data}</p>
                  </div>
                </div>

                <h4 className="mt-10 text-xl font-semibold">Key decisions</h4>
                <ol className="mt-4 space-y-3">
                  {p.decisions.map((d, i) => (
                    <li key={d} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                      <span className="font-display text-lg font-semibold text-primary">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-foreground/85">{d}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-10 border-l-2 border-primary bg-secondary p-6">
                  <h4 className="text-xl font-semibold">Results</h4>
                  <ul className="mt-4 space-y-3">
                    {p.results.map((r) => (
                      <li key={r} className="flex gap-3 text-foreground/85"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{r}</li>
                    ))}
                  </ul>
                  {p.note && <p className="mt-5 flex gap-2 text-xs text-muted-foreground"><Info className="h-4 w-4 shrink-0" />{p.note}</p>}
                </div>

                <p className="mt-8 flex gap-3 text-foreground/85"><Lightbulb className="h-5 w-5 shrink-0 text-primary" /><span><strong className="font-semibold">What I learned: </strong>{p.learned}</span></p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="credentials" num="05" title="Certifications & simulations">
          <div className="grid gap-5 md:grid-cols-3">
            {certifications.map((c) => (
              <div key={c.name} className="reveal rounded-lg border border-border bg-card p-6">
                <Award className="h-5 w-5 text-primary" />
                <h3 className="mt-4 font-bold">{c.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.issuer} · {c.year}</p>
              </div>
            ))}
          </div>
          <h3 className="reveal mt-14 mb-6 flex items-center gap-2 text-xl font-bold"><Sparkles className="h-5 w-5 text-primary" /> Awards & job simulations</h3>
          <div className="grid gap-5 md:grid-cols-2">
            {simulations.map((s) => (
              <div key={s.name} className="reveal rounded-lg border border-border bg-card p-7">
                <p className="text-sm text-primary">{s.meta}</p>
                <h4 className="mt-2 text-lg font-bold">{s.name}</h4>
                <ul className="mt-4 space-y-2 text-sm text-foreground/90">
                  {s.points.map((p) => <li key={p} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-glow" />{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" num="06" title="Education">
          <ol className="relative space-y-8 border-l border-border pl-8">
            {education.map((e) => (
              <li key={e.degree} className="reveal relative">
                <span className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full border-4 border-background bg-primary" />
                <div className="flex flex-col justify-between gap-1 md:flex-row">
                  <h3 className="text-xl font-bold">{e.degree}</h3>
                  <span className="text-sm text-muted-foreground">{e.period}</span>
                </div>
                <p className="mt-1 text-muted-foreground">{e.school}</p>
                <p className="mt-2 text-sm font-semibold text-primary">{e.score}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" num="07" title="Let's work together">
          <div className="contact-band">
            <p className="max-w-2xl text-2xl font-semibold leading-snug md:text-3xl">
              Hiring for a Data Analyst or BI role? I'd love to talk about how I can help your team make better decisions with data.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
                { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
                { icon: Linkedin, label: "LinkedIn", value: "renjarlaranadheer", href: profile.linkedin },
                { icon: Github, label: "GitHub", value: profile.githubHandle, href: profile.github },
              ].map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} target={label === "LinkedIn" || label === "GitHub" ? "_blank" : undefined} rel="noreferrer"
                  aria-label={`${label}: ${value}`}
                  className="contact-link group hover:text-primary">
                  <div className="flex items-center justify-between"><Icon className="h-5 w-5" /><ArrowUpRight className="h-4 w-4 opacity-60 group-hover:opacity-100" /></div>
                  <p className="mt-4 text-xs uppercase tracking-widest opacity-80">{label}</p>
                  <p className="mt-1 font-semibold">{value}</p>
                </a>
              ))}
            </div>
            <Button variant="outline" onClick={copyEmail} className="mt-6 h-auto whitespace-normal py-3 text-left">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? "Email copied" : `Copy email: ${profile.email}`}
            </Button>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row">
          <p>© {year} {profile.name} · {profile.role}</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href={`mailto:${profile.email}`} className="hover:text-foreground">Email</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a>
            <a href="#top" className="hover:text-foreground">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
