import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function ContactCTA() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="text-contact-heading">
          Not Sure Where to Start?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Tell us about your orbital debris concerns or satellite protection needs, and our experts will design a customized solution that ensures the safety and longevity of your space assets.
        </p>
        <Button size="lg" asChild data-testid="button-lets-talk">
          <Link href="/contact">Let's Talk</Link>
        </Button>
      </div>
    </section>
  );
}
