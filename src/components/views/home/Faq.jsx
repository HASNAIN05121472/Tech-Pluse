const FAQS = [
  {
    question: "Is Tailwind CSS included directly?",
    answer: "Yes, Tailwind CSS is loaded in index.html so all React components use utility classes out of the box.",
  },
  {
    question: "Are all pages linked as a Single Page Application?",
    answer:
      "Yes, navigation between Home, Workspace, About, Contact, Sign In, and Sign Up is powered by react-router-dom with instant client-side routing.",
  },
];

const Faq = () => {
  return (
    <section className="max-w-3xl mx-auto px-4 py-12" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-2xl font-bold text-center mb-6">
        Frequently Asked Questions
      </h2>
      {FAQS.map((item) => (
        <details
          key={item.question}
          className="bg-white p-4 rounded-lg border border-gray-200 mb-3 cursor-pointer"
        >
          <summary className="font-semibold select-none">{item.question}</summary>
          <p className="text-sm text-gray-600 mt-2">{item.answer}</p>
        </details>
      ))}
    </section>
  );
};

export default Faq;
