const Testimonial = () => {
  return (
    <section className="bg-gray-100 py-16" aria-label="Customer testimonial">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <figure className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
          <div className="text-yellow-400 text-xl mb-4">★★★★★</div>
          <blockquote className="text-gray-700 text-lg italic mb-6">
            &ldquo;TechPulse transformed how our team develops UI layouts. The components
            saved us weeks of repetitive styling.&rdquo;
          </blockquote>
          <figcaption className="font-bold text-gray-900">Sarah Jenkins</figcaption>
          <div className="text-xs text-gray-500">Lead Frontend Engineer</div>
        </figure>
      </div>
    </section>
  );
};

export default Testimonial;
