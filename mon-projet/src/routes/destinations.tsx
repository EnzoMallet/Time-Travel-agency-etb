import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { destinations } from "../data/destinations";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Destinations · TimeTravel Agency" },
      { name: "description", content: "Explore our curated collection of luxury time-travel destinations across every century." },
    ],
  }),
  component: DestinationsPage,
});

function DestinationsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 pb-24">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center max-w-2xl mx-auto">
        <div className="text-xs uppercase tracking-[0.3em] text-primary/80">The Collection</div>
        <h1 className="mt-3 font-serif text-5xl md:text-6xl">Choose Your Era</h1>
        <p className="mt-4 text-muted-foreground">
          Three signature journeys, each curated by our chief historian and secured by patented chrono-technology.
        </p>
      </motion.div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {destinations.map((d, i) => (
          <motion.div
            key={d.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <Link
              to="/destinations/$slug"
              params={{ slug: d.slug }}
              className="group block rounded-2xl overflow-hidden glass hover:-translate-y-2 hover:gold-glow transition duration-500"
            >
              <div className="relative h-72 overflow-hidden">
                <img src={d.image} alt={d.name} className="h-full w-full object-cover group-hover:scale-110 transition duration-1000" />
                <div className={`absolute inset-0 bg-gradient-to-t ${d.color}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute top-4 right-4 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-widest text-primary">
                  Danger · {d.danger}
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-[10px] uppercase tracking-widest text-primary">{d.era}</div>
                  <div className="font-serif text-3xl mt-1">{d.name}</div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-muted-foreground min-h-[3rem]">{d.tagline}</p>
                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <div className="font-serif text-2xl gold-text">{d.price.toLocaleString()} TC</div>
                    <div className="text-xs text-muted-foreground mt-1">{d.duration}</div>
                  </div>
                  <span className="text-sm text-primary group-hover:translate-x-1 transition">View →</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}