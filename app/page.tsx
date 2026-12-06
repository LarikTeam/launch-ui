import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpLeft, ArrowUpRight, Bot, Check, ChevronDown,
  FileText, GitBranch, Inbox, Layers3, Mail, MessageSquare, Network,
  ShieldCheck, Sparkles, Workflow, Zap,
} from "lucide-react";

const emailLink = "mailto:hello@nahmaa.com?subject=Let's%20talk%20about%20a%20workflow";

const services = [
  { number: "01", icon: Workflow, title: "Workflow automation", description: "Move repetitive work out of inboxes, spreadsheets and to-do lists. Build dependable flows for the tasks your team handles every day.", examples: "Lead routing · Follow-ups · Client onboarding" },
  { number: "02", icon: Network, title: "Systems integration", description: "Connect the tools you already rely on, so information moves with the work instead of being copied from one place to another.", examples: "CRM · Forms · Project tools · APIs" },
  { number: "03", icon: Bot, title: "Practical AI workflows", description: "Put AI to work on classification, extraction and summaries—with human review and clear fallbacks where accuracy matters.", examples: "Enquiry triage · Document handling · Summaries" },
];

const steps = [
  { number: "01", title: "Understand the handoffs", description: "We map how a request enters your business, where it goes next, and where people have to step in to keep it moving." },
  { number: "02", title: "Design around your tools", description: "We choose the smallest reliable change that removes friction, using the systems your team already knows." },
  { number: "03", title: "Test the real exceptions", description: "We check edge cases, alerts and human approvals—not just the happy path—before a workflow goes live." },
];

