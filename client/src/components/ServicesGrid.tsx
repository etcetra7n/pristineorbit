import { Card, CardContent } from "@/components/ui/card";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import leoImage from "@assets/generated_images/LEO_debris_removal_closeup_b383627a.png";
import geoImage from "@assets/generated_images/GEO_satellite_servicing_operation_8ba08d14.png";
import collisionImage from "@assets/generated_images/Collision_avoidance_tracking_center_5540eb5d.png";
import trackingImage from "@assets/generated_images/Debris_tracking_network_visualization_46a01df5.png";
import deorbitImage from "@assets/generated_images/Satellite_deorbiting_sequence_3dac20ba.png";
import sustainabilityImage from "@assets/generated_images/Space_sustainability_clean_orbits_aa3be45a.png";

const services = [
  {
    id: "leo",
    title: "LEO Debris Removal",
    description: "Advanced robotic systems for capturing and removing debris in low Earth orbit",
    longDescription:
      "Our cutting-edge technology enables efficient identification, capture, and deorbiting of space debris in low Earth orbit (LEO). By utilizing autonomous drones and robotic arms, we can safely remove defunct satellites and fragments, reducing collision risks and preserving the orbital environment for future missions.",
    image: leoImage,
  },
  {
    id: "geo",
    title: "GEO Servicing",
    description: "Extending satellite lifespans through in-orbit servicing and maintenance",
    longDescription:
      "Our GEO servicing solutions include refueling, repairs, and upgrades for geostationary satellites. By providing in-orbit maintenance, we help operators extend the operational life of their assets, reduce costs, and minimize space debris generation in this critical orbit.",
    image: geoImage,
  },
  {
    id: "collision",
    title: "Orbital Lane Reclamation",
    description: "Real-time tracking and maneuvering to prevent orbital collisions",
    longDescription:
      "Turning cluttered orbits into reusable real estate Your solution doesn’t just clean space — it reclaims valuable orbital lanes for reuse by future satellites. Think of it as urban renewal for space: clearing out defunct satellites to free up “prime orbital property,” allowing satellite operators to deploy assets in high-demand altitudes without redesigning trajectories around junk.",
    image: collisionImage,
  },
  {
    id: "tracking",
    title: "Debris Signature Mapping",
    description: "Comprehensive monitoring of space debris using ground and space-based sensors",
    longDescription:
      "Real-time behavior tracking to anticipate dangerous movements The system includes an AI-powered module that tracks and analyzes the motion, spin, and surface irregularities of space debris in real time. Rather than just reacting to debris, this module predicts its future movements, which helps to prevent failed capture attempts or unexpected collisions",
    image: trackingImage,
  },
  {
    id: "deorbit",
    title: "Satellite Deorbiting",
    description: "Safe and controlled end-of-life satellite removal from operational orbits",
    longDescription:
      "Once captured, the servicer satellite lowers the orbit of the debrisusing controlled thrust. This ensures the debris re-enters Earth’s atmosphere and burns up safely, preventing further pollution of space",
    image: deorbitImage,
  },
  {
    id: "sustainability",
    title: "Space Sustainability",
    description: "Long-term orbital management for a sustainable space environment",
    longDescription:
      "We provide strategic planning and implementation of sustainable practices for satellite operators and space agencies. Our services include debris mitigation strategies, end-of-life planning, and advocacy for international space sustainability policies.",
    image: sustainabilityImage,
  },
];

import React, { useState } from "react";

export default function ServicesGrid() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-services-heading">
            Protecting Space Assets Across All Orbits
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From low Earth orbit to geostationary, we deliver comprehensive debris removal and satellite servicing solutions trusted by governments and commercial operators worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const isExpanded = expanded === service.id;
            return (
              <Card
                key={service.id}
                className={`group hover-elevate transition-all duration-300 overflow-hidden ${isExpanded ? "ring-2 ring-primary" : ""}`}
                data-testid={`card-service-${service.id}`}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <button
                    type="button"
                    onClick={() => handleToggle(service.id)}
                    className="inline-flex items-center text-primary font-medium hover-elevate px-2 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    aria-expanded={isExpanded}
                    aria-controls={`service-desc-${service.id}`}
                    data-testid={`link-service-${service.id}`}
                  >
                    {isExpanded ? "Show Less" : "Learn More"} <ArrowDown className="ml-2 w-4 h-4" />
                  </button>
                  {isExpanded && (
                    <div
                      id={`service-desc-${service.id}`}
                      className="mt-4 text-base text-foreground bg-muted/40 rounded p-4 animate-fade-in"
                      data-testid={`longdesc-service-${service.id}`}
                    >
                      {service.longDescription}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
