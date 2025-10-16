import { Button } from "@/components/ui/button";

import { Reveal } from "./Reveal";

const transcript = [
  {
    sender: "Resident",
    message: "Is it safe to reopen the community market tonight?",
    tone: "bg-white/5",
  },
  {
    sender: "KAVACH AI",
    message:
      "Crime risk medium. Suggest closing at 8 PM and activating two volunteer patrol checkpoints.",
    tone: "bg-primary/10",
  },
  {
    sender: "KAVACH AI",
    message: "Weather risk low. Next climate scan scheduled for 04:00 AM local time.",
    tone: "bg-secondary/10",
  },
];

export function ChatbotSection() {
  return (
    <section id="ai-assist" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-secondary/10" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
        <div className="space-y-6">
          <Reveal as="p" className="text-sm font-semibold uppercase tracking-[0.35em] text-primary/60">
            AI Chatbot & Scheduler
          </Reveal>
          <Reveal as="h2" className="text-3xl font-semibold text-foreground sm:text-4xl">
            Ask KAVACH AI for fast guidance and automated scheduling.
          </Reveal>
          <Reveal as="p" className="text-base text-foreground/65" delay={80}>
            The AI assistant coordinates safe routes, notifies NGOs, and automates n8n workflows to dispatch follow-up actions. Ask about local risks, preparedness tips, or fetch the latest cross-agency updates.
          </Reveal>
          <Reveal as="ul" className="space-y-4 text-sm text-foreground/70" delay={120}>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" />
              Available across mobile, web, and radio kiosks with live translation support.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" />
              Automatically schedules NGO shifts and emergency drills via n8n automation.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" />
              KAVACH AI scans data every few hours to update risk predictions automatically.
            </li>
          </Reveal>
          <Reveal as="div" className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-foreground/45" delay={140}>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-foreground/60">
              Powered by OpenAI + n8n automation
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-foreground/60">
              Synced with NGO Duty Roster
            </span>
          </Reveal>
        </div>
        <Reveal as="div" className="relative" direction="left" delay={160}>
          <div className="relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-card/70 p-6 backdrop-blur-2xl shadow-cyan-glow">
            <div className="absolute inset-x-8 top-8 h-16 rounded-3xl bg-gradient-to-r from-primary/30 via-transparent to-secondary/30 blur-3xl" />
            <div className="relative rounded-[1.6rem] border border-white/10 bg-[#061124] p-6 text-foreground">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-foreground/50">
                    Ask KAVACH AI
                  </p>
                  <p className="text-lg font-semibold text-foreground">
                    Community Scheduler Window
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                  Live
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {transcript.map((entry) => (
                  <div
                    key={entry.message}
                    className={`w-fit max-w-full rounded-2xl border border-white/5 px-4 py-3 text-sm leading-relaxed text-foreground/75 ${entry.tone}`}
                  >
                    <p className="text-[11px] uppercase tracking-[0.3em] text-foreground/40">
                      {entry.sender}
                    </p>
                    <p className="mt-2 text-foreground/80">{entry.message}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-3">
                <label className="text-xs uppercase tracking-[0.3em] text-foreground/45">
                  Ask KAVACH AI for help
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="e.g., Schedule NGO night patrol"
                    className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                  <Button className="shadow-teal-glow">Send</Button>
                </div>
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-foreground/35">
                Scheduler syncs every 2 hours or manually via n8n triggers.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
