import { useState, useCallback } from "react";
import {
  AlertTriangle,
  BarChart3,
  CloudLightning,
  ShieldAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { RiskMap } from "./RiskMap";
import { FullAnalyticsMap } from "./FullAnalyticsMap";

const riskCards = [
  {
    title: "Crime Risks",
    severity: "High",
    tone: "text-red-300",
    bg: "from-red-500/20",
    icon: ShieldAlert,
    description: "Break-ins, assaults, and unrest signals spiking in Zone 3.",
  },
  {
    title: "Fraud Risks",
    severity: "Medium",
    tone: "text-amber-200",
    bg: "from-amber-400/20",
    icon: AlertTriangle,
    description: "Financial scams detected in local digital wallets activity.",
  },
  {
    title: "Weather Risks",
    severity: "Low",
    tone: "text-emerald-200",
    bg: "from-emerald-400/20",
    icon: CloudLightning,
    description: "Heat index rising. Monitor for heat-related medical alerts.",
  },
];

export function DashboardPreviewSection() {
  const [isFullMapVisible, setIsFullMapVisible] = useState(false);
  const [counters, setCounters] = useState({ alerts: 48, regions: 32, escalations: 6 });

  const handleDataUpdate = useCallback((newCounters: { alerts: number; regions: number; escalations: number }) => {
    console.log("Updating counters:", newCounters);
    setCounters(newCounters);
  }, []);

  return (
    <>
      <section id="risk-dashboard" className="relative py-24">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/10" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[minmax(0,_0.95fr)_minmax(0,_1.05fr)] lg:items-center">
          <div className="space-y-6">
            <Reveal
              as="p"
              className="text-sm font-semibold uppercase tracking-[0.35em] text-primary/60"
            >
              AI Risk Dashboard
            </Reveal>
            <Reveal
              as="h2"
              className="text-3xl font-semibold text-foreground sm:text-4xl"
            >
              Live severity indicators across crime, fraud, and extreme weather.
            </Reveal>
            <Reveal as="p" className="text-base text-foreground/65" delay={80}>
              KAVACH fuses CCTV, IoT sensors, and social velocity analytics to
              surface precise risk tiers. Every score is reviewed by compliance AI
              and human operations teams before alerts go out.
            </Reveal>
            <Reveal as="div" className="grid gap-6 sm:grid-cols-3" delay={120}>
              {riskCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="group overflow-hidden rounded-3xl border border-white/10 bg-card/70 p-6 backdrop-blur-xl transition-transform hover:-translate-y-2 hover:shadow-teal-glow"
                    style={{ transitionDelay: `${index * 80}ms` }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-transparent text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className={cn(
                          "text-xs font-semibold uppercase tracking-[0.35em]",
                          card.tone,
                        )}
                      >
                        {card.severity}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </Reveal>
            <Reveal
              as="div"
              className="flex flex-wrap items-center gap-4"
              delay={180}
            >
              <Button
                className="shadow-teal-glow"
                onClick={() => setIsFullMapVisible(true)}
              >
                View Full Analytics
              </Button>
              <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">
                Risk signals refreshed every 10 seconds (for demo).
              </p>
            </Reveal>
          </div>
          <Reveal as="div" className="relative" direction="left" delay={160}>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-card/95 p-8">
              <div className="absolute -inset-px rounded-[2.2rem] border border-primary/20 opacity-60" />
              <div className="relative space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-foreground/55">
                      Community Alerts
                    </p>
                    <p className="text-lg font-semibold text-foreground">
                      Signal Mesh Map
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
                    <BarChart3 className="h-3.5 w-3.5" />
                    Active
                  </span>
                </div>
                <div className="relative h-[400px] overflow-hidden rounded-[1.6rem]">
                  <RiskMap />
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Alerts", value: counters.alerts, status: "Live" },
                    { label: "Regions", value: counters.regions, status: "Monitored" },
                    { label: "Escalations", value: counters.escalations, status: "Critical" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-foreground/70"
                    >
                      <p className="text-xs uppercase tracking-[0.3em] text-foreground/55">
                        {item.label}
                      </p>
                      <div className="mt-3 flex items-baseline gap-2">
                        <span className="text-2xl font-semibold text-foreground">
                          {item.value}
                        </span>
                        <span className="text-xs font-medium text-primary/70">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      {isFullMapVisible && (
        <FullAnalyticsMap
          onClose={() => setIsFullMapVisible(false)}
          onDataUpdate={handleDataUpdate}
        />
      )}
    </>
  );
}
