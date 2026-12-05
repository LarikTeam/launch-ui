"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  GitBranch,
  Layers3,
  Mail,
  MessageSquareText,
  RefreshCw,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";

const emailLink =
  "mailto:hello@nahmaa.com?subject=Let%27s%20improve%20a%20workflow";

const services = [
  {
    icon: Workflow,
    number: "01",
    title: "Workflow automation",
    description:
      "Connect the steps your team repeats every day—from lead capture and follow-up to handoffs, reporting, and operations.",
    examples: ["Lead routing", "Follow-up sequences", "Internal operations"],
  },
  {
    icon: GitBranch,
    number: "02",
    title: "Systems integration",
    description:
      "Make your existing tools share the right information, so your team spends less time copying, checking, and chasing data.",
    examples: ["CRM synchronisation", "Forms and inboxes", "API connections"],
  },
  {
    icon: Bot,
    number: "03",
    title: "AI-assisted workflows",
    description:
      "Use AI where it adds practical value: sorting enquiries, extracting information, preparing summaries, and supporting human decisions.",
    examples: ["Enquiry classification", "Document extraction", "Human-reviewed AI"],
  },
];

const steps = [
  {
    number: "01",
    title: "Map the friction",
    description:
      "We look at how work moves today, which tools are involved, and where delays or manual effort build up.",
  },
  {
    number: "02",
    title: "Design the right flow",
    description:
      "We shape a focused solution around your existing process—with clear rules, sensible exceptions, and visibility.",
  },
  {
    number: "03",
    title: "Test, launch, refine",
    description:
      "We test real scenarios, launch carefully, and improve the workflow as your needs evolve.",
  },
];

const faqs = [
  {
    question: "Do we need to replace the tools we already use?",
    answer:
      "Usually not. The first step is understanding your current stack. We aim to connect and improve the tools you already rely on before suggesting anything new.",
  },
  {
    question: "What kinds of businesses do you work with?",
    answer:
      "We are particularly interested in marketing agencies and service businesses with recurring lead handling, client delivery, reporting, or internal admin processes.",
  },
  {
    question: "Can AI make decisions in these workflows?",
    answer:
      "AI can help classify, extract, summarise, and prepare information. For important decisions, we design human review and clear fallback paths rather than treating AI output as automatically correct.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send us a short description of one repetitive or frustrating process. We can discuss the current steps, the tools involved, and whether automation is a sensible fit.",
  },
];

function BrandMark() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-300/25 bg-blue-400/10 text-blue-200">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
        <path d="M5 18V6l14 12V6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
      <span className="h-px w-7 bg-blue-400/70" />
      {children}
    </div>
  );
}

