const MEMBERS = [
  {
    initials: "MH",
    name: "M Hasnain",
    role: "Lead Developer",
    bio: "Expert in Tailwind CSS and web architectures.",
  },
  {
    initials: "UU",
    name: "Ubaid-Ullah",
    role: "UI/UX Designer",
    bio: "Focuses on user-centric accessible web interfaces.",
  },
  {
    initials: "IK",
    name: "Imran Khan",
    role: "Frontend Engineer",
    bio: "Specializes in modern JavaScript and interactive state.",
  },
];

const Team = () => {
  return (
    <section className="bg-white py-16 border-t border-gray-100" aria-labelledby="team-heading">
      <div className="max-w-7xl mx-auto px-4">
        <h2 id="team-heading" className="text-2xl font-bold text-center mb-12">
          Meet the Team
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {MEMBERS.map((member) => (
            <article
              key={member.name}
              className="text-center p-6 border rounded-xl hover:shadow-md transition"
            >
              <div className="w-20 h-20 bg-indigo-200 rounded-full mx-auto mb-4 flex items-center justify-center font-bold text-2xl text-indigo-700">
                {member.initials}
              </div>
              <h3 className="font-bold text-gray-800">{member.name}</h3>
              <p className="text-xs text-indigo-600 mb-2">{member.role}</p>
              <p className="text-xs text-gray-500">{member.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
