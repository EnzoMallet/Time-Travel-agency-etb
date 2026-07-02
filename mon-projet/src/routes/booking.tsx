import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { CheckCircle2, QrCode } from "lucide-react";
import { destinations } from "../data/destinations";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Book Your Journey · TimeTravel Agency" },
      { name: "description", content: "Reserve your luxury time-travel expedition. Receive your Chrono Passport and QR-coded departure countdown." },
    ],
  }),
  validateSearch: (s: Record<string, unknown>) => ({ dest: (s.dest as string) ?? "" }),
  component: BookingPage,
});

type Form = {
  firstName: string;
  lastName: string;
  email: string;
  travelers: number;
  destination: string;
  date: string;
  duration: string;
  budget: number;
  adventure: number;
  interests: string[];
  requests: string;
};

const interestList = ["Art", "History", "Adventure", "Gastronomy", "Nature", "Architecture"];

function BookingPage() {
  const { dest } = Route.useSearch();
  const [form, setForm] = useState<Form>({
    firstName: "",
    lastName: "",
    email: "",
    travelers: 1,
    destination: dest || "",
    date: "",
    duration: "",
    budget: 6000,
    adventure: 3,
    interests: [],
    requests: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<null | { number: string; dest: string; date: string; name: string }>(null);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.destination) e.destination = "Choose a destination";
    if (!form.date) e.date = "Choose a date";
    else if (new Date(form.date) <= new Date()) e.date = "Date must be in the future";
    const chosen = destinations.find((d) => d.slug === form.destination);
    if (chosen && form.budget < chosen.price) e.budget = `Below minimum for ${chosen.name} (${chosen.price} TC)`;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const number = "TT-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    setConfirmed({ number, dest: form.destination, date: form.date, name: `${form.firstName} ${form.lastName}` });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (confirmed) return <Confirmation {...confirmed} destSlug={confirmed.dest} />;

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="text-xs uppercase tracking-[0.3em] text-primary/80">Reserve</div>
        <h1 className="mt-3 font-serif text-5xl">Book Your Journey</h1>
        <p className="mt-3 text-muted-foreground">Fill in your details — our concierge team will confirm within one hour.</p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        onSubmit={submit}
        className="mt-12 glass rounded-3xl p-8 space-y-6"
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="First name" error={errors.firstName}>
            <input className={input} value={form.firstName} onChange={(e) => set("firstName", e.target.value)} />
          </Field>
          <Field label="Last name" error={errors.lastName}>
            <input className={input} value={form.lastName} onChange={(e) => set("lastName", e.target.value)} />
          </Field>
        </div>
        <Field label="Email" error={errors.email}>
          <input type="email" className={input} value={form.email} onChange={(e) => set("email", e.target.value)} />
        </Field>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Destination" error={errors.destination}>
            <select className={input} value={form.destination} onChange={(e) => set("destination", e.target.value)}>
              <option value="">Select an era…</option>
              {destinations.map((d) => (
                <option key={d.slug} value={d.slug}>{d.name} — {d.era}</option>
              ))}
            </select>
          </Field>
          <Field label="Travelers">
            <input type="number" min={1} max={8} className={input} value={form.travelers} onChange={(e) => set("travelers", Number(e.target.value))} />
          </Field>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Travel date" error={errors.date}>
            <input type="date" className={input} value={form.date} onChange={(e) => set("date", e.target.value)} />
          </Field>
          <Field label="Duration">
            <select className={input} value={form.duration} onChange={(e) => set("duration", e.target.value)}>
              <option value="">Any</option>
              <option>2 Days</option>
              <option>3 Days</option>
              <option>4 Days</option>
              <option>1 Week</option>
            </select>
          </Field>
        </div>

        <Field label={`Budget · ${form.budget.toLocaleString()} TC`} error={errors.budget}>
          <input type="range" min={3000} max={20000} step={100} value={form.budget} onChange={(e) => set("budget", Number(e.target.value))} className="w-full accent-[oklch(0.82_0.14_88)]" />
        </Field>

        <Field label={`Adventure level · ${["Serene", "Gentle", "Balanced", "Bold", "Extreme"][form.adventure - 1]}`}>
          <input type="range" min={1} max={5} value={form.adventure} onChange={(e) => set("adventure", Number(e.target.value))} className="w-full accent-[oklch(0.82_0.14_88)]" />
        </Field>

        <Field label="Interests">
          <div className="flex flex-wrap gap-2">
            {interestList.map((it) => {
              const on = form.interests.includes(it);
              return (
                <button
                  key={it}
                  type="button"
                  onClick={() => set("interests", on ? form.interests.filter((x) => x !== it) : [...form.interests, it])}
                  className={`rounded-full px-4 py-1.5 text-sm border transition ${on ? "bg-primary text-primary-foreground border-primary" : "border-primary/30 text-foreground/80 hover:border-primary/60"}`}
                >
                  {it}
                </button>
              );
            })}
          </div>
        </Field>

        <Field label="Special requests">
          <textarea rows={3} className={input} value={form.requests} onChange={(e) => set("requests", e.target.value)} placeholder="Dietary needs, celebrations, private audiences…" />
        </Field>

        <button type="submit" className="w-full rounded-full py-4 bg-gradient-to-r from-primary to-amber-500 text-primary-foreground font-medium gold-glow hover:opacity-95 transition">
          Confirm Reservation
        </button>
      </motion.form>
    </div>
  );
}

const input =
  "w-full rounded-xl bg-background/40 border border-primary/20 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <div className="mt-2">{children}</div>
      <AnimatePresence>
        {error && (
          <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1 block text-xs text-destructive">
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

function Confirmation({ number, destSlug, date, name }: { number: string; destSlug: string; date: string; name: string }) {
  const dest = destinations.find((d) => d.slug === destSlug)!;
  const [remaining, setRemaining] = useState<string>("");

  useEffect(() => {
    const target = new Date(date).getTime();
    const t = setInterval(() => {
      const diff = target - Date.now();
      if (diff <= 0) return setRemaining("Departure imminent");
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setRemaining(`${d}d ${h}h ${m}m ${s}s`);
    }, 1000);
    return () => clearInterval(t);
  }, [date]);

  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&bgcolor=1a1a2e&color=e8c07a&data=${encodeURIComponent(`TimeTravel:${number}`)}`;

  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }} className="text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
        <h1 className="mt-6 font-serif text-5xl">Journey Confirmed</h1>
        <p className="mt-3 text-muted-foreground">A confirmation has been dispatched to your inbox and to 2087.</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-12 glass rounded-3xl p-8 gold-glow">
        <div className="text-xs uppercase tracking-[0.3em] text-primary/80">Chrono Passport</div>
        <div className="mt-4 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div className="space-y-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Traveler</div>
              <div className="font-serif text-2xl">{name}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Destination</div>
              <div className="font-serif text-2xl gold-text">{dest.name}</div>
              <div className="text-sm text-muted-foreground">{dest.era}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Temporal Booking №</div>
              <div className="font-mono text-lg">{number}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Countdown to departure</div>
              <div className="font-serif text-3xl gold-text">{remaining}</div>
            </div>
          </div>
          <div className="justify-self-center">
            <div className="glass rounded-2xl p-4">
              <img src={qr} alt="Chrono passport QR code" className="w-[180px] h-[180px]" />
              <div className="flex items-center gap-1 justify-center mt-2 text-xs text-muted-foreground">
                <QrCode className="h-3 w-3" /> Scan at portal
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}