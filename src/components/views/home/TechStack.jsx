const TechStack = () => {
  return (
    <section
      className="py-8 bg-white border-y border-gray-100"
      aria-label="Technology stack overview"
    >
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
          Frontend Technology Stack
        </p>
        <div className="flex flex-wrap justify-center gap-8 opacity-75 font-semibold text-gray-600">
          <span>React &amp; Vite</span> • <span>React Router</span> •{" "}
          <span>Tailwind CSS</span> • <span>HTML5 Semantics</span> •{" "}
          <span>Axios &amp; Local Storage</span>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
