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
  ArrowRight,
  Target,
  Recycle,
  Network,
  Wind,
  Magnet,
  Users
} from "lucide-react";
import roboticImage from "@assets/stock_images/robotic_arm_in_space_047275d5.jpg";
import propulsionImage from "@assets/stock_images/advanced_spacecraft__93d6452c.jpg";
import trackingImage from "@assets/stock_images/satellite_navigation_c6f8b46d.jpg";
import aiImage from "@assets/stock_images/artificial_intellige_42f9f8fe.jpg";
import techDiagram from "@assets/generated_images/Technology_spacecraft_technical_diagram_5861dab0.png";

const coreApproach = [
  {
    step: "Approach",
    description: "A service satellite navigates close to the dormant, tumbling object using autonomous detection and tracking systems.",
  },
  {
    step: "Despin",
    description: "Using robotic arms, magnetic tethers, or controlled thruster jets, the rotation of the satellite is slowed down until it's stable.",
  },
  {
    step: "Deorbit",
    description: "Once stable, it is guided into Earth's atmosphere, where it burns up safely.",
  },
];

const keyDifferentiators = [
  {
    icon: Zap,
    title: "Dual-Mode Propulsion",
    description: "Combines high-thrust chemical rockets with high-efficiency electric propulsion in one system using a single propellant in two modes: fast maneuvers and long-term station-keeping, reducing overall mass.",
    image: propulsionImage,
  },
  {
    icon: Shield,
    title: "Self-Healing Polymers",
    description: "Advanced materials like epoxy resins with microcapsules, polyurethanes, and ionomer-based polymers that can automatically repair damage from micrometeoroids or small debris impacts, extending operational life.",
    image: roboticImage,
  },
  {
    icon: Network,
    title: "Satellite Network Data",
    description: "Leverages real-time inputs from neighboring satellites to create a distributed sensing network, improving accuracy in locating and tracking debris while reducing reliance on ground tracking alone.",
    image: trackingImage,
  },
];

const removalMethods = {
  passive: [
    { name: "Drag Devices", description: "Balloons and sails that increase resistance so debris falls back faster" },
    { name: "Electrodynamic Tethers", description: "Use magnetic fields to slowly push debris into lower orbits" },
    { name: "Solar Sails", description: "Harness sunlight to gradually deorbit objects" },
  ],
  active: [
    { name: "Robotic Arms & Claws", description: "Grab large objects and guide them into safe orbits" },
    { name: "Nets & Harpoons", description: "Capture or pierce debris and drag it into re-entry" },
    { name: "Ion Beam Shepherd", description: "Push debris without touching it, saving fuel and avoiding damage" },
    { name: "Magnetic Capture", description: "Non-contact capture for metallic debris" },
  ],
};

const uniqueFeatures = [
  {
    icon: Target,
    title: "Orbital Lane Reclamation",
    description: "Turning cluttered orbits into reusable real estate, reclaiming valuable orbital lanes for reuse by future satellites—like urban renewal for space.",
  },
  {
    icon: Recycle,
    title: "Space Debris Harvesting",
    description: "Every piece of junk becomes a future resource. Capture and catalogue materials for potential reuse in on-orbit manufacturing, repair, or refueling.",
  },
  {
    icon: Layers,
    title: "Modular Attach-and-Go",
    description: "Universal interface allows docking onto a wide variety of dead satellites without pre-installed cooperation hardware—zero dependency on legacy designs.",
  },
  {
    icon: Users,
    title: "Cooperative Swarm Dynamics",
    description: "Swarm of smaller, independent micro-chasers that communicate and coordinate for simultaneous removal of multiple debris pieces.",
  },
  {
    icon: Eye,
    title: "Debris Signature Mapping",
    description: "AI-powered module tracks and analyzes motion, spin, and surface irregularities in real time to predict future movements and prevent failed captures.",
  },
  {
    icon: Wind,
    title: "Debris Neutralization",
    description: "Non-contact stabilization using electromagnetic pulses or gas jets to 'pacify' spinning debris from a distance before physical engagement.",
  },
];

