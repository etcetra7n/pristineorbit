import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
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
    image: leoImage,
  },
  {
    id: "geo",
    title: "GEO Servicing",
    description: "Extending satellite lifespans through in-orbit servicing and maintenance",
    image: geoImage,
  },
  {
    id: "collision",
    title: "Collision Avoidance",
    description: "Real-time tracking and maneuvering to prevent orbital collisions",
    image: collisionImage,
  },
  {
    id: "tracking",
    title: "Debris Tracking",
    description: "Comprehensive monitoring of space debris using ground and space-based sensors",
    image: trackingImage,
  },
  {
    id: "deorbit",
    title: "Satellite Deorbiting",
    description: "Safe and controlled end-of-life satellite removal from operational orbits",
    image: deorbitImage,
  },
  {
    id: "sustainability",
    title: "Space Sustainability",
    description: "Long-term orbital management for a sustainable space environment",
    image: sustainabilityImage,
  },
];

export default function ServicesGrid() {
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
          {services.map((service) => (
            <Card
              key={service.id}
              className="group hover-elevate transition-all duration-300 overflow-hidden"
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
                <Link
                  href={`/services#${service.id}`}
                  className="inline-flex items-center text-primary font-medium hover-elevate px-2 py-1 rounded-md"
                  data-testid={`link-service-${service.id}`}
                >
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
