export default function BlogPage() {
  const posts = [
    { title: "AI Trends 2025", description: "Latest trends and innovations in AI for 2025." },
    { title: "Web Development Tips", description: "Best practices for modern web development." },
    { title: "Automation in Business", description: "How AI automation is transforming industries." },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">Blog & Updates</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {posts.map((post, index) => (
          <div key={index} className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold">{post.title}</h3>
            <p className="mt-2 text-gray-700">{post.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
