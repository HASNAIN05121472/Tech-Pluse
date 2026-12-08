const FEATURES = [
  {
    icon: "⚡",
    title: "Lightning Speed",
    description:
      "Optimized utility classes and Vite bundling ensure minimal payload and ultra-fast page rendering.",
  },
  {
    icon: "📱",
    title: "Fully Responsive",
    description:
      "Designed from a mobile-first approach ensuring a seamless experience on all devices.",
  },
  {
    icon: "🔒",
    title: "Client-Side Validation",
    description:
      "Clean, responsive user feedback with front-end form validation and React state indicators.",
  },
];

const Featured = () => {
  return (
    <section className="py-16 max-w-7xl mx-auto px-4" aria-labelledby="features-heading">
      <h2 id="features-heading" className="text-3xl font-bold text-center text-gray-900 mb-12">
        Core Features
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {FEATURES.map((feature) => (
          <article
            key={feature.title}
            className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition"
          >
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4 font-bold text-xl">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Featured;
