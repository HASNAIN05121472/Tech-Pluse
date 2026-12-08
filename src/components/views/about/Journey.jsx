const MILESTONES = [
  {
    year: "2024",
    title: "Project Inception",
    description: "Started as an open-source frontend library initiative.",
  },
  {
    year: "2026",
    title: "React SPA & Multi-Page Release",
    description:
      "Expanded into a modular React + Vite Single Page Application with client-side routing.",
  },
];

const Journey = () => {
  return (
    <section className="max-w-4xl mx-auto px-4 py-16" aria-labelledby="journey-heading">
      <h2 id="journey-heading" className="text-2xl font-bold text-center mb-10">
        Our Journey
      </h2>
      <div className="space-y-6 border-l-2 border-indigo-600 pl-6">
        {MILESTONES.map((item) => (
          <article key={item.year}>
            <span className="text-xs font-bold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">
              {item.year}
            </span>
            <h4 className="font-bold text-lg mt-1">{item.title}</h4>
            <p className="text-sm text-gray-600">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Journey;
