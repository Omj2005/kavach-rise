import { ArrowRight, Shield, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

const stats = [
  { label: "Communities Safeguarded", value: "182" },
  { label: "NGO Partners", value: "63" },
  { label: "Threats Neutralized", value: "4.8K" },
];

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-grid opacity-60" />
      <div className="absolute inset-0 bg-map-overlay mix-blend-screen" />
      <div className="absolute inset-0">
        <div className="absolute left-[8%] top-[18%] h-64 w-64 rounded-full bg-primary/5" />
        <div className="absolute right-[14%] top-[12%] h-56 w-56 rounded-full bg-secondary/5" />
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5" />
      </div>
      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-32 lg:pb-40">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,_1.05fr)_minmax(0,_0.95fr)] lg:items-center">
          <div className="space-y-8">
            <Reveal
              as="span"
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-primary/80 backdrop-blur"
            >
              <Sparkles className="h-4 w-4" />
              Next-Generation Safety Mesh
            </Reveal>
            <Reveal
              as="h1"
              className="text-4xl font-extrabold leading-tight text-foreground sm:text-5xl md:text-6xl"
            >
              KAVACH — AI Community Protector
            </Reveal>
            <Reveal
              as="p"
              className="max-w-xl text-base text-foreground/70 sm:text-lg"
              delay={90}
            >
              Empowering communities through prediction, prevention, and
              protection. KAVACH reads signals from city sensors, citizen
              reports, and open data to neutralize risks before they escalate.
            </Reveal>
            <Reveal
              as="div"
              className="flex flex-col gap-4 sm:flex-row sm:items-center"
              delay={140}
            >
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="shadow-teal-glow text-base sm:text-lg"
                >
                  <a
                    href="#risk-dashboard"
                    className="flex items-center gap-2 font-display tracking-[0.18em]"
                  >
                    Check Risk Level
                    <ArrowRight className="h-5 w-5" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-primary/40 bg-white/5 text-base text-foreground sm:text-lg"
                >
                  <a
                    href="#complaint"
                    className="font-display tracking-[0.18em]"
                  >
                    Report an Incident
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="text-base text-foreground sm:text-lg"
                >
                  <a href="#ngo" className="font-display tracking-[0.18em]">
                    NGO Dashboard
                  </a>
                </Button>
              </div>
            </Reveal>
            <Reveal as="div" className="grid gap-6 sm:grid-cols-3" delay={180}>
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-white/10 bg-card/70 p-5 backdrop-blur-xl transition-transform hover:-translate-y-1"
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  <p className="text-xs uppercase tracking-[0.24em] text-foreground/50">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-foreground">
                    {stat.value}
                  </p>
                  <span className="mt-3 inline-flex items-center text-xs font-medium text-primary/80">
                    Live sync
                    <ArrowRight className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal
            as="div"
            className="relative min-h-[24rem] rounded-3xl border border-white/10 bg-card/70 p-6 backdrop-blur-2xl"
            direction="left"
            delay={160}
          >
            <div className="absolute -inset-px rounded-[1.75rem] border border-primary/20 opacity-75" />
            <div className="relative h-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#040a16] via-[#071226] to-[#03192b]">
              <div className="absolute inset-0 bg-grid opacity-60" />
              <div className="absolute inset-0 animate-scan-horizontal bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <div className="absolute -left-10 -top-12 h-36 w-36 animate-orbit-slow rounded-full border border-primary/30" />
              <div className="absolute right-6 top-10 h-20 w-20 animate-pulse-glow rounded-full border border-secondary/40" />
              <div className="relative flex h-full flex-col justify-between p-6 text-foreground">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-foreground/50">
                      Shield Status
                    </p>
                    <p className="text-lg font-semibold text-foreground">
                      KAVACH Guardian Grid
                    </p>
                  </div>
                  <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
                    Stable
                  </span>
                </div>
                <div className="grid gap-4 text-sm">
                  {[
                    {
                      title: "Shield Integrity",
                      value: "98%",
                      tone: "bg-primary/20",
                    },
                    {
                      title: "Anomalies Patched",
                      value: "426",
                      tone: "bg-secondary/20",
                    },
                    {
                      title: "Response SLA",
                      value: "2m 14s",
                      tone: "bg-primary/15",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className={cn(
                        "rounded-2xl border border-white/10 p-4 text-foreground/75 backdrop-blur",
                        item.tone,
                      )}
                    >
                      <p className="text-xs uppercase tracking-[0.28em] text-foreground/45">
                        {item.title}
                      </p>
                      <p className="mt-2 text-xl font-semibold text-foreground">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-foreground/60">
                  <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.3em]">
                    <Shield className="h-4 w-4 text-primary" />
                    Zero-Trust Mesh
                  </span>
                  <p>Auto-updating threat intel every 15 minutes.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
