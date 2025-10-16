import {
  Activity,
  AlarmCheck,
  Bot,
  MapPin,
  RadioTower,
  ShieldAlert,
} from "lucide-react";

const features = [
  {
    title: "AI Risk Prediction Engine",
    description:
      "Forecast localized threats using satellite feeds, social intel, and anonymized community data.",
    icon: ShieldAlert,
  },
  {
    title: "NGO & Emergency Integration",
    description:
      "Synchronize agency workflows with instant dispatch playbooks and shared situational awareness dashboards.",
    icon: RadioTower,
  },
  {
    title: "Real-time Alert Dashboard",
    description:
      "Visualize risk scores, severity tiers, and on-ground responders on one secure map interface.",
    icon: Activity,
  },
  {
    title: "AI Complaint Assistant",
    description:
      "Guide citizens and field workers through structured reporting in any language with safety cues.",
    icon: Bot,
  },
  {
    title: "SafeRoute AI Scheduler",
    description:
      "Plan protected travel lanes, relief drop-offs, and convoy support with dynamic routing.",
    icon: MapPin,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary/70">
            Capabilities
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
            Secure intelligence that unifies citizens, NGOs, and governments.
          </h2>
          <p className="mt-6 text-base text-foreground/65">
            Each module is designed with defensive AI practices, human oversight,
            and compliance-first data governance.
          </p>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-card/70 p-6 transition-transform duration-300 ease-out hover:-translate-y-2 hover:shadow-teal-glow"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-opacity group-hover:opacity-70" />
                <div className="relative flex h-full flex-col gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground/65">
                    {feature.description}
                  </p>
                  <div className="mt-auto flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-primary/70">
                    Learn more
                    <AlarmCheck className="h-4 w-4" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