const faqs = [
  { question: "Do we need to replace the tools we already use?", answer: "Usually not. We start with your existing tools and look for the gaps between them. Replacing software is only worth considering when the current setup is genuinely holding the process back." },
  { question: "What kinds of teams do you work with?", answer: "We focus on marketing agencies and service businesses with recurring lead handling, client onboarding, reporting and delivery processes." },
  { question: "Will AI make decisions without our team?", answer: "Not by default. AI can classify, extract and prepare information, while important decisions can remain with a person. We design clear review and fallback paths." },
  { question: "What should we bring to the first conversation?", answer: "One process that feels slower or more manual than it should. A rough description is enough—we can map the current steps together." },
];

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M7 25V7L25 25V7M7 7H13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" /></svg></span>;
}
function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <div className={"eyebrow " + (light ? "eyebrow-light" : "")}><span />{children}</div>;
}
function WorkflowCanvas() {
  const nodes = [
    { icon: Inbox, title: "New enquiry", detail: "Website form submitted" },
    { icon: Sparkles, title: "Qualify & route", detail: "Rules + AI assist", active: true },
    { icon: Layers3, title: "Update CRM", detail: "Contact + context" },
    { icon: MessageSquare, title: "Team notified", detail: "Next step assigned" },
  ];
  return (
    <div className="workflow-canvas" aria-label="Illustrative automated lead handoff">
      <div className="canvas-topbar">
        <div className="window-dots"><i /><i /><i /></div>
        <span>LEAD HANDOFF / FLOW 001</span>
        <b><i /> LIVE LOGIC</b>
      </div>
      <div className="canvas-body">
        <div className="canvas-heading"><div><small>A CONNECTED PROCESS</small><h3>From first hello<br />to ready-to-work.</h3></div><span>01 — 04</span></div>
        <div className="flow-track">
          {nodes.map((node, index) => {
            const Icon = node.icon;
            return <div key={node.title}>
              <div className={"flow-node " + (node.active ? "flow-node-active" : "")}>
                <span className="flow-icon"><Icon size={17} /></span>
                <span className="flow-copy"><b>{node.title}</b><small>{node.detail}</small></span>
                <span className="flow-check"><Check size={13} /></span>
              </div>
              {index !== nodes.length - 1 && <div className="flow-connector"><i /></div>}
            </div>;
          })}
        </div>
        <div className="canvas-foot"><span><ShieldCheck size={14} /> Human review where it matters</span><span>EXAMPLE FLOW</span></div>
      </div>
      <div className="canvas-note canvas-note-top"><span><Zap size={14} /></span><b>Less chasing<small>Context travels with the lead</small></b></div>
      <div className="canvas-note canvas-note-bottom"><span><FileText size={14} /></span><b>One clear handoff<small>From enquiry to action</small></b></div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="nahmaa-site">
      <header className="site-header"><div className="site-header-inner">
        <a href="#home" className="brand-lockup" aria-label="Nahmaa home"><BrandMark /><span>nahmaa<span>.</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation"><a href="#approach">Approach</a><a href="#services">What we do</a><a href="#process">How it works</a></nav>
        <a className="header-cta" href={emailLink}>Start a conversation <ArrowUpRight size={15} /></a>
        <details className="mobile-nav"><summary aria-label="Open navigation"><i /><i /></summary><nav aria-label="Mobile navigation"><a href="#approach">Approach</a><a href="#services">What we do</a><a href="#process">How it works</a><a href={emailLink}>Start a conversation</a></nav></details>
      </div></header>

      <section id="home" className="hero-section">
        <div className="hero-grid-mark" />
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="hero-meta"><i /> OPERATIONS, CONNECTED <span /> INDEPENDENT AUTOMATION STUDIO</div>
            <h1>Your best work<br />shouldn&apos;t get stuck<br /><em>between tools.</em></h1>
            <p className="hero-description">Nahmaa connects the moving parts behind your client work—so leads get handled, handoffs stay clear, and your team can focus on work that moves the business forward.</p>
            <div className="hero-actions"><a className="button-primary" href={emailLink}>Talk through a workflow <ArrowUpRight size={17} /></a><a className="text-link" href="#approach">See how we think <ArrowDownRight size={17} /></a></div>
            <div className="hero-assurance"><span><Check size={13} /> Built around your existing tools</span><span><Check size={13} /> Designed for real-world exceptions</span></div>
          </div>
          <div className="hero-visual"><WorkflowCanvas /></div>
        </div>
        <div className="hero-bottomline"><span>01 / THE WORKFLOW ERA</span><span>LESS MANUAL WORK. MORE MOMENTUM.</span><span>WORKING WORLDWIDE</span></div>
      </section>

      <section id="approach" className="statement-section"><div className="statement-inner">
        <Eyebrow>The idea behind Nahmaa</Eyebrow>
        <div className="statement-layout"><h2>Good operations<br />feel <em>effortless.</em></h2><div className="statement-copy"><p>Behind every smooth client experience is a chain of small things that need to happen at the right time, in the right place, with the right context.</p><p>We make those connections work—quietly, reliably, and around the way your team already operates.</p><a href="#services" className="inline-link">Explore what we connect <ArrowUpRight size={16} /></a></div></div>
        <div className="statement-rule"><span>FROM FRAGMENTED STEPS</span><ArrowRight size={16} /><span>TO A CONNECTED FLOW</span></div>
      </div></section>

      <section id="services" className="services-section"><div className="section-container">
        <div className="services-intro"><div><Eyebrow>What we do</Eyebrow><h2>Make the work<br />between the work <em>disappear.</em></h2></div><p>We focus on the gaps between the tools you already use—and the repetitive tasks that quietly consume your team&apos;s time.</p></div>
        <div className="services-list">{services.map((service) => { const Icon = service.icon; return <article className="service-row" key={service.number}><div className="service-number">{service.number}</div><div className="service-symbol"><Icon size={21} strokeWidth={1.6} /></div><div className="service-content"><h3>{service.title}</h3><p>{service.description}</p><span>{service.examples}</span></div><ArrowUpRight className="service-arrow" size={21} /></article>; })}</div>
        <div className="services-footnote"><span>THE RIGHT AUTOMATION ISN&apos;T MORE SOFTWARE.</span><span>IT&apos;S LESS FRICTION.</span></div>
      </div></section>

      <section className="handoff-section"><div className="handoff-inner">
        <div className="handoff-copy"><Eyebrow light>Where the difference shows</Eyebrow><h2>A lead shouldn&apos;t<br />have to <em>find its way.</em></h2><p>When a new enquiry arrives, the next steps shouldn&apos;t depend on someone remembering to copy details, update a record, or tell the right person.</p><p>Build the handoff once. Make the follow-through part of the process.</p><a className="handoff-link" href={emailLink}>Find the gaps in your process <ArrowUpRight size={16} /></a></div>
        <div className="handoff-diagram"><div className="diagram-top"><span>EXAMPLE / LEAD-TO-KICKOFF</span><span>FLOW 01</span></div><div className="diagram-lane">
          <div className="lane-step"><span>01</span><i><Inbox size={18} /></i><div><b>Capture</b><small>Enquiry arrives</small></div></div><div className="lane-arrow"><ArrowDown size={16} /></div>
          <div className="lane-step lane-step-highlight"><span>02</span><i><Bot size={18} /></i><div><b>Understand</b><small>Qualify the request</small></div><label>AI-ASSISTED</label></div><div className="lane-arrow"><ArrowDown size={16} /></div>
          <div className="lane-step"><span>03</span><i><GitBranch size={18} /></i><div><b>Coordinate</b><small>Update tools + owner</small></div></div><div className="lane-arrow"><ArrowDown size={16} /></div>
          <div className="lane-step"><span>04</span><i><Check size={18} /></i><div><b>Move forward</b><small>Next action is clear</small></div></div>
        </div><div className="diagram-bottom"><span><ShieldCheck size={14} /> HUMAN CHECKS BUILT IN</span><span>ILLUSTRATIVE FLOW — NOT CLIENT PROOF</span></div></div>
      </div></section>

      <section id="process" className="process-section"><div className="section-container">
        <div className="process-heading"><div><Eyebrow>How we work</Eyebrow><h2>Thoughtful by design.<br /><em>Dependable in practice.</em></h2></div><p>Automation should make a process easier to trust, not harder to understand. We keep the work focused, visible and tested.</p></div>
        <div className="process-grid">{steps.map((step) => <article className="process-step" key={step.number}><div className="process-step-top"><span>{step.number}</span><ArrowUpLeft size={17} /></div><h3>{step.title}</h3><p>{step.description}</p></article>)}</div>
        <div className="process-bottom"><span>NO BLACK BOXES.</span><span>NO AUTOMATION FOR ITS OWN SAKE.</span><span>JUST BETTER WAYS TO WORK.</span></div>
      </div></section>

      <section className="faq-section" id="faq"><div className="faq-inner">
        <div className="faq-intro"><Eyebrow>Good to know</Eyebrow><h2>Before we<br /><em>get into it.</em></h2><p>Every business works differently. The first conversation is about understanding yours.</p><a className="inline-link" href={emailLink}>Ask us something <ArrowUpRight size={16} /></a></div>
        <div className="faq-list">{faqs.map((faq,index) => <details key={faq.question} className="faq-item"><summary><span>0{index+1}</span><b>{faq.question}</b><ChevronDown size={18} /></summary><p>{faq.answer}</p></details>)}</div>
      </div></section>

      <section className="closing-section"><div className="closing-inner">
        <div className="closing-index">NAHMAA / LET&apos;S MAKE IT FLOW</div><h2>What&apos;s one thing<br />your team shouldn&apos;t<br /><em>have to do twice?</em></h2>
        <div className="closing-bottom"><p>Tell us where work gets repetitive. We&apos;ll help you work out whether a better-connected process makes sense.</p><a className="closing-button" href={emailLink}>Start a conversation <ArrowUpRight size={18} /></a></div>
        <div className="closing-ornament" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      </div></section>

      <footer className="site-footer"><div className="footer-main"><a href="#home" className="brand-lockup footer-brand"><BrandMark /><span>nahmaa<span>.</span></span></a><p>Automation &amp; integrations for work that moves forward.</p><a href="mailto:hello@nahmaa.com">hello@nahmaa.com <Mail size={14} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Nahmaa</span><span>BUILT AROUND THE WAY YOU WORK.</span><a href="#home">BACK TO TOP ↑</a></div></footer>
    </main>
  );
}
