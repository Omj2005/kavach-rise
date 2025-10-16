import { cn } from "@/lib/utils";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Privacy", href: "#privacy" },
  { label: "Terms", href: "#terms" },
  { label: "Contact", href: "mailto:contact@kavach.ai" },
  { label: "NGO Login", href: "/ngo-auth" },
];

export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer
      id="privacy"
      className={cn(
        "border-t border-white/10 bg-secondary/40 backdrop-blur-xl",
        className,
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <span id="terms" className="sr-only" aria-hidden>
          Terms
        </span>
        <div className="space-y-2">
          <p className="text-sm font-display uppercase tracking-[0.5em] text-foreground/60">
            KAVACH
          </p>
          <p className="text-lg font-semibold text-foreground/90">
            KAVACH – Protecting Communities Through Intelligence.
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs text-foreground/40">
            <span>Powered by</span>
            <a
              href="https://firebase.google.com"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-foreground/70 transition-colors hover:text-primary"
            >
              Firebase
            </a>
            <span>&</span>
            <a
              href="https://n8n.io"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-foreground/70 transition-colors hover:text-primary"
            >
              n8n AI
            </a>
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-6 text-sm text-foreground/70">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-primary"
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              target={link.href.startsWith("http") ? "_blank" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
