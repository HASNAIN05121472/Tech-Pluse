const WorkspaceHero = () => {
  return (
    <section
      className="bg-gradient-to-b from-indigo-50 to-white py-12 md:py-16 px-4 text-center"
      aria-labelledby="workspace-title"
    >
      <div className="max-w-3xl mx-auto">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700 mb-4">
          TechPulse Workspace
        </span>
        <h1
          id="workspace-title"
          className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4"
        >
          Your Resource Library
        </h1>
        <p className="text-gray-600 md:text-lg">
          Save and organize useful resources. Your records stay in this browser, and the
          sample feed below loads live from a public API.
        </p>
      </div>
    </section>
  );
};

export default WorkspaceHero;
