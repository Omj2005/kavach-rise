import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Shield, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LoginForm } from "@/components/auth/LoginForm";
import { SignupForm } from "@/components/auth/SignupForm";
import { User } from "firebase/auth";
import { auth } from "@/lib/firebase";

const navItems = [
  { label: "Dashboard", href: "#risk-dashboard" },
  { label: "Complaints", href: "#complaint" },
  { label: "NGO", href: "/ngo-auth" },
  { label: "Kavach AI", href: "#ai-assist" },
  { label: "Insights", href: "#insights" },
  { label: "About", href: "#about" },
];

export function Header({ user }: { user: User | null }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const location = useLocation();

  const handleLogout = () => {
    auth.signOut();
  };

  const getDashboardHref = () => {
    return location.pathname === "/admin" ? "/" : "#risk-dashboard";
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1920px] items-center justify-between px-4 py-6">
        <a href="#hero" className="ml-2 flex items-center gap-3">
          <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <span className="absolute inset-0 rounded-2xl border border-primary/40 blur-sm" />
            <Shield className="relative h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block text-lg font-bold uppercase tracking-[0.45em] text-foreground">
              KAVACH
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-12 px-4 text-sm font-medium text-foreground/70 md:flex whitespace-nowrap">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.label === "Dashboard" ? getDashboardHref() : item.href}
              className="relative py-2 transition-colors hover:text-primary after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 pr-4 md:flex">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">Welcome, {user.displayName || user.email}</span>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="text-xs"
              >
                <a href="/admin">Admin Dashboard</a>
              </Button>
              <Button onClick={handleLogout} variant="outline" size="sm">Logout</Button>
            </div>
          ) : (
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="min-w-[140px] border-primary/40 text-xs font-display tracking-[0.2em] whitespace-nowrap"
                >
                  User Login
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>{showLogin ? "Login" : "Sign Up"}</DialogTitle>
                </DialogHeader>
                {showLogin ? <LoginForm /> : <SignupForm />}
                <p className="text-center text-sm text-muted-foreground">
                  {showLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                  <button
                    onClick={() => setShowLogin(!showLogin)}
                    className="underline"
                  >
                    {showLogin ? "Sign up" : "Login"}
                  </button>
                </p>
              </DialogContent>
            </Dialog>
          )}
          <Button
            asChild
            size="sm"
            className="min-w-[140px] shadow-teal-glow text-xs font-display tracking-[0.2em] whitespace-nowrap"
          >
            <a href="#complaint">Report Incident</a>
          </Button>
          <Button
            asChild
            variant="secondary"
            size="sm"
            className="min-w-[140px] border-0 text-xs font-display tracking-[0.2em] whitespace-nowrap"
          >
            <a href="/ngo-auth">NGO Dashboard</a>
          </Button>
        </div>

        <button
          className="flex items-center justify-center rounded-lg border border-white/10 p-2 md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>
      {mobileOpen && (
        <div className="md:hidden">
          <nav className="flex flex-col items-center gap-4 p-4 text-sm font-medium text-foreground/70">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.label === "Dashboard" ? getDashboardHref() : item.href}
                className="w-full rounded-md p-2 text-center transition-colors hover:bg-primary/10 hover:text-primary"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col items-center gap-4 p-4">
            {user ? (
              <div className="flex flex-col items-center gap-4 w-full">
                <span className="text-sm font-medium">Welcome, {user.displayName || user.email}</span>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="w-full text-xs"
                >
                  <a href="/admin" onClick={() => setMobileOpen(false)}>Admin Dashboard</a>
                </Button>
                <Button onClick={handleLogout} variant="outline" size="sm" className="w-full">Logout</Button>
              </div>
            ) : (
              <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full border-primary/40 text-xs font-display tracking-[0.2em]"
                    >
                      User Login
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>{showLogin ? "Login" : "Sign Up"}</DialogTitle>
                    </DialogHeader>
                    {showLogin ? <LoginForm /> : <SignupForm />}
                    <p className="text-center text-sm text-muted-foreground">
                      {showLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                      <button
                        onClick={() => setShowLogin(!showLogin)}
                        className="underline"
                      >
                        {showLogin ? "Sign up" : "Login"}
                      </button>
                    </p>
                  </DialogContent>
                </Dialog>
            )}
            <Button
              asChild
              size="sm"
              className="w-full shadow-teal-glow text-xs font-display tracking-[0.2em]"
            >
              <a href="#complaint">Report Incident</a>
            </Button>
            <Button
              asChild
              variant="secondary"
              size="sm"
              className="w-full border-0 text-xs font-display tracking-[0.2em]"
            >
              <a href="/ngo-auth">NGO Dashboard</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