const systemFeatures = [
  {
    number: "01",
    title: "Autonomous Debris Detection & Tracking",
    description: "Equipped with radar, LiDAR, and optical cameras to locate non-functional satellites and debris with precision.",
  },
  {
    number: "02",
    title: "Orbital Rendezvous & Docking",
    description: "Precise orbital maneuvers approach targets safely. Docking mechanisms using robotic arms, nets, or magnetic devices capture and secure debris.",
  },
  {
    number: "03",
    title: "De-orbit Capability",
    description: "Once captured, the servicer satellite lowers the orbit of debris using controlled thrust, ensuring safe atmospheric re-entry and burn-up.",
  },
  {
    number: "04",
    title: "Reaction Force Countering",
    description: "Special thrusters counter reaction forces during de-orbit operations, allowing the servicer to remain in its designated orbit.",
  },
  {
    number: "05",
    title: "Multi-use Design",
    description: "Designed to handle multiple debris objects in a single mission. Modular and refuelable design makes it reusable for long-term operations.",
  },
  {
    number: "06",
    title: "Collision Avoidance System",
    description: "Autonomous path adjustments maintain safety during rendezvous and debris capture operations.",
  },
  {
    number: "07",
    title: "Ground Control Link",
    description: "Maintains constant communication with mission control using secure and encrypted data transmission for safe command execution.",
  },
  {
    number: "08",
    title: "Sustainability Focus",
    description: "Ensures safer and more sustainable Low Earth Orbit (LEO) for future missions with carbon-negative mission architecture.",
  },
  {
    number: "09",
    title: "Fuel Efficiency",
    description: "Uses dual-mode propulsion method combining chemical and electric systems for optimal fuel efficiency across different mission phases.",
  },
  {
    number: "10",
    title: "Scalable Architecture",
    description: "Can be scaled up to handle larger satellites or adapted for higher orbits, serving as foundation for future space-cleaning fleets.",
  },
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
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center" data-testid="text-technology-heading">
              Integrated Despinning and Propulsion
            </h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto opacity-95 text-center mb-8">
              Optimizing Orbit Cleanup with Precision and Efficiency
            </p>
            <p className="text-lg max-w-3xl mx-auto opacity-90 text-center">
              Active Debris Removal through despinning — stabilizing tumbling satellites before capture, making space cleanup safer and more efficient.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" data-testid="text-problem-heading">
                The Problem: Space is Becoming Crowded
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Low Earth Orbit is crowded with thousands of dormant satellites tumbling uncontrollably at high speeds, making them extremely dangerous and difficult to capture.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {coreApproach.map((item, index) => (
                <Card key={index} data-testid={`card-approach-${index}`}>
                  <CardContent className="pt-8 pb-6">
                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                      {index + 1}
                    </div>
                    <h3 className="text-2xl font-semibold mb-3">{item.step}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-gradient-to-r from-chart-2/10 to-chart-3/10 border border-chart-2/20 rounded-lg p-8 text-center">
              <p className="text-lg font-semibold mb-2">Our Solution</p>
              <p className="text-muted-foreground">
                Instead of trying to grab a tumbling satellite directly, we first stabilize it. Think of it like calming a spinning top before picking it up. Once the satellite's uncontrolled rotation is reduced, it becomes much easier—and safer—to de-orbit it.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" data-testid="text-differentiators-heading">
                What Makes Us Different
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Three key innovations that set our technology apart from existing solutions
              </p>
            </div>

            <div className="space-y-16">
              {keyDifferentiators.map((diff, index) => (
                <div
                  key={index}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                  data-testid={`differentiator-${index}`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                      <diff.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">{diff.title}</h3>
                    <p className="text-lg text-muted-foreground">{diff.description}</p>
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <img
                      src={diff.image}
                      alt={diff.title}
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
              <h2 className="text-4xl font-bold mb-4" data-testid="text-methods-heading">
                Debris Removal Methods
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <Card>
                <CardContent className="pt-8 pb-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-chart-3/20 rounded-full flex items-center justify-center">
                      <Wind className="w-6 h-6 text-chart-3" />
                    </div>
                    <h3 className="text-2xl font-bold">Passive Methods</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Reduce the time debris stays in orbit, preventing long-term collision risks
                  </p>
                  <div className="space-y-3">
                    {removalMethods.passive.map((method, index) => (
                      <div key={index} className="flex gap-3">
                        <CheckCircle2 className="w-5 h-5 text-chart-3 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold">{method.name}</p>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-8 pb-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                      <Target className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold">Active Methods</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Directly remove large, dangerous debris through active intervention
                  </p>
                  <div className="space-y-3">
                    {removalMethods.active.map((method, index) => (
                      <div key={index} className="flex gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold">{method.name}</p>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" data-testid="text-usp-heading">
                Unique Value Propositions
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Revolutionary features that make our solution the most advanced debris removal system
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {uniqueFeatures.map((feature, index) => (
                <Card key={index} data-testid={`card-usp-${index}`}>
                  <CardContent className="pt-8 pb-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <feature.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 bg-primary/10 border border-primary/20 rounded-lg p-6 text-center">
              <p className="text-lg font-semibold text-primary mb-2">Carbon-Negative Mission Architecture</p>
              <p className="text-muted-foreground">
                Our mission is designed to be carbon-negative throughout its lifecycle through eco-friendly launches, in-orbit refueling, and modular reusability—cleaning the sky without dirtying the Earth.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" data-testid="text-features-heading">
                Complete System Features
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {systemFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex gap-4 bg-card border rounded-lg p-6 hover-elevate transition-all"
                  data-testid={`feature-${index}`}
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                      {feature.number}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-primary/5 to-chart-2/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Learn More?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our integrated despinning and dual-mode propulsion system represents the future of active debris removal. Let's discuss how we can help protect your space assets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild data-testid="button-contact-tech">
                <Link href="/contact">
                  Contact Our Team <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild data-testid="button-mission-tech">
                <Link href="/mission">
                  Our Mission
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
