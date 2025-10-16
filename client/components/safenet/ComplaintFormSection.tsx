import { useState } from "react";
import { auth, db } from "@/lib/firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertCircle } from "lucide-react";

const incidentTypes = ["Crime", "Fraud", "Weather", "Infrastructure", "Other"];

export function ComplaintFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    location: "",
    complaintType: "",
    description: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!formData.name || !formData.email || !formData.location || !formData.complaintType || !formData.description) {
      setMessage({ type: "error", text: "Please fill in all required fields" });
      return;
    }

    setSubmitting(true);

    try {
      await addDoc(collection(db, "complaints"), {
        ngoName: formData.name,
        ngoEmail: formData.email,
        location: formData.location,
        complaintType: formData.complaintType,
        description: formData.description,
        status: "new",
        priority: "medium",
        timestamp: Timestamp.now(),
      });

      setMessage({ type: "success", text: "Complaint submitted successfully! It will be reviewed shortly." });
      setFormData({
        name: "",
        email: "",
        location: "",
        complaintType: "",
        description: "",
      });
    } catch (error) {
      console.error("Error submitting complaint:", error);
      setMessage({ type: "error", text: "Failed to submit complaint. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="complaint" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-primary/10 to-secondary/10" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[minmax(0,_0.85fr)_minmax(0,_1.15fr)] md:items-start">
        <div className="space-y-6">
          <Reveal
            as="p"
            className="text-sm font-semibold uppercase tracking-[0.35em] text-primary/60"
          >
            Complaint Registration & Tracking
          </Reveal>
          <Reveal
            as="h2"
            className="text-3xl font-semibold text-foreground sm:text-4xl"
          >
            Register incidents securely and follow real-time resolution updates.
          </Reveal>
          <Reveal as="p" className="text-base text-foreground/65" delay={80}>
            Every submission synchronizes with Firebase for encrypted storage
            and dispatch to partner NGOs. KAVACH AI triages severity and routes
            responses to the fastest-available team.
          </Reveal>
          <Reveal
            as="div"
            className="rounded-3xl border border-primary/20 bg-primary/5 p-6 text-sm text-primary/80"
            delay={120}
          >
            <p className="font-semibold uppercase tracking-[0.3em]">Pro Tips</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-primary/75">
              <li>Include precise location and time for accurate routing.</li>
              <li>
                Describe severity clearly to prioritize assistance levels.
              </li>
              <li>Keep sensitive personal information minimal and secure.</li>
            </ul>
          </Reveal>
        </div>

        <Reveal
          as="form"
          className="relative space-y-6 rounded-3xl border border-white/10 bg-slate-900/95 p-8"
          delay={140}
          onSubmit={handleSubmit}
        >
          {message && (
            <Alert className={message.type === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}>
              {message.type === "success" ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-600" />
              )}
              <AlertDescription className={message.type === "success" ? "text-green-800" : "text-red-800"}>
                {message.text}
              </AlertDescription>
            </Alert>
          )}
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-foreground/55">
              Name
              <input
                type="text"
                name="name"
                placeholder="Full name"
                value={formData.name}
                onChange={handleChange}
                required
                className="h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </label>
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-foreground/55">
              Email
              <input
                type="email"
                name="email"
                placeholder="you@kavach.ai"
                value={formData.email}
                onChange={handleChange}
                required
                className="h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-foreground/55">
            Location
            <input
              type="text"
              name="location"
              placeholder="City, district, or coordinates"
              value={formData.location}
              onChange={handleChange}
              required
              className="h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </label>
          <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-foreground/55">
            Incident Type
            <select
              name="complaintType"
              value={formData.complaintType}
              onChange={handleChange}
              className="h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              required
            >
              <option value="">Select category</option>
              {incidentTypes.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-foreground/55">
            Description
            <textarea
              name="description"
              rows={5}
              placeholder="Describe the event, people involved, and immediate needs."
              value={formData.description}
              onChange={handleChange}
              required
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </label>
          <div className="flex flex-col gap-3">
            <Button type="submit" className="shadow-teal-glow" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Complaint"}
            </Button>
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">
              Linked directly to Firebase secure data store.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
