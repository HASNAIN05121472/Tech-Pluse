import { Link } from "react-router-dom";

const AboutHero = () => {
  return (
    <>
      {/* Breadcrumb Navigation */}
      <div className="bg-gray-100 py-3 px-4 border-b border-gray-200">
        <div className="max-w-7xl mx-auto text-xs text-gray-500 flex items-center gap-2">
          <Link to="/" className="hover:underline hover:text-indigo-600">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-800 font-semibold">About Us</span>
        </div>
      </div>

      {/* Hero Header Banner */}
      <section
        className="bg-indigo-900 text-white py-16 px-4 text-center"
        aria-labelledby="about-page-title"
      >
        <h1 id="about-page-title" className="text-3xl md:text-5xl font-extrabold mb-4">
          Empowering Web Innovation
        </h1>
        <p className="text-indigo-200 max-w-2xl mx-auto text-sm md:text-base">
          We design scalable, modular UI platforms that streamline web engineering workflows.
        </p>
      </section>
    </>
  );
};

export default AboutHero;
