import { useEffect, useState, useRef } from "react";

interface DebrisProps {
  index: number;
  mousePos?: { x: number; y: number };
}

export function FloatingDebris({ index, mousePos = { x: 0, y: 0 } }: DebrisProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const debrisRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const baseX = (index % 4) * 25;
    const baseY = Math.floor(index / 4) * 25;
    setPosition({ x: baseX, y: baseY });
  }, [index]);

  useEffect(() => {
    if (!debrisRef.current) return;

    const rect = debrisRef.current.getBoundingClientRect();
    const debrisCenterX = rect.left + rect.width / 2;
    const debrisCenterY = rect.top + rect.height / 2;

    const distanceX = debrisCenterX - mousePos.x;
    const distanceY = debrisCenterY - mousePos.y;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    const repelRadius = 150;

    if (distance < repelRadius && distance > 0) {
      const force = (repelRadius - distance) / repelRadius;
      const pushX = (distanceX / distance) * force * 50;
      const pushY = (distanceY / distance) * force * 50;
      
      setOffset({ x: pushX, y: pushY });
    } else {
      setOffset({ x: 0, y: 0 });
    }
  }, [mousePos]);

  const shapes = [
    <rect key="rect1" width="12" height="12" rx="1" />,
    <polygon key="poly1" points="6,0 12,10 0,10" />,
    <rect key="rect2" width="8" height="14" rx="1" />,
    <circle key="circle" cx="6" cy="6" r="6" />,
    <polygon key="poly2" points="8,0 16,6 12,14 4,14 0,6" />,
    <rect key="rect3" width="10" height="10" rx="2" transform="rotate(45 5 5)" />,
  ];

  const shape = shapes[index % shapes.length];
  const duration = 4 + (index % 3) * 2;
  const delay = index * 0.3;
  const opacity = 0.08 + (index % 3) * 0.04;

  return (
    <div
      ref={debrisRef}
      className="absolute pointer-events-none transition-transform duration-200 ease-out"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: `translate(${offset.x}px, ${offset.y}px)`,
      }}
    >
      <div
        style={{
          animation: `float-${index % 4} ${duration}s ease-in-out ${delay}s infinite`,
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 16 16"
          fill="currentColor"
          className="text-primary"
          style={{ opacity }}
        >
          {shape}
        </svg>
      </div>
    </div>
  );
}
