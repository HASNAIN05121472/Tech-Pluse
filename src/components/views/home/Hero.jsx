import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      className="bg-gradient-to-b from-indigo-50 to-white py-16 md:py-24 px-4 text-center"
      aria-labelledby="home-hero-title"
    >
      <div className="max-w-4xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700 mb-6">
          <span className="w-2 h-2 rounded-full bg-indigo-600" /> New Release v2.4
        </span>
        <h1
          id="home-hero-title"
          className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6"
        >
          Build High-Performance Web Apps Faster
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Empowering modern development teams with modular React components,
          client-side routing, and Tailwind CSS.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/register"
            className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 shadow-lg text-center transition"
          >
            Get Started Free
          </Link>
          <Link
            to="/about"
            className="px-8 py-3 bg-white text-gray-700 border border-gray-300 font-semibold rounded-lg hover:bg-gray-50 text-center transition"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
