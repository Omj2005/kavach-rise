import { Building2, Clock4, Layers, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

import { Reveal } from "./Reveal";

const dashboardCards = [
  {
    label: "Active Alerts",
    value: "48",
    description: "Prioritized by AI urgency scoring across all partner regions.",
    icon: ShieldCheck,
  },
  {
    label: "Regions Monitored",
    value: "72",
    description: "Includes urban clusters, coastal belts, and rural safety nets.",
    icon: Layers,
  },
  {
    label: "Response Time",
    value: "2m 14s",
    description: "Coordinated through automated playbooks with live handoffs.",
    icon: Clock4,
  },
];

export function AboutB2GSection() {
  return (
    <section id="ngo" className="relative pb-28 pt-24">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-secondary/10" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,_0.9fr)_minmax(0,_1.1fr)] lg:items-start">
          <div className="space-y-6">
            <Reveal as="p" className="text-sm font-semibold uppercase tracking-[0.35em] text-primary/60">
              For NGOs and Authorities
            </Reveal>
            <Reveal as="h2" className="text-3xl font-semibold text-foreground sm:text-4xl">
              KAVACH helps NGOs and emergency services monitor risks, respond faster, and collaborate efficiently.
            </Reveal>
            <Reveal as="p" className="text-base text-foreground/65" delay={80}>
              The command suite delivers cross-agency visibility with access controls, audit logging, and briefing exports. AI-generated recommendations ensure the right crew and resources deploy in seconds.
            </Reveal>
            <Reveal as="div" className="flex flex-wrap items-center gap-4" delay={120}>
              <Button asChild className="shadow-teal-glow">
                <Link to="/ngo-auth?action=login">NGO Login</Link>
              </Button>
              <span className="text-xs uppercase tracking-[0.3em] text-foreground/45">
                Role-based access enforced via Firebase Auth.
              </span>
            </Reveal>
          </div>
          <Reveal as="div" className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-card/70 p-8 backdrop-blur-xl" direction="left" delay={160}>
            <div className="absolute -inset-px rounded-[2.2rem] border border-primary/20 opacity-50" />
            <div className="relative grid gap-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-foreground/55">
                    NGO Command View
                  </p>
                  <p className="text-lg font-semibold text-foreground">Unified Response Panel</p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
                  <Building2 className="h-3.5 w-3.5" />
                  Connected
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {dashboardCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-foreground/75 backdrop-blur"
                    >
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <p className="mt-4 text-xs uppercase tracking-[0.32em] text-foreground/45">
                        {card.label}
                      </p>
                      <p className="mt-2 text-2xl font-semibold text-foreground">{card.value}</p>
                      <p className="mt-3 text-xs leading-relaxed text-foreground/60">
                        {card.description}
                      </p>
                    </div>
                  );
                })}
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-foreground/70">
                <p className="text-xs uppercase tracking-[0.32em] text-foreground/45">Collaboration Engine</p>
                <p className="mt-3 leading-relaxed">
                  Data ingested from IoT, crowd-sourced apps, and secure NGO APIs routes through n8n automations for quick coordination. Export structured incident briefs or trigger escalation workflows instantly.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}