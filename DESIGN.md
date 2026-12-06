# Nahmaa — Website design direction

## Concept
**The connective work, made visible.** Nahmaa is the quiet operating layer that keeps a service business moving between tools, people and decisions. The visual system borrows from process maps, editorial publishing and precise technical diagrams—not generic AI imagery.

## Audience and job
- Audience: marketing agencies and service businesses with recurring lead handling, onboarding, reporting and delivery.
- Primary job: make a prospective client recognize a costly handoff problem and start a conversation.
- Primary action: "Talk through a workflow" / "Start a conversation".
- No invented client names, testimonials, performance metrics, certifications or claims.

## Art direction
- Character: calm, intelligent, precise, quietly confident.
- Palette: warm paper #F5F4EF, near-white #FFFEFA, ink #172033, cobalt #3156D8, deep navy #111A2B, muted slate #687184.
- Typography: Inter for interface and body; restrained Georgia italic as a contrasting editorial accent. Large, tightly tracked display type; readable body copy.
- Composition: asymmetrical editorial hero; designed workflow UI as the main visual; generous margins; thin rules; numbered process details; alternating paper and ink sections.
- Signature visual: a lead-handoff workflow that moves from enquiry through qualification and CRM update to team notification.
- Motion: one restrained entrance for the hero, small directional hover responses, reduced-motion support. No gratuitous parallax, cursor effects or scroll hijacking.
- Shape language: mostly square corners and fine borders; small radius only for interface controls.

## Content architecture
1. Hero: one clear proposition and a custom workflow interface.
2. Point of view: good operations should feel effortless.
3. Services: automation, integration, practical AI.
4. Demonstration: illustrative lead-to-kickoff flow, explicitly not client proof.
5. Process: understand, design, test.
6. FAQ: answer practical objections.
7. Closing CTA and contact.

## Visual honesty
- Workflow UI is an illustrative concept, not a real customer deployment.
- No fake client logos, testimonials, numbers, customer names or screenshots.
- Use original SVG/CSS/React interface visuals instead of stock photos. The business sells systems and workflows; the interface itself is the relevant visual subject.
- Do not label illustrative UI as live production software.

## Implementation constraints
- Preserve the existing Next.js App Router and Tailwind project.
- Use existing dependencies; do not add a motion library just to animate a landing page.
- Keep the page responsive at desktop, tablet and mobile widths.
- Respect prefers-reduced-motion.
- Keep navigation, email links, headings and FAQ keyboard-accessible.
