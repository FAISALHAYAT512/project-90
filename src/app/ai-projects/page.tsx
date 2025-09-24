export default function AIProjectsPage() {
  const aiProjects = [
    "AI Chatbot Development",
    "Predictive Analytics System",
    "Image Recognition AI",
    "Natural Language Processing (NLP) Models",
    "Automated Decision-Making Systems"
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">AI Projects</h2>
      <ul className="list-disc pl-6 space-y-3 text-gray-700">
        {aiProjects.map((project, index) => (
          <li key={index}>{project}</li>
        ))}
      </ul>
    </div>
  );
}
