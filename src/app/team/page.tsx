export default function TeamPage() {
  const teamMembers = [
    { name: "Faisal Hayat", role: "Founder & AI Lead" },
    { name: "Mubshar", role: "Web Development Lead" },
    { name: "Intazar", role: "AI Researcher" },
    { name: "Khurram", role: "Data Analyst & Automation" }
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">Our Team</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {teamMembers.map((member, index) => (
          <div key={index} className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold">{member.name}</h3>
            <p className="mt-2 text-gray-700">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
