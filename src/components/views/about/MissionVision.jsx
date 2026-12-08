const MissionVision = () => {
  return (
    <>
      <section
        className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-8"
        aria-label="Mission and vision statements"
      >
        <article className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
          <div className="text-xs font-bold text-indigo-600 uppercase mb-2">Our Mission</div>
          <h3 className="text-2xl font-bold mb-3">Accessible Web Standards</h3>
          <p className="text-gray-600 leading-relaxed text-sm">
            Providing robust frontend components accessible for every developer level while
            maintaining clean HTML5 and React standards.
          </p>
        </article>
        <article className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
          <div className="text-xs font-bold text-indigo-600 uppercase mb-2">Our Vision</div>
          <h3 className="text-2xl font-bold mb-3">Modern CSS Efficiency</h3>
          <p className="text-gray-600 leading-relaxed text-sm">
            Eliminating bloated stylesheets by leveraging utility-first framework paradigms
            and performant browser rendering.
          </p>
        </article>
      </section>

      <section
        className="bg-indigo-50 border-y border-indigo-100 py-10 px-4 text-center"
        aria-label="Company quote"
      >
        <blockquote className="max-w-3xl mx-auto italic text-indigo-900 font-medium text-lg">
          &ldquo;Simplicity is the key to scalable frontend architecture.&rdquo;
        </blockquote>
      </section>
    </>
  );
};

export default MissionVision;
