import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "wouter";
import techImage from "@assets/generated_images/Technology_spacecraft_technical_diagram_5861dab0.png";

const capabilities = [
  "Multi-orbit debris capture and removal",
  "Advanced robotic manipulation systems",
  "Autonomous navigation and rendezvous",
  "Real-time collision avoidance algorithms",
  "Ion propulsion for efficient orbit changes",
  "Modular mission-configurable platforms",
];

export default function Technology() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src={techImage}
              alt="Multi-orbit debris removal system"
              className="w-full rounded-lg shadow-xl"
              data-testid="img-technology"
            />
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-technology-heading">
              Next-Generation Orbital Cleanup Technology
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              With advanced autonomous systems, precision robotics, and multi-orbit capabilities, we are pioneering the industry's most comprehensive debris removal platform to respond to orbital cleanup needs with unprecedented agility and performance.
            </p>

            <div className="space-y-4 mb-8">
              {capabilities.map((capability, index) => (
                <div key={index} className="flex items-start gap-3" data-testid={`capability-${index}`}>
                  <div className="w-6 h-6 bg-chart-3/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-chart-3" />
                  </div>
                  <p className="text-foreground">{capability}</p>
                </div>
              ))}
            </div>

            <Button size="lg" asChild data-testid="button-explore-technology">
              <Link href="/technology">Explore Our Technology</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
