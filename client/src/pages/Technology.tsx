import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  Cpu, 
  Radio, 
  Zap, 
  Shield, 
  Eye, 
  Layers,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import roboticImage from "@assets/stock_images/robotic_arm_in_space_047275d5.jpg";
import propulsionImage from "@assets/stock_images/advanced_spacecraft__93d6452c.jpg";
import trackingImage from "@assets/stock_images/satellite_navigation_c6f8b46d.jpg";
import aiImage from "@assets/stock_images/artificial_intellige_42f9f8fe.jpg";
import techDiagram from "@assets/generated_images/Technology_spacecraft_technical_diagram_5861dab0.png";

const platforms = [
  {
    name: "Vanguard Series",
    description: "Heavy-duty debris capture platform for LEO operations",
    capabilities: ["10-500kg debris capture", "Autonomous navigation", "Multi-target missions"],
    status: "Operational",
  },
  {
    name: "Sentinel GEO",
    description: "Geostationary orbit servicing and debris removal",
    capabilities: ["Satellite life extension", "Deorbiting services", "Inspection missions"],
    status: "Operational",
  },
  {
    name: "Nexus Multi-Orbit",
    description: "Next-generation platform for LEO to GEO operations",
    capabilities: ["Orbit transfer capability", "Extended mission duration", "Modular payload bay"],
    status: "In Development",
  },
];

const coreSystems = [
  {
    icon: Cpu,
    title: "Autonomous AI Systems",
    description: "Advanced machine learning algorithms enable real-time decision making, target identification, and collision avoidance without ground intervention.",
    image: aiImage,
  },
  {
    icon: Radio,
    title: "Precision Robotics",
    description: "Multi-degree-of-freedom robotic arms with haptic feedback and sub-centimeter positioning accuracy for safe debris capture.",
    image: roboticImage,
  },
  {
    icon: Zap,
    title: "Ion Propulsion",
    description: "High-efficiency electric propulsion systems provide precise orbit changes and extended mission durations with minimal fuel requirements.",
    image: propulsionImage,
  },
  {
    icon: Eye,
    title: "Advanced Sensors",
    description: "LiDAR, optical cameras, and radar systems provide 360-degree situational awareness and accurate debris characterization.",
    image: trackingImage,
  },
];

const capabilities = [
  { icon: Shield, title: "Active Collision Avoidance", description: "Real-time trajectory adjustment to prevent debris impacts" },
  { icon: Layers, title: "Multi-Debris Capture", description: "Sequential capture of multiple targets in single mission" },
  { icon: CheckCircle2, title: "Controlled Deorbit", description: "Safe atmospheric reentry for captured debris" },
  { icon: Radio, title: "Ground Network Integration", description: "Seamless coordination with tracking stations worldwide" },
];

const specs = [
  { label: "Operational Altitude Range", value: "400 - 36,000 km" },
  { label: "Maximum Delta-V Capability", value: "2,500 m/s" },
  { label: "Debris Capture Range", value: "0.5kg - 500kg" },
  { label: "Mission Duration", value: "Up to 5 years" },
  { label: "Positioning Accuracy", value: "±2 cm" },
  { label: "Communication Latency", value: "<0.5 seconds (LEO)" },
];

export default function TechnologyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="relative py-20 bg-primary text-primary-foreground overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img src={techDiagram} alt="Technology diagram" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-technology-heading">
              Our Technology
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-95">
              Pioneering autonomous systems for safe, efficient orbital debris removal across all orbit regimes
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" data-testid="text-platforms-heading">
                Spacecraft Platforms
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Purpose-built vehicles designed for different orbital environments and mission requirements
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {platforms.map((platform, index) => (
                <Card key={index} data-testid={`card-platform-${index}`}>
                  <CardContent className="pt-8 pb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-semibold">{platform.name}</h3>
                      <Badge variant={platform.status === "Operational" ? "default" : "secondary"}>
                        {platform.status}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-6">{platform.description}</p>
                    <div className="space-y-2">
                      {platform.capabilities.map((cap, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-chart-3 flex-shrink-0" />
                          <span className="text-sm">{cap}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" data-testid="text-core-systems-heading">
                Core Technology Systems
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Integrated systems working together to enable safe and efficient debris removal
              </p>
            </div>

            <div className="space-y-16">
              {coreSystems.map((system, index) => (
                <div
                  key={index}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                  data-testid={`system-${index}`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                      <system.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">{system.title}</h3>
                    <p className="text-lg text-muted-foreground">{system.description}</p>
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <img
                      src={system.image}
                      alt={system.title}
                      className="w-full rounded-lg shadow-xl"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" data-testid="text-capabilities-heading">
                Key Capabilities
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {capabilities.map((capability, index) => (
                <Card key={index} className="text-center" data-testid={`card-capability-${index}`}>
                  <CardContent className="pt-8 pb-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <capability.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{capability.title}</h3>
                    <p className="text-sm text-muted-foreground">{capability.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" data-testid="text-specifications-heading">
                Technical Specifications
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {specs.map((spec, index) => (
                <div
                  key={index}
                  className="bg-background p-6 rounded-lg border"
                  data-testid={`spec-${index}`}
                >
                  <p className="text-sm text-muted-foreground mb-2">{spec.label}</p>
                  <p className="text-2xl font-bold text-primary">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="bg-gradient-to-br from-primary/5 to-chart-2/5 border-primary/20">
              <CardContent className="pt-12 pb-12 text-center">
                <h2 className="text-3xl font-bold mb-4">Innovation Pipeline</h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  We're continuously advancing our technology with next-generation systems including swarm robotics, improved AI autonomy, and expanded multi-orbit capabilities.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" asChild data-testid="button-contact-tech">
                    <Link href="/contact">
                      Discuss Your Needs <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild data-testid="button-newsroom-tech">
                    <Link href="/newsroom">
                      Latest Tech Updates
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
