import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ArrowLeft, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div>
      <section className="flex min-h-[60vh] items-center px-6 py-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-primary/70">
            <MapPin className="h-4 w-4" />
            Signal Lost
          </span>
          <h1 className="text-4xl font-semibold text-foreground sm:text-5xl">
            The KAVACH node you requested is offline.
          </h1>
          <p className="max-w-2xl text-base text-foreground/65">
            We couldn’t locate that route in the system. Return to the dashboard to continue protecting communities with real-time insights.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button asChild className="shadow-teal-glow">
              <a href="/">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
              </a>
            </Button>
            <Button asChild variant="outline" className="border-primary/40">
              <a href="#complaint">Report Incident</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NotFound;
