import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-primary/10 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="font-serif text-2xl gold-text">TimeTravel</div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Curated luxury expeditions across every century — safely, discreetly, unforgettably.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-primary/80 mb-3">Explore</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/destinations" className="hover:text-primary">Destinations</Link></li>
            <li><Link to="/booking" className="hover:text-primary">Booking</Link></li>
            <li><Link to="/faq" className="hover:text-primary">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-primary/80 mb-3">Bureau</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Geneva · Kyoto · New York</li>
            <li>concierge@timetravel.agency</li>
            <li>+41 22 000 2087</li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-primary/80 mb-3">Assurances</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Chrono-Insurance Ltd.</li>
            <li>Temporal Ethics Charter</li>
            <li>IATA-Chrono Certified</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary/10 py-6 text-center text-xs text-muted-foreground">
        © 2087 TimeTravel Agency. All eras reserved.
      </div>
    </footer>
  );
}