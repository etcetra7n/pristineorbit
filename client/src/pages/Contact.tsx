import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: MapPin,
    title: "Headquarters",
    details: ["1500 Space Park Drive", "Houston, TX 77058", "United States"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["+1 (281) 555-0100", "Mon-Fri, 9am-6pm CST"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@orbitclear.com", "support@orbitclear.com"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Monday - Friday: 9am - 6pm", "Saturday: 10am - 4pm", "Sunday: Closed"],
  },
];

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });
    setFormData({
      name: "",
      email: "",
      company: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-contact-heading">
              Get in Touch
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-95">
              Have questions about our debris removal services? We're here to help.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/*<div className="grid lg:grid-cols-3 gap-8 mb-16">
              {contactInfo.map((info, index) => (
                <Card key={index} data-testid={`card-contact-info-${index}`}>
                  <CardContent className="pt-8 pb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{info.title}</h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>*/}

            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6" data-testid="text-form-heading">
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      data-testid="input-name"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@company.com"
                      data-testid="input-email"
                    />
                  </div>

                  <div>
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your organization"
                      data-testid="input-company"
                    />
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="How can we help you?"
                      data-testid="input-subject"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us more about your needs..."
                      rows={6}
                      data-testid="input-message"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full" data-testid="button-submit">
                    Send Message
                  </Button>
                </form>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-6">Why Contact Us?</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Debris Removal Consultation</h3>
                    <p className="text-muted-foreground">
                      Get expert advice on protecting your satellites from orbital debris and developing customized cleanup solutions.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Partnership Opportunities</h3>
                    <p className="text-muted-foreground">
                      Explore collaboration possibilities with space agencies, commercial operators, and research institutions.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Technical Support</h3>
                    <p className="text-muted-foreground">
                      Access our team of experts for mission planning, collision avoidance, and debris tracking services.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Media Inquiries</h3>
                    <p className="text-muted-foreground">
                      Members of the press can reach our communications team for interviews, statements, and press materials.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/*section className="py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Looking for Career Opportunities?</h2>
            <p className="text-muted-foreground mb-6">
              Join our team of space sustainability experts and help shape the future of orbital operations.
            </p>
            <Button variant="outline" asChild data-testid="button-careers">
              <a href="/careers">View Open Positions</a>
            </Button>
          </div>
        </section>*/}
      </main>
      <Footer />
    </div>
  );
}
