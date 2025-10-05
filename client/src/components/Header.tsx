import { useState } from "react";
import { Link, useLocation  } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X, Sparkles } from "lucide-react";
import { s } from "node_modules/vite/dist/node/types.d-aGj9QkWt";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [, navigate] = useLocation();
  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2" data-testid="link-home">
            <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl"><Sparkles /></span>
            </div>
            <span className="font-bold text-xl">PristineOrbit</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 mx-2">
            {/*<div className="relative">
              <button
                className="flex items-center gap-1 text-foreground hover-elevate px-3 py-2 rounded-md"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                data-testid="button-services-menu"
              >
                Services
              </button>
              {servicesOpen && (
                <div
                  className="absolute top-full left-0 mt-1 w-56 bg-popover border border-popover-border rounded-md shadow-lg py-2"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link href="/services#leo" className="block px-4 py-2 text-sm hover-elevate" data-testid="link-leo-cleaning">
                    LEO Debris Removal
                  </Link>
                  <Link href="/services#geo" className="block px-4 py-2 text-sm hover-elevate" data-testid="link-geo-servicing">
                    GEO Servicing
                  </Link>
                  <Link href="/services#collision" className="block px-4 py-2 text-sm hover-elevate" data-testid="link-collision-avoidance">
                    Collision Avoidance
                  </Link>
                </div>
              )}
            </div>*/}
            <a
                href="/#services"
                onClick={e => {
                  e.preventDefault();
                  navigate("/");
                  setTimeout(() => {
                    const el = document.getElementById("services");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="text-foreground hover-elevate px-3 py-2 rounded-md"
                data-testid="link-technology"
              >
                Services
              </a>
            <Link href="/technology" className="text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-technology">
              Technology
            </Link>
            <Link href="/mission" className="text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-mission">
              Mission
            </Link>
            <Link href="/about" className="text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-about">
              About
            </Link>
          </nav>

          <div className="hidden md:block">
            <Button asChild data-testid="button-contact">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link href="/services" className="block px-4 py-2 hover-elevate rounded-md" data-testid="link-mobile-services">
              Services
            </Link>
            <Link href="/technology" className="block px-4 py-2 hover-elevate rounded-md" data-testid="link-mobile-technology">
              Technology
            </Link>
            <Link href="/mission" className="block px-4 py-2 hover-elevate rounded-md" data-testid="link-mobile-mission">
              Mission
            </Link>
            <Link href="/about" className="block px-4 py-2 hover-elevate rounded-md" data-testid="link-mobile-about">
              About
            </Link>
            <Link href="/newsroom" className="block px-4 py-2 hover-elevate rounded-md" data-testid="link-mobile-newsroom">
              Newsroom
            </Link>
            <div className="px-4 pt-2">
              <Button asChild className="w-full" data-testid="button-mobile-contact">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
