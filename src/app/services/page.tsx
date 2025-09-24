export default function ServicesPage() {
  const services = [
    "AI & Machine Learning Solutions",
    "Web & Mobile Application Development",
    "Data Analytics & Automation",
    "Consulting & Team Training",
    "AI Research & Development"
  ];

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 shadow-lg rounded-2xl">
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">Our Services</h2>
      <ul className="list-disc pl-6 space-y-3 text-gray-700">
        {services.map((service, index) => (
          <li key={index}>{service}</li>
        ))}
      </ul>
    </div>
  );
}
