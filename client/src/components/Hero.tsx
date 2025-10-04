import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Hero_space_debris_removal_90b9854d.png";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Space debris removal operation"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6" data-testid="text-hero-headline">
            Ready to Clear
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold text-primary-foreground/95 mb-8">
            A cleaner orbit. A safer future.<br />Sustainable possibilities.
          </h2>
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              variant="outline"
              asChild
              className="bg-background/10 backdrop-blur-sm border-background/20 text-primary-foreground hover:bg-background/20"
              data-testid="button-explore-services"
            >
              <a
                href="#services"
                onClick={e => {
                  e.preventDefault();
                  const el = document.getElementById('services');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Our Services <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="bg-background/10 backdrop-blur-sm border-background/20 text-primary-foreground hover:bg-background/20"
              data-testid="button-read-mission"
            >
              <Link href="/about">
                Read Our Mission <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
      
      <svg
        className="absolute bottom-0 left-0 right-0 z-20"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{ height: "60px" }}
      >
        <path
          d="M0,60 Q360,0 720,60 T1440,60 L1440,120 L0,120 Z"
          fill="hsl(var(--background))"
        />
      </svg>
    </section>
  );
}
