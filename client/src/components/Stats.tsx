const stats = [
  { value: "2,847", label: "Debris Objects Removed", id: "debris-removed" },
  { value: "450+", label: "Satellites Protected", id: "satellites-protected" },
  { value: "89", label: "Successful Missions", id: "missions-completed" },
  { value: "99.7%", label: "Mission Success Rate", id: "success-rate" },
];

export default function Stats() {
  return (
    <section className="py-16 bg-chart-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.id} className="text-center" data-testid={`stat-${stat.id}`}>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-white/90 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
