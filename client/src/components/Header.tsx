import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X, Sparkles } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2" data-testid="link-home">
            <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl"><Sparkles /></span>
            </div>
            <span className="font-bold text-xl">PristineOrbit</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            <div className="relative">
              <button
                className="flex items-center gap-1 text-foreground hover-elevate px-3 py-2 rounded-md"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                data-testid="button-services-menu"
              >
                Services <ChevronDown className="w-4 h-4" />
              </button>
              {servicesOpen && (
                <div
                  className="absolute top-full left-0 mt-1 w-56 bg-popover border border-popover-border rounded-md shadow-lg py-2"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <a href="/services#leo" className="block px-4 py-2 text-sm hover-elevate" data-testid="link-leo-cleaning">
                    LEO Debris Removal
                  </a>
                  <a href="/services#geo" className="block px-4 py-2 text-sm hover-elevate" data-testid="link-geo-servicing">
                    GEO Servicing
                  </a>
                  <a href="/services#collision" className="block px-4 py-2 text-sm hover-elevate" data-testid="link-collision-avoidance">
                    Collision Avoidance
                  </a>
                </div>
              )}
            </div>
            <a href="/technology" className="text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-technology">
              Technology
            </a>
            <a href="/mission" className="text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-mission">
              Mission
            </a>
            <a href="/about" className="text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-about">
              About
            </a>
            <a href="/newsroom" className="text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-newsroom">
              Newsroom
            </a>
          </nav>

          <div className="hidden md:block">
            <Button asChild data-testid="button-contact">
              <a href="/contact">Contact Us</a>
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
            <a href="/services" className="block px-4 py-2 hover-elevate rounded-md" data-testid="link-mobile-services">
              Services
            </a>
            <a href="/technology" className="block px-4 py-2 hover-elevate rounded-md" data-testid="link-mobile-technology">
              Technology
            </a>
            <a href="/mission" className="block px-4 py-2 hover-elevate rounded-md" data-testid="link-mobile-mission">
              Mission
            </a>
            <a href="/about" className="block px-4 py-2 hover-elevate rounded-md" data-testid="link-mobile-about">
              About
            </a>
            <a href="/newsroom" className="block px-4 py-2 hover-elevate rounded-md" data-testid="link-mobile-newsroom">
              Newsroom
            </a>
            <div className="px-4 pt-2">
              <Button asChild className="w-full" data-testid="button-mobile-contact">
                <a href="/contact">Contact Us</a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
