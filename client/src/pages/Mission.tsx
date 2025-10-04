import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Rocket, Shield, Leaf, Sparkles } from "lucide-react";
import debrisImage from "@assets/stock_images/space_debris_floatin_18b7b488.jpg";
import launchImage from "@assets/stock_images/rocket_launch_into_s_8ae8e262.jpg";

const missions = [
  {
    icon: Shield,
    title: "Protect Space Assets",
    description: "Safeguard billions of dollars in satellite infrastructure from collision risks and ensure continuous operation of critical communications, navigation, and Earth observation systems.",
  },
  {
    icon: Leaf,
    title: "Environmental Stewardship",
    description: "Treat Earth's orbital environment as a precious resource, removing harmful debris and preventing the cascade effect that could render space unusable for future generations.",
  },
  {
    icon: Rocket,
    title: "Enable Space Exploration",
    description: "Clear the path for humanity's next chapter in space—from commercial spaceflight to deep space missions—by maintaining safe and accessible orbital highways.",
  },
  {
    icon: Sparkles,
    title: "Advance Technology",
    description: "Pioneer breakthrough technologies in autonomous robotics, orbital mechanics, and space operations that push the boundaries of what's possible in space.",
  },
];

const goals = [
  {
    title: "Remove 10,000 Debris Objects by 2030",
    description: "Significantly reduce collision risk in critical orbital regions through systematic cleanup operations.",
  },
  {
    title: "Zero New Debris Policy",
    description: "Work with operators to ensure all missions follow end-of-life disposal protocols and prevent new debris creation.",
  },
  {
    title: "Global Debris Tracking Network",
    description: "Establish comprehensive monitoring to track and catalog debris down to 1cm in size for better collision prediction.",
  },
  {
    title: "Sustainable Space Standards",
    description: "Lead industry efforts to establish international standards for responsible space operations and debris mitigation.",
  },
];

export default function Mission() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="relative py-20 bg-primary text-primary-foreground overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img src={launchImage} alt="Rocket launch" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-mission-heading">
              Our Mission
            </h1>
            <p className="text-2xl md:text-3xl max-w-4xl mx-auto opacity-95 font-semibold">
              To protect humanity's access to space by actively removing orbital debris and enabling sustainable space operations for generations to come
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <h2 className="text-4xl font-bold mb-6" data-testid="text-problem-heading">
                  The Problem We're Solving
                </h2>
                <div className="space-y-4 text-lg text-muted-foreground">
                  <p>
                    Space debris is one of the most pressing challenges facing the space industry. With collision velocities exceeding 17,500 mph, even a 1cm fragment can be catastrophic.
                  </p>
                  <p>
                    The Kessler Syndrome—a cascade effect where collisions create more debris, leading to more collisions—threatens to make certain orbits unusable within decades.
                  </p>
                  <p>
                    Without intervention, we risk losing access to the orbital infrastructure that modern society depends on: GPS, telecommunications, weather forecasting, and scientific research.
                  </p>
                </div>
              </div>
              <div>
                <img
                  src={debrisImage}
                  alt="Space debris in orbit"
                  className="w-full rounded-lg shadow-xl"
                  data-testid="img-debris"
                />
              </div>
            </div>

            <h2 className="text-4xl font-bold text-center mb-12" data-testid="text-how-heading">
              How We're Making a Difference
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {missions.map((mission, index) => (
                <Card key={index} data-testid={`card-mission-${index}`}>
                  <CardContent className="pt-8 pb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <mission.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-3">{mission.title}</h3>
                    <p className="text-muted-foreground text-lg">{mission.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12" data-testid="text-goals-heading">
              Our 2030 Goals
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {goals.map((goal, index) => (
                <div
                  key={index}
                  className="bg-background p-8 rounded-lg border-l-4 border-primary"
                  data-testid={`goal-${index}`}
                >
                  <h3 className="text-xl font-semibold mb-3">{goal.title}</h3>
                  <p className="text-muted-foreground">{goal.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">A Sustainable Future in Space</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Our vision is clear: a future where space remains accessible, sustainable, and safe for scientific discovery, commercial innovation, and human exploration. Every mission we fly, every piece of debris we remove, brings us closer to that future.
            </p>
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-8">
              <p className="text-lg font-semibold text-primary mb-2">Our Commitment</p>
              <p className="text-muted-foreground">
                We will continue to push the boundaries of what's possible in space debris removal, working tirelessly to protect the orbital environment and ensure that space remains open for all of humanity.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
