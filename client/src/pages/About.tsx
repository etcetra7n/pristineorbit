import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, Award, Globe } from "lucide-react";
import teamImage from "@assets/stock_images/professional_diverse_47fdd060.jpg";
import earthImage from "@assets/stock_images/satellite_view_of_ea_4111cc76.jpg";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "Every action we take is focused on making space safer and more sustainable for future generations.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in technology, safety, and operational performance.",
  },
  {
    icon: Globe,
    title: "Global Impact",
    description: "Our work protects critical infrastructure and enables continued space exploration worldwide.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We partner with space agencies, commercial operators, and research institutions globally.",
  },
];

const timeline = [
  { year: "2018", event: "OrbitClear founded by aerospace engineers and environmental scientists" },
  { year: "2019", event: "First successful debris capture mission in LEO" },
  { year: "2021", event: "Partnership established with ESA for multi-orbit cleanup" },
  { year: "2023", event: "Advanced autonomous capture system deployed" },
  { year: "2025", event: "Over 2,800 debris objects successfully removed" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="relative py-20 bg-primary text-primary-foreground overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img src={earthImage} alt="Earth from space" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-about-heading">
              About OrbitClear
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-95">
              Leading the global effort to ensure sustainable space operations through advanced debris removal technology
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6" data-testid="text-our-story-heading">
                  Our Story
                </h2>
                <div className="space-y-4 text-lg text-muted-foreground">
                  <p>
                    Founded in 2018 by a team of aerospace engineers, environmental scientists, and space industry veterans, OrbitClear was born from a simple yet urgent realization: space debris poses one of the greatest threats to humanity's future in space.
                  </p>
                  <p>
                    With over 34,000 tracked debris objects larger than 10cm and millions of smaller fragments, the risk of catastrophic collisions grows daily. We recognized that protecting our orbital infrastructure requires more than awareness—it demands action.
                  </p>
                  <p>
                    Today, OrbitClear operates the world's most advanced debris removal systems, combining cutting-edge robotics, autonomous navigation, and multi-orbit capabilities to actively clean space and protect critical satellite infrastructure.
                  </p>
                </div>
              </div>
              <div>
                <img
                  src={teamImage}
                  alt="OrbitClear team"
                  className="w-full rounded-lg shadow-xl"
                  data-testid="img-team"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12" data-testid="text-values-heading">
              Our Values
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="text-center" data-testid={`card-value-${index}`}>
                  <CardContent className="pt-8 pb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12" data-testid="text-timeline-heading">
              Our Journey
            </h2>
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-6" data-testid={`timeline-${index}`}>
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground font-bold text-lg">{item.year}</span>
                    </div>
                  </div>
                  <div className="pt-5">
                    <p className="text-lg">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-chart-2 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Us in Making Space Sustainable</h2>
            <p className="text-xl mb-8 opacity-95">
              We're always looking for talented individuals passionate about space sustainability and cutting-edge technology.
            </p>
            <a
              href="/careers"
              className="inline-block bg-white text-primary px-8 py-3 rounded-md font-semibold hover-elevate"
              data-testid="link-careers"
            >
              View Open Positions
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
