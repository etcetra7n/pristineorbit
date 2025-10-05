import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FloatingDebris } from "@/components/FloatingDebris";
import { SatelliteIcon } from "@/components/SatelliteIcon";
import { NavigationCard } from "@/components/NavigationCard";
import { Rocket, Headphones, Home } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [debrisCount] = useState(12);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [, navigate] = useLocation();

  const handleReturnHome = () => {
    console.log("Returning to home");
    // TODO: remove mock functionality - implement actual navigation to home
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden" onMouseMove={handleMouseMove}>
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-primary/5 pointer-events-none" />
      
      {/* Orbital paths background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
        <div className="w-[600px] h-[600px] rounded-full border-2 border-primary" />
        <div className="absolute w-[800px] h-[800px] rounded-full border-2 border-primary" />
        <div className="absolute w-[400px] h-[400px] rounded-full border-2 border-primary" />
      </div>

      {/* Floating debris particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: debrisCount }).map((_, i) => (
          <FloatingDebris key={i} index={i} mousePos={mousePos} />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-24">
        <div className="max-w-4xl mx-auto">
          {/* Header section with 404 and satellite */}
          <div className="text-center mb-16">
            <div className="relative inline-block mb-8">
              <h1 className="text-[96px] md:text-[128px] font-bold text-primary leading-none tracking-tight" data-testid="text-error-code">
                404
              </h1>
              <div className="absolute -top-4 -right-16 md:-right-24">
                <SatelliteIcon />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
                Lost in Space
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                This page has drifted into the debris field. Our tracking systems can't locate it in any orbit.
              </p>
              <p className="text-base text-muted-foreground">
                Let's get you back on course.
              </p>
            </div>
          </div>

          {/* Primary CTA */}
          <div className="flex justify-center mb-16">
            <Button
              size="lg"
              onClick={() => {navigate("/");}}
              className="px-8 py-6 text-lg"
              data-testid="button-return-home"
            >
              <Home className="w-5 h-5 mr-2" />
              Return to Mission Control
            </Button>
          </div>

          {/* Navigation cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <NavigationCard
              title="View Services"
              description="Explore our debris removal solutions"
              icon={Rocket}
              onClick={() => {
                navigate("/");
                setTimeout(() => {
                  const el = document.getElementById("services");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
            />
            <NavigationCard
              title="Contact Support"
              description="Get help from our mission specialists"
              icon={Headphones}
              onClick={() => {
                navigate("/contact");
              }}
            />
          </div>
        </div>
      </div>

      {/* CSS animations for floating debris */}
      <style>{`
        @keyframes float-0 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(10px, -15px) rotate(90deg); }
          50% { transform: translate(-5px, -25px) rotate(180deg); }
          75% { transform: translate(-15px, -10px) rotate(270deg); }
        }
        @keyframes float-1 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(-12px, 20px) rotate(120deg); }
          66% { transform: translate(15px, 10px) rotate(240deg); }
        }
        @keyframes float-2 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(8px, -30px) rotate(180deg); }
        }
        @keyframes float-3 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(-20px, 5px) rotate(90deg); }
          50% { transform: translate(-10px, 20px) rotate(180deg); }
          75% { transform: translate(10px, 15px) rotate(270deg); }
        }
      `}</style>
    </div>
  );
}
