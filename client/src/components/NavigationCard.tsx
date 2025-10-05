import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";

interface NavigationCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: any;
}

export function NavigationCard({ title, description, icon: Icon, onClick }: NavigationCardProps) {
  const [, navigate] = useLocation();
  return (
    <Card
      onClick={onClick}
      className="p-6 cursor-pointer transition-all hover-elevate active-elevate-2 hover:-translate-y-1"
      data-testid={`card-navigate-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </Card>
  );
}
