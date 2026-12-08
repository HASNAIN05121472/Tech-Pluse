const STATS = [
  { value: "99.9%", label: "Uptime SLA" },
  { value: "10k+", label: "Active Users" },
  { value: "24/7", label: "Dedicated Support" },
  { value: "100+", label: "UI Components" },
];

const Stats = () => {
  return (
    <section className="py-12 bg-indigo-900 text-white" aria-label="Company statistics">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((stat) => (
          <article key={stat.label}>
            <h3 className="text-3xl font-extrabold text-indigo-300">{stat.value}</h3>
            <p className="text-sm text-indigo-100 mt-1">{stat.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Stats;
