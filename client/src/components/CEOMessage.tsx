import { Card } from "@/components/ui/card";
import { Play } from "lucide-react";
import { useState } from "react";
import spaceHazard from "@assets/generated_images/space-hazard.jpeg";

export default function CEOMessage() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="py-5 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border border-muted/50 rounded-lg bg-white/80">
        <div className="grid grid-cols-3 gap-4 items-center">
          <div className="text-lg">
            <img
                src={spaceHazard}
                alt="space hazard"
                className="w-64 object-cover rounded-l-lg shadow-lg"
              />
          </div>
          <div className="col-span-2 text-lg text-muted-foreground max-w-3xl mx-auto">
            Every piece of debris we remove is a step toward a cleaner, safer space environment for generations to come
          </div>
        </div>
      </div>
    </section>
  );
}
