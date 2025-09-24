export default function HomePage() {
  return (
    <div className="text-center space-y-10">
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl">
        <h1 className="text-5xl font-bold">Hi, I'm Faisal Hayat 👋</h1>
        <p className="mt-4 text-xl">AI Innovator | Web Developer | International Relations Student</p>
        <a
          href="/portfolio"
          className="mt-6 inline-block px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:bg-gray-200 transition"
        >
          Explore My Work
        </a>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-indigo-700">AI Development</h3>
          <p className="mt-2 text-gray-700">Cutting-edge AI solutions for automation & research.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-indigo-700">Web & App Development</h3>
          <p className="mt-2 text-gray-700">Professional websites, apps, and digital solutions.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-indigo-700">Consulting & Training</h3>
          <p className="mt-2 text-gray-700">AI strategy consulting & team training for startups & companies.</p>
        </div>
      </section>
    </div>
  );
}
