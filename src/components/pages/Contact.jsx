import ContactHeader from "../views/contact/ContactHeader";
import ContactInfo from "../views/contact/ContactInfo";
import ContactForm from "../views/contact/ContactForm";

const Contact = () => {
  return (
    <main className="flex-grow">
      <ContactHeader />
      <section
        className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8"
        aria-label="Contact details and message form"
      >
        <ContactInfo />
        <ContactForm />
      </section>
    </main>
  );
};

export default Contact;
