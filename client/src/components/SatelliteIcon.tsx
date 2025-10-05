export function SatelliteIcon() {
  return (
    <div className="relative">
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        className="text-primary/20"
      >
        <rect x="40" y="50" width="40" height="20" rx="2" fill="currentColor" />
        <rect x="35" y="40" width="50" height="5" rx="1" fill="currentColor" />
        <rect x="35" y="70" width="50" height="5" rx="1" fill="currentColor" />
        <rect x="20" y="55" width="15" height="10" rx="1" fill="currentColor" />
        <rect x="85" y="55" width="15" height="10" rx="1" fill="currentColor" />
        <path
          d="M30 60 L15 45 M30 60 L15 75"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="60" cy="60" r="4" fill="currentColor" />
        <circle cx="110" cy="20" r="2" fill="currentColor" opacity="0.4" />
        <circle cx="15" cy="100" r="1.5" fill="currentColor" opacity="0.4" />
        <circle cx="105" cy="95" r="2" fill="currentColor" opacity="0.4" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-24 h-24 rounded-full border-2 border-primary/10 animate-ping" style={{ animationDuration: '3s' }} />
      </div>
    </div>
  );
}