function WorkflowPreview() {
  const nodes = [
    { icon: MessageSquareText, title: "New enquiry", detail: "Website form submitted", tone: "neutral" },
    { icon: Zap, title: "Qualify & route", detail: "Check details and intent", tone: "blue" },
    { icon: Layers3, title: "Update CRM", detail: "Create or update contact", tone: "neutral" },
    { icon: Mail, title: "Notify the team", detail: "Send context and next step", tone: "neutral" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[550px]">
      <div className="absolute -inset-8 rounded-[2rem] bg-blue-500/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c1729]/95 p-5 shadow-2xl shadow-black/30 sm:p-6">
        <div className="mb-6 flex items-center justify-between border-b border-white/[0.08] pb-4">
          <div>
            <p className="text-sm font-semibold text-white">A smoother lead handoff</p>
            <p className="mt-1 text-xs text-slate-400">An illustrative workflow</p>
          </div>
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium text-emerald-300">
            Example flow
          </span>
        </div>
        <div className="space-y-2">
          {nodes.map((node, index) => {
            const Icon = node.icon;
            return (
              <div key={node.title}>
                <div className={`flex items-center gap-3 rounded-xl border px-3.5 py-3.5 ${node.tone === "blue" ? "border-blue-400/30 bg-blue-400/[0.09]" : "border-white/[0.08] bg-white/[0.025]"}`}>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${node.tone === "blue" ? "bg-blue-400/15 text-blue-200" : "bg-white/[0.06] text-slate-300"}`}>
                    <Icon size={17} strokeWidth={1.7} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-white">{node.title}</span>
                    <span className="mt-0.5 block text-xs text-slate-400">{node.detail}</span>
                  </span>
                  <Check size={16} className="text-emerald-400" />
                </div>
                {index !== nodes.length - 1 && (
                  <div className="flex h-5 items-center pl-8">
                    <span className="h-full border-l border-dashed border-blue-300/30" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-5 flex items-center gap-2 rounded-lg bg-white/[0.035] px-3 py-2.5 text-xs text-slate-400">
          <ShieldCheck size={15} className="text-blue-300" />
          Add checks, alerts, and human review where they matter.
        </div>
      </div>
      <div className="absolute -bottom-5 -left-5 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#101d31] px-4 py-3 shadow-xl sm:flex">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-400/10 text-blue-200"><RefreshCw size={15} /></span>
        <span><span className="block text-xs font-semibold text-white">Connected systems</span><span className="block text-[10px] text-slate-400">One clearer process</span></span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07101f] text-white selection:bg-blue-400/30 selection:text-white">
      <div className="pointer-events-none fixed inset-0 -z-0 opacity-[0.16]" aria-hidden="true" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.12) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "linear-gradient(to bottom, black, transparent 65%)" }} />

      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#07101f]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="Nahmaa home">
            <BrandMark />
            <span className="text-[17px] font-semibold tracking-[0.16em]">NAHMAA</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            <a href="#services" className="text-sm text-slate-300 transition hover:text-white">What we do</a>
            <a href="#process" className="text-sm text-slate-300 transition hover:text-white">How we work</a>
            <a href="#faq" className="text-sm text-slate-300 transition hover:text-white">FAQs</a>
          </nav>
          <div className="flex items-center gap-3">
          <details className="relative md:hidden">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-white/15 text-slate-200" aria-label="Open navigation">
              <span className="text-lg leading-none">☰</span>
            </summary>
            <nav className="absolute right-0 top-12 grid min-w-44 gap-1 rounded-xl border border-white/10 bg-[#0c1729] p-2 shadow-2xl" aria-label="Mobile navigation">
              <a href="#services" className="rounded-lg px-3 py-2.5 text-sm text-slate-200 hover:bg-white/[0.06]">What we do</a>
              <a href="#process" className="rounded-lg px-3 py-2.5 text-sm text-slate-200 hover:bg-white/[0.06]">How we work</a>
              <a href="#faq" className="rounded-lg px-3 py-2.5 text-sm text-slate-200 hover:bg-white/[0.06]">FAQs</a>
            </nav>
          </details>
          <a href={emailLink} className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-400">
            Let&apos;s talk <ArrowUpRight size={16} />
          </a>
          </div>
        </div>
      </header>

      <section id="home" className="relative z-10">
        <div className="absolute -right-48 top-0 h-[520px] w-[520px] rounded-full bg-blue-600/[0.13] blur-[130px]" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-24 pt-20 sm:px-8 sm:pt-28 lg:grid-cols-[1.02fr_.98fr] lg:gap-12 lg:pb-32 lg:pt-32">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/[0.07] px-3.5 py-2 text-[11px] font-semibold tracking-[0.16em] text-blue-200">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />
              AUTOMATION FOR MARKETING &amp; SERVICE TEAMS
            </div>
            <h1 className="text-[clamp(2.8rem,6vw,5.35rem)] font-semibold leading-[1.04] tracking-[-0.055em] text-white">
              Keep client work moving. <span className="text-blue-300">Let repetitive work run itself.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              We help marketing agencies connect the tools behind lead capture, client onboarding, reporting, and delivery—so your team spends less time chasing updates and more time doing work clients value.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={emailLink} className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-950/30 transition hover:-translate-y-0.5 hover:bg-blue-400">
                Talk through a workflow <ArrowRight size={17} />
              </a>
              <a href="#services" className="inline-flex items-center justify-center rounded-lg border border-white/15 px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/[0.04]">
                Explore what we do
              </a>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-2"><Check size={14} className="text-blue-300" /> Built around your agency&apos;s existing tools</span>
              <span className="inline-flex items-center gap-2"><Check size={14} className="text-blue-300" /> Practical, carefully tested workflows</span>
            </div>
          </div>
          <div className="relative z-10 lg:pl-3">
            <WorkflowPreview />
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-white/[0.07] bg-white/[0.018]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-7 sm:grid-cols-3 sm:px-8">
          {[
            ["Less manual handling", "Reduce repetitive copy-and-paste work."],
            ["Clearer handoffs", "Get the right information to the right person."],
            ["More reliable follow-through", "Build repeatable steps into everyday operations."],
          ].map(([title, detail]) => (
            <div key={title} className="flex gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-300/15 bg-blue-300/[0.06] text-blue-200"><Check size={15} /></span>
              <div><p className="text-sm font-semibold text-white">{title}</p><p className="mt-1 text-xs leading-5 text-slate-400">{detail}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="relative z-10 scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <SectionLabel>What we do</SectionLabel>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">Make your agency systems work like a team.</h2>
            <p className="mt-5 text-base leading-7 text-slate-400">We focus on the gaps between the tools you already use—and the repetitive tasks that quietly consume your team&apos;s time.</p>
          </div>
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.number} className="group rounded-2xl border border-white/[0.09] bg-[#0c1729]/75 p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-300/25 hover:bg-[#101e34]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-300/15 bg-blue-300/[0.07] text-blue-200"><Icon size={20} strokeWidth={1.7} /></span>
                    <span className="text-xs font-medium tracking-[0.16em] text-slate-600">{service.number}</span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-3 min-h-[104px] text-sm leading-7 text-slate-400">{service.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.examples.map((example) => <span key={example} className="rounded-full border border-white/[0.09] px-3 py-1.5 text-[11px] text-slate-300">{example}</span>)}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-white/[0.07] bg-[#0a1526] px-5 py-24 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionLabel>Where it helps</SectionLabel>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">The small bottlenecks add up.</h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-400">A process doesn&apos;t need to be complicated to deserve improvement. Often, the biggest opportunity is a series of small manual steps happening dozens of times a week.</p>
            <a href={emailLink} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-blue-200">Find a better way to work <ArrowUpRight size={16} /></a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              [Clock3, "Slow lead response", "Enquiries wait while someone checks inboxes, sheets, and CRM records."],
              [RefreshCw, "Repeated data entry", "The same details are copied between forms, spreadsheets, and platforms."],
              [MessageSquareText, "Missed handoffs", "Important context gets lost between sales, delivery, and operations."],
              [CircleHelp, "Unclear reporting", "People spend time collecting updates instead of acting on them."],
            ].map(([Icon, title, detail]) => {
              const ItemIcon = Icon as typeof Clock3;
              return <div key={title as string} className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5"><ItemIcon size={18} className="text-blue-300" /><h3 className="mt-4 text-sm font-semibold text-white">{title as string}</h3><p className="mt-2 text-xs leading-6 text-slate-400">{detail as string}</p></div>;
            })}
          </div>
        </div>
      </section>

      <section id="process" className="relative z-10 scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <SectionLabel>How we work</SectionLabel>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Clear thinking first. Useful automation second.</h2>
            <p className="mt-5 text-base leading-7 text-slate-400">The goal isn&apos;t to automate everything. It&apos;s to make the right parts of your operation simpler and more dependable.</p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
            {steps.map((step) => (
              <div key={step.number} className="border-t border-blue-300/25 pt-6">
                <span className="text-xs font-semibold tracking-[0.2em] text-blue-300">{step.number}</span>
                <h3 className="mt-5 text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="relative z-10 scroll-mt-24 border-t border-white/[0.07] bg-[#0a1526] px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <SectionLabel>Questions, answered</SectionLabel>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Good to know before we start.</h2>
            <p className="mt-5 text-sm leading-7 text-slate-400">Have a different question? Tell us what you&apos;re trying to improve and we&apos;ll take it from there.</p>
            <a href={emailLink} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-blue-200">Ask us directly <ArrowUpRight size={15} /></a>
          </div>
          <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-sm font-semibold text-white marker:hidden">
                  {faq.question}
                  <ChevronDown size={17} className="shrink-0 text-slate-400 transition group-open:rotate-180" />
                </summary>
                <p className="max-w-2xl pt-4 pr-8 text-sm leading-7 text-slate-400">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-5 py-20 sm:px-8 lg:py-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-300/20 bg-[#0d1d34] px-7 py-14 text-center sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-40 h-80 w-80 rounded-full bg-blue-500/20 blur-[90px]" />
          <div className="absolute -bottom-48 -left-24 h-80 w-80 rounded-full bg-indigo-500/10 blur-[90px]" />
          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">Start with one process</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-5xl">What&apos;s one task your team shouldn&apos;t have to do manually?</h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-300">Tell us where work gets repetitive. We&apos;ll help you explore whether a smarter workflow makes sense.</p>
            <a href={emailLink} className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-0.5 hover:bg-blue-400">Start a conversation <ArrowUpRight size={17} /></a>
            <p className="mt-4 text-xs text-slate-400">Or email <a className="text-blue-200 underline decoration-blue-300/40 underline-offset-4" href="mailto:hello@nahmaa.com">hello@nahmaa.com</a></p>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.07] bg-[#050b14] px-5 py-9 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="#home" className="flex items-center gap-3"><BrandMark /><span className="text-sm font-semibold tracking-[0.16em]">NAHMAA</span></a>
          <p className="text-xs text-slate-500">Automation &amp; integrations for work that moves forward.</p>
          <a href="mailto:hello@nahmaa.com" className="text-xs text-slate-400 transition hover:text-blue-300">hello@nahmaa.com</a>
          <p className="text-xs text-slate-600">© {new Date().getFullYear()} Nahmaa</p>
        </div>
      </footer>
    </main>
  );
}
