import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ · TimeTravel Agency" },
      { name: "description", content: "Answers about safety, paradoxes, souvenirs and booking your time-travel expedition." },
    ],
  }),
  component: FAQPage,
});

const faqs = [
  { q: "Can I change history?", a: "No. Our TÜV-Chrono charter forbids historical interference, and Kessler-field stabilizers auto-correct any deviation before it propagates. Guests observe; they do not alter." },
  { q: "Can I meet historical people?", a: "Yes — through pre-arranged, in-period audiences. Florence 1504 includes a Medici court audience, and Paris 1889 features scheduled encounters at the Universal Exhibition." },
  { q: "Can I bring souvenirs back?", a: "Approved period items up to 2kg may return with you, subject to chrono-decontamination. Living organisms and paradox-class artefacts are strictly forbidden." },
  { q: "Is time travel safe?", a: "Our safety record is 99.8% incident-free across 12,000+ chrono-journeys. Every guest is insured through Chrono-Insurance Ltd. and accompanied by trained rangers." },
  { q: "What happens if I create a paradox?", a: "Paradoxes are impossible under our containment protocol. Any anomaly triggers an automated reset within the local micro-timeline; guests experience no discontinuity." },
  { q: "What should I pack?", a: "Nothing. Your period-appropriate wardrobe is tailored by our in-house atelier and waiting in your suite upon arrival." },
];

function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
        <div className="text-xs uppercase tracking-[0.3em] text-primary/80">Frequently Asked</div>
        <h1 className="mt-3 font-serif text-5xl">Everything you might wonder.</h1>
      </motion.div>

      <div className="mt-14 space-y-3">
        {faqs.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="glass rounded-2xl overflow-hidden"
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between text-left px-6 py-5"
            >
              <span className="font-serif text-xl">{f.q}</span>
              <Plus className={`h-5 w-5 text-primary transition ${open === i ? "rotate-45" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
}