import { BarChart3, LineChart } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

const trendData = {
  weekly: [68, 54, 72, 61, 90, 84, 76],
  monthly: [320, 298, 355, 301, 420, 465, 389],
};

const regions = [
  { label: "Urban Core", change: "+18%", tone: "text-primary" },
  { label: "Coastal Belt", change: "+9%", tone: "text-secondary" },
  { label: "Rural Shield", change: "-4%", tone: "text-emerald-300" },
];

export function InsightsSection() {
  const [range, setRange] = useState<"weekly" | "monthly">("weekly");
  const values = trendData[range];

  return (
    <section id="insights" className="relative py-24">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-secondary/10" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,_0.9fr)_minmax(0,_1.1fr)] lg:items-center">
          <div className="space-y-6">
            <Reveal
              as="p"
              className="text-sm font-semibold uppercase tracking-[0.35em] text-primary/60"
            >
              Visualization & Insights
            </Reveal>
            <Reveal
              as="h2"
              className="text-3xl font-semibold text-foreground sm:text-4xl"
            >
              Animated intelligence showing where risks evolve across regions.
            </Reveal>
            <Reveal as="p" className="text-base text-foreground/65" delay={80}>
              Switch between weekly and monthly trajectories to see KAVACH’s
              predictive accuracy. Every trendline merges AI forecasts with
              human confirmations for transparent governance.
            </Reveal>
            <Reveal
              as="div"
              className="flex flex-wrap items-center gap-3"
              delay={120}
            >
              {(["weekly", "monthly"] as const).map((label) => (
                <Button
                  key={label}
                  variant={range === label ? "default" : "outline"}
                  className={cn(
                    "border-primary/40",
                    range === label
                      ? "shadow-teal-glow"
                      : "text-foreground/70 hover:text-primary",
                  )}
                  onClick={() => setRange(label)}
                >
                  {label === "weekly" ? "Weekly" : "Monthly"}
                </Button>
              ))}
            </Reveal>
            <Reveal
              as="div"
              className="rounded-3xl border border-white/10 bg-card/70 p-6 text-sm text-foreground/70 backdrop-blur-xl"
              delay={160}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">
                Regional Highlights
              </p>
              <ul className="mt-4 space-y-3">
                {regions.map((region) => (
                  <li
                    key={region.label}
                    className="flex items-center justify-between"
                  >
                    <span>{region.label}</span>
                    <span className={region.tone}>{region.change}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal
            as="div"
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-card/95 p-8"
            direction="left"
            delay={180}
          >
            <div className="absolute -inset-px rounded-[2.2rem] border border-primary/20 opacity-60" />
            <div className="relative space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-foreground/55">
                    Incident Trends
                  </p>
                  <p className="text-lg font-semibold text-foreground">
                    {range === "weekly" ? "Weekly" : "Monthly"} Signals
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
                  {range === "weekly" ? (
                    <LineChart className="h-3.5 w-3.5" />
                  ) : (
                    <BarChart3 className="h-3.5 w-3.5" />
                  )}
                  Adaptive
                </span>
              </div>
              <div className="relative h-72 overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#071829] p-6">
                <div className="absolute inset-0 bg-grid opacity-50" />
                <div className="relative flex h-full items-end gap-3">
                  {values.map((value, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-2xl bg-gradient-to-t from-primary/30 via-primary/20 to-secondary/30 shadow-inner shadow-primary/20 transition-all duration-700"
                      style={{ height: `${value > 100 ? value / 6 : value}%` }}
                    >
                      <span className="sr-only">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-foreground/70">
                <p className="text-xs uppercase tracking-[0.32em] text-foreground/45">
                  Insight Notes
                </p>
                <p className="mt-3 leading-relaxed">
                  Forecast accuracy: <span className="text-primary">92%</span>.
                  NGO confirmations feed back into AI retraining sets. n8n
                  automations send divergence alerts when the model deviates
                  beyond accepted thresholds.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
