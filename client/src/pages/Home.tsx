import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import CEOMessage from "@/components/CEOMessage";
import Technology from "@/components/Technology";
import Stats from "@/components/Stats";
import News from "@/components/News";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ServicesGrid />
        <CEOMessage />
        <Technology />
        <Stats />
        <News />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
