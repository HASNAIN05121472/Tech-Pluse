const ContactInfo = () => {
  return (
    <aside className="space-y-6" aria-label="Contact information">
      <article className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="text-indigo-600 font-bold mb-1">📍 Office Address</div>
        <p className="text-sm text-gray-600">Department of CS, UET Lahore, Pakistan</p>
      </article>

      <article className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="text-indigo-600 font-bold mb-1">📧 Email Support</div>
        <p className="text-sm text-gray-600">support@techpulse.example</p>
      </article>

      <article className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="text-indigo-600 font-bold mb-1">📞 Phone Line</div>
        <p className="text-sm text-gray-600">+92 (042) 111-000-838</p>
      </article>

      <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-800 text-xs flex gap-2 items-center">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        Support agents are currently online.
      </div>
    </aside>
  );
};

export default ContactInfo;
