import { Cpu, DatabaseZap, Workflow } from "lucide-react";

import { Reveal } from "./Reveal";

const pillars = [
  {
    title: "AI Prediction Fabric",
    description:
      "Machine learning models forecast crime, fraud, and climate anomalies using encrypted multi-source feeds.",
    icon: Cpu,
  },
  {
    title: "Firebase Trust Vault",
    description:
      "Firebase secures citizen complaints, NGO rosters, and analytics with real-time sync and access policies.",
    icon: DatabaseZap,
  },
  {
    title: "n8n Workflow Mesh",
    description:
      "Automated n8n flows handle alert routing, schedule updates, and third-party integrations for rapid response.",
    icon: Workflow,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-secondary/10 via-transparent to-primary/10" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal as="p" className="text-sm font-semibold uppercase tracking-[0.35em] text-primary/60">
            About KAVACH
          </Reveal>
          <Reveal as="h2" className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
            Intelligent protection for communities, powered by AI, Firebase, and n8n workflows.
          </Reveal>
          <Reveal as="p" className="mt-6 text-base text-foreground/65" delay={80}>
            KAVACH unifies predictive analytics, secure data governance, and automated operations. The platform grows smarter with each report, ensuring that governments, NGOs, and citizens act on trusted intelligence.
          </Reveal>
        </div>
        <Reveal as="div" className="mt-16 grid gap-6 sm:grid-cols-3" delay={120}>
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-card/70 p-6 backdrop-blur-xl transition-transform hover:-translate-y-2 hover:shadow-teal-glow"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-opacity group-hover:opacity-80" />
                <div className="relative space-y-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-semibold text-foreground">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground/65">{pillar.description}</p>
                </div>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
