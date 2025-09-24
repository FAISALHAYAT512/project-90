export default function PortfolioPage() {
  const projects = [
    { title: "AI Chatbot", description: "Intelligent chatbot for customer support" },
    { title: "Web Automation Tool", description: "Automates repetitive web tasks efficiently" },
    { title: "Portfolio Website", description: "Professional portfolio showcasing AI projects" },
    { title: "Data Analytics Dashboard", description: "Interactive dashboard for insights & analytics" },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">My Portfolio</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div key={index} className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <p className="mt-2 text-gray-700">{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
