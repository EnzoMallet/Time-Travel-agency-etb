import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Shield, Sparkles, Star } from "lucide-react";
import { destinations } from "../data/destinations";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,oklch(0.35_0.15_260/0.6),transparent_60%)]" />
          {/* Portal */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.5, scale: 1 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            className="absolute left-1/2 top-32 -translate-x-1/2 h-[520px] w-[520px] rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, oklch(0.82 0.14 88 / 0.35), oklch(0.35 0.15 260 / 0.35), oklch(0.82 0.14 88 / 0.35))",
              filter: "blur(60px)",
            }}
          />
          <motion.div
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute left-1/2 top-32 -translate-x-1/2 h-[520px] w-[520px] rounded-full border border-primary/20"
          />
          <motion.div
            aria-hidden
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute left-1/2 top-32 -translate-x-1/2 h-[380px] w-[380px] rounded-full border border-primary/30"
          />
        </div>

        <div className="mx-auto max-w-6xl px-6 pt-24 pb-32 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-primary/90"
          >
            <Sparkles className="h-3.5 w-3.5" /> Est. 2087 · Geneva
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 font-serif text-6xl md:text-8xl leading-[1.02] tracking-tight"
          >
            Travel <span className="gold-text">Beyond</span> Time
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground"
          >
            Discover history. Visit the future. Create unforgettable memories with the world's first fully insured luxury time-travel concierge.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-4 justify-center"
          >
            <Link
              to="/booking"
              className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 bg-gradient-to-r from-primary to-amber-500 text-primary-foreground font-medium gold-glow hover:scale-[1.02] transition"
            >
              Start Your Journey <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
            </Link>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 glass gold-border text-foreground hover:text-primary transition"
            >
              Explore Destinations
            </Link>
          </motion.div>

          {/* Stats */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              ["12,480+", "Chrono-Journeys"],
              ["99.8%", "Return Rate"],
              ["87", "Certified Eras"],
              ["4.98★", "Guest Rating"],
            ].map(([n, l], i) => (
              <motion.div
                key={l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-2xl p-6"
              >
                <div className="font-serif text-3xl gold-text">{n}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.3em] text-primary/80">Why TimeTravel</div>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">A different order of journey.</h2>
          <p className="mt-4 text-muted-foreground">
            Two decades of chrono-engineering, an obsession with discretion, and concierge standards inherited from the world's finest houses.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { icon: Shield, title: "Safe Temporal Tech", body: "Patented Kessler-field stabilizers guarantee 98% temporal integrity on every itinerary." },
            { icon: Star, title: "Five-Star Concierge", body: "One dedicated chrono-butler per guest. Wardrobe, meals and audiences arranged in-period." },
            { icon: Compass, title: "Certified Historians", body: "Every expedition is led by a doctoral historian and an armed chrono-ranger detail." },
          ].map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-8 hover:-translate-y-1 transition"
            >
              <c.icon className="h-6 w-6 text-primary" />
              <div className="mt-4 font-serif text-2xl">{c.title}</div>
              <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DESTINATIONS PREVIEW */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary/80">The Collection</div>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl">Featured Destinations</h2>
          </div>
          <Link to="/destinations" className="hidden md:inline-flex text-sm text-primary hover:opacity-80">
            View all →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {destinations.map((d, i) => (
            <motion.div
              key={d.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                to="/destinations/$slug"
                params={{ slug: d.slug }}
                className="group block rounded-2xl overflow-hidden glass hover:-translate-y-1 transition"
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={d.image} alt={d.name} className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${d.color}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-[10px] uppercase tracking-widest text-primary">{d.era}</div>
                    <div className="font-serif text-2xl mt-1">{d.name}</div>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm text-muted-foreground line-clamp-2">{d.tagline}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="font-serif text-lg gold-text">{d.price.toLocaleString()} TC</span>
                    <span className="text-xs text-muted-foreground">{d.duration}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-primary/80">Guests</div>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Voices from every century.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { q: "The unveiling of the David — I wept. Flawless from booking to return jump.", n: "Isabelle R.", r: "Florence 1504" },
            { q: "Absolute white-glove service. My wife still talks about the opera night.", n: "Marcus V.", r: "Paris 1889" },
            { q: "A T. rex, at sunrise, ten metres away. Nothing else compares.", n: "Dr. K. Osei", r: "Cretaceous" },
          ].map((t, i) => (
            <motion.div
              key={t.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-8"
            >
              <div className="flex text-primary">{"★★★★★".split("").map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}</div>
              <p className="mt-4 font-serif text-lg leading-relaxed">"{t.q}"</p>
              <div className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">{t.n} · {t.r}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PARTNERS */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="glass rounded-2xl p-10">
          <div className="text-center text-xs uppercase tracking-[0.3em] text-primary/80 mb-6">In partnership with</div>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-muted-foreground font-serif text-xl">
            <span>Ritz Paris</span>
            <span>· Cartier ·</span>
            <span>Rolls-Royce Chrono</span>
            <span>· CERN ·</span>
            <span>Aman Resorts</span>
          </div>
        </div>
      </section>
    </div>
  );
}
