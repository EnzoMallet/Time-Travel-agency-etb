import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/booking", label: "Book" },
  { to: "/faq", label: "FAQ" },
] as const;

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-40 glass border-b border-primary/10"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="grid place-items-center h-9 w-9 rounded-full bg-gradient-to-br from-primary to-amber-600 gold-glow">
            <Compass className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <div className="font-serif text-lg gold-text tracking-wide">TimeTravel</div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Agency est. 2087</div>
          </div>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm text-muted-foreground hover:text-primary transition-colors relative"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <Link
          to="/booking"
          className="hidden sm:inline-flex items-center rounded-full px-5 py-2 text-sm font-medium bg-gradient-to-r from-primary to-amber-500 text-primary-foreground hover:opacity-90 transition gold-glow"
        >
          Start Your Journey
        </Link>
      </nav>
    </motion.header>
  );
}