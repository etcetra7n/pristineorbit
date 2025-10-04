import { Card } from "@/components/ui/card";
import { Play } from "lucide-react";
import { useState } from "react";
import ceoImage from "@assets/generated_images/CEO_mission_control_portrait_c9371e73_3.jpg";

export default function CEOMessage() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12" data-testid="text-ceo-heading">
          Message from the CEO
        </h2>

        <div className="grid lg:grid-cols-5 gap-8 items-center">
          <div className="lg:col-span-3">
            <Card className="relative overflow-hidden aspect-video group">
              <img
                src={ceoImage}
                alt="CEO in mission control"
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => {
                  console.log("Video play clicked");
                  setShowVideo(true);
                }}
                className="absolute inset-0 flex items-center justify-center bg-primary/20 hover:bg-primary/30 transition-colors"
                data-testid="button-play-video"
              >
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-xl hover-elevate">
                  <Play className="w-10 h-10 text-primary-foreground ml-1" />
                </div>
              </button>
              {showVideo && (
                <div className="absolute inset-0 bg-card flex items-center justify-center">
                  <p className="text-muted-foreground">Video Player Placeholder</p>
                </div>
              )}
            </Card>
          </div>

          <div className="lg:col-span-2">
            <p className="text-lg text-muted-foreground mb-4">
              Watch Dr. Sarah Chen, CEO of OrbitClear, discuss how our innovative approach to space debris removal is making orbital operations safer, more sustainable, and better for the future of space exploration.
            </p>
            <blockquote className="border-l-4 border-primary pl-4 italic text-lg">
              "Every piece of debris we remove is a step toward a cleaner, safer space environment for generations to come."
            </blockquote>
            <p className="mt-4 font-semibold">Dr. Sarah Chen</p>
            <p className="text-sm text-muted-foreground">Chief Executive Officer</p>
          </div>
        </div>
      </div>
    </section>
  );
}
