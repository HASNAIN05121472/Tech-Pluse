const ContactForm = () => {
  return (
    <section
      className="md:col-span-2 bg-white p-8 rounded-xl border border-gray-200 shadow-sm"
      aria-labelledby="contact-form-heading"
    >
      <h2 id="contact-form-heading" className="text-xl font-bold text-gray-900 mb-6">
        Send a Message
      </h2>

      <form action="https://formspree.io/f/mnpnwwpo" method="POST" className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold text-gray-700 uppercase mb-1"
            >
              Full Name
            </label>
            <input
              type="text"
              id="contact-name"
              name="name"
              required
              placeholder="John Doe"
              autoComplete="name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold text-gray-700 uppercase mb-1"
            >
              Email Address
            </label>
            <input
              type="email"
              id="contact-email"
              name="email"
              required
              placeholder="john@example.com"
              autoComplete="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-semibold text-gray-700 uppercase mb-1"
          >
            Subject
          </label>
          <input
            type="text"
            id="contact-subject"
            name="subject"
            required
            placeholder="Inquiry about frontend templates"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold text-gray-700 uppercase mb-1"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows="4"
            required
            placeholder="Type your message here..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition shadow-md text-sm"
        >
          Submit Message via Formspree
        </button>
      </form>
    </section>
  );
};

export default ContactForm;
