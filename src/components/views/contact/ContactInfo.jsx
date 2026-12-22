const ContactInfo = () => {
  return (
    <aside className="space-y-6" aria-label="Contact information">
      <article className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="text-indigo-600 font-bold mb-1">📍 Office Address</div>
        <p className="text-sm text-gray-600">Department of Cyber Security, UET Lahore, Pakistan</p>
      </article>

      <article className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="text-indigo-600 font-bold mb-1">📧 Email Support</div>
        <p className="text-sm text-gray-600">support@techpulse.example</p>
      </article>

      <article className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="text-indigo-600 font-bold mb-1">📞 Phone Line</div>
        <p className="text-sm text-gray-600">+92 (042) 111-000-838</p>
      </article>
    </aside>
  );
};

export default ContactInfo;
