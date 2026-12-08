import { Link } from "react-router-dom";

const VALUES = ["💡 Innovation First", "⚡ Performance Driven", "🎯 User Centered"];

const ValuesCta = () => {
  return (
    <>
      <section className="py-12 bg-gray-100 text-center" aria-label="Core values">
        <div className="max-w-4xl mx-auto px-4 flex flex-wrap justify-center gap-4">
          {VALUES.map((badge) => (
            <span
              key={badge}
              className="px-4 py-2 bg-white rounded-full text-xs font-semibold shadow-sm text-gray-700"
            >
              {badge}
            </span>
          ))}
        </div>
      </section>

      <section
        className="py-12 bg-indigo-600 text-white text-center"
        aria-label="Collaboration call to action"
      >
        <h3 className="text-xl font-bold mb-3">Want to collaborate with us?</h3>
        <Link
          to="/contact"
          className="inline-block px-6 py-2 bg-white text-indigo-600 font-semibold rounded-lg text-sm hover:bg-indigo-50 transition"
        >
          Get in Touch
        </Link>
      </section>
    </>
  );
};

export default ValuesCta;
