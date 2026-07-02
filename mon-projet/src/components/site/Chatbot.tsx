import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";

type Msg = { role: "user" | "bot"; text: string };

const suggestions = [
  "Which destination is safest?",
  "How much does Paris cost?",
  "Is the Cretaceous dangerous?",
  "I love art — what should I choose?",
  "How do bookings work?",
  "Can I meet Michelangelo?",
];

function reply(input: string): string {
  const q = input.toLowerCase();
  const has = (...k: string[]) => k.some((x) => q.includes(x));

  if (has("safe", "safest", "danger")) {
    if (has("cretaceous", "dinosaur"))
      return "The Cretaceous is our highest-risk itinerary (danger: High). Guests remain on a reinforced Skydeck escorted by armed chrono-rangers. Every traveler is insured through Chrono-Insurance Ltd.";
    return "Paris 1889 is our safest expedition — 98% temporal stability, low danger rating, and full concierge protection at every step.";
  }
  if (has("price", "cost", "how much", "credit")) {
    if (has("paris")) return "Paris 1889 is 4,900 Temporal Credits for a 3-day journey, all-inclusive.";
    if (has("florence")) return "Florence 1504 is 5,700 Temporal Credits for 4 days, including your Palazzo Pitti suite.";
    if (has("cretaceous", "dinosaur")) return "The Cretaceous expedition is 8,900 Temporal Credits for 2 days on the Skydeck.";
    return "Our journeys range from 4,900 to 8,900 Temporal Credits. Would you like a personal recommendation?";
  }
  if (has("art", "painting", "michelangelo", "leonardo", "renaissance")) {
    return "Florence 1504 is our art connoisseur's favorite. You'll witness the unveiling of the David and tour Leonardo's workshop with a private curator.";
  }
  if (has("dinosaur", "cretaceous", "prehistoric", "t-rex", "trex")) {
    return "The Cretaceous itinerary places you 40m above a living prehistoric forest. Expect T. rex at sunrise and pterosaurs at dusk — thrilling and fully supervised.";
  }
  if (has("paris", "eiffel", "belle époque", "belle epoque")) {
    return "Paris 1889 immerses you in the Belle Époque — Eiffel inauguration, the Universal Exhibition, and couture at Worth. 3 days of pure luxury.";
  }
  if (has("luxury", "premium", "vip", "concierge")) {
    return "For a five-star luxury experience, Paris 1889 is unrivaled — Ritz suite, private opera box, and a bespoke wardrobe fitting.";
  }
  if (has("adventure", "extreme", "thrill")) {
    return "You'll love the Cretaceous. It's our most adrenaline-rich expedition — recommended for seasoned adventurers.";
  }
  if (has("history", "historian")) {
    return "History lovers gravitate to Paris 1889 or Florence 1504 — both offer unmatched cultural immersion.";
  }
  if (has("book", "booking", "reserv", "how do")) {
    return "Booking is simple: pick your destination, complete the form, and receive your Chrono Passport with QR code and departure countdown.";
  }
  if (has("change history", "paradox", "kill", "alter")) {
    return "Our TÜV-Chrono charter forbids historical interference. Our stabilizers prevent paradoxes — any deviation is auto-corrected before it propagates.";
  }
  if (has("souvenir", "bring back", "object")) {
    return "Yes — approved period souvenirs (up to 2kg) may return with you, after chrono-decontamination.";
  }
  if (has("meet", "people", "michelangelo", "medici")) {
    return "Florence 1504 includes a scheduled private audience with the Medici court and workshop time with Michelangelo's studio.";
  }
  if (has("future")) {
    return "Forward-time expeditions are currently in beta. Join our waitlist and we'll contact you when the 2287 collection opens.";
  }
  if (has("hello", "hi", "hey", "bonjour")) {
    return "Welcome to TimeTravel Agency. I'm your Concierge — where in time would you like to go?";
  }
  return "Excellent question. I can help you compare destinations, prices, safety and the booking process. What matters most to you — luxury, art, or adventure?";
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "bot", text: "Welcome to TimeTravel Agency. I'm your AI Concierge — how may I curate your journey today?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t) return;
    setMessages((m) => [...m, { role: "user", text: t }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", text: reply(t) }]);
      setTyping(false);
    }, 700 + Math.random() * 500);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring" }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-to-br from-primary to-amber-600 grid place-items-center gold-glow"
        aria-label="Open AI concierge"
      >
        <MessageCircle className="h-6 w-6 text-primary-foreground" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-24 right-6 z-50 w-[min(400px,calc(100vw-2rem))] h-[560px] max-h-[80vh] glass rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-primary/15 bg-gradient-to-r from-primary/10 to-transparent">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-amber-600 grid place-items-center">
                  <Sparkles className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">TimeTravel AI Concierge</div>
                  <div className="text-[10px] uppercase tracking-wider text-primary/70">Online · Ready to assist</div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-primary">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
                >
                  <div
                    className={
                      m.role === "user"
                        ? "max-w-[80%] rounded-2xl rounded-br-sm px-4 py-2 text-sm bg-gradient-to-br from-primary to-amber-500 text-primary-foreground"
                        : "max-w-[85%] rounded-2xl rounded-bl-sm px-4 py-2 text-sm bg-secondary/70 text-foreground border border-primary/10"
                    }
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex gap-1 px-2">
                  <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" />
                  <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce [animation-delay:120ms]" />
                  <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce [animation-delay:240ms]" />
                </div>
              )}

              {messages.length <= 1 && (
                <div className="pt-2">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Suggested</div>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="text-xs rounded-full border border-primary/30 px-3 py-1.5 text-foreground/80 hover:bg-primary/10 hover:text-primary transition"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t border-primary/15 p-3 flex items-center gap-2 bg-background/40"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything about time travel..."
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none px-3 py-2"
              />
              <button
                type="submit"
                className="h-9 w-9 grid place-items-center rounded-full bg-gradient-to-br from-primary to-amber-600 text-primary-foreground hover:opacity-90"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}