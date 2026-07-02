import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { AlertTriangle, Calendar, CloudSun, Compass, Crown, Gauge, Users } from "lucide-react";
import { findDestination, type Destination } from "../data/destinations";

export const Route = createFileRoute("/destinations/$slug")({
  loader: ({ params }): Destination => {
    const d = findDestination(params.slug);
    if (!d) throw notFound();
    return d;
  },
  component: DestinationDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="font-serif text-3xl">Destination not found</h1>
      <Link to="/destinations" className="text-primary mt-4 inline-block">Back to destinations</Link>
    </div>
  ),
});

function DestinationDetail() {
  const d = Route.useLoaderData() as Destination;
  return (
    <div>
      <div className="relative h-[70vh] overflow-hidden">
        <img src={d.image} alt={d.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto max-w-6xl w-full px-6 pb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <div className="text-xs uppercase tracking-[0.3em] text-primary">{d.era}</div>
              <h1 className="font-serif text-6xl md:text-7xl mt-3">{d.name}</h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl">{d.tagline}</p>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-serif text-3xl">The Experience</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{d.description}</p>
          </motion.section>

          <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-serif text-3xl">Highlights</h2>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {d.highlights.map((h) => (
                <div key={h} className="glass rounded-xl px-4 py-3 text-sm">✦ {h}</div>
              ))}
            </div>
          </motion.section>

          <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-serif text-3xl">Itinerary</h2>
            <div className="mt-6 space-y-4">
              {d.timeline.map((t, i) => (
                <div key={i} className="flex gap-4 glass rounded-xl p-5">
                  <div className="font-serif gold-text text-xl w-20 shrink-0">{t.year}</div>
                  <div className="text-foreground/90">{t.label}</div>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-serif text-3xl">Activities</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {d.activities.map((a) => (
                <span key={a} className="rounded-full glass gold-border px-4 py-1.5 text-sm">{a}</span>
              ))}
            </div>
          </motion.section>
        </div>

        <aside className="lg:sticky lg:top-24 h-fit space-y-4">
          <div className="glass rounded-2xl p-6 gold-glow">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">From</div>
            <div className="font-serif text-4xl gold-text mt-1">{d.price.toLocaleString()} TC</div>
            <div className="text-xs text-muted-foreground">per traveler · all-inclusive</div>
            <Link
              to="/booking"
              search={{ dest: d.slug }}
              className="mt-5 block text-center rounded-full py-3 bg-gradient-to-r from-primary to-amber-500 text-primary-foreground font-medium hover:opacity-90 transition"
            >
              Book Now
            </Link>
          </div>
          <div className="glass rounded-2xl p-6 space-y-4 text-sm">
            <Row icon={AlertTriangle} label="Danger" value={d.danger} />
            <Row icon={Gauge} label="Time Stability" value={`${d.stability}%`} />
            <Row icon={CloudSun} label="Weather" value={d.weather} />
            <Row icon={Calendar} label="Duration" value={d.duration} />
            <Row icon={Crown} label="Luxury Score" value={"★".repeat(d.luxuryScore)} />
            <Row icon={Users} label="Best for" value={d.bestFor.join(", ")} />
            <Row icon={Compass} label="Era" value={d.era} />
          </div>
        </aside>
      </div>
    </div>
  );
}

function Row({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="h-4 w-4 text-primary" />
      <span className="text-muted-foreground text-xs uppercase tracking-widest">{label}</span>
      <span className="ml-auto text-foreground/90">{value}</span>
    </div>
  );
}