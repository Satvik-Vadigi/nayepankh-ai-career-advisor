export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white min-h-screen flex items-center">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-6xl font-bold mb-6">
            NayePankh AI Career Assistant
          </h1>

          <p className="text-xl max-w-2xl mb-8">
            Empowering students through Artificial Intelligence,
            career guidance, skill development, and personalized
            learning pathways.
          </p>

          <a
            href="/career-advisor"
            className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold"
          >
            Try AI Career Advisor
          </a>
          <a
            href="/career-advisor"
            className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-semibold ml-4"
          >
            Launch AI Assistant
          </a>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-6 text-black">
            About NayePankh Foundation
          </h2>

          <p className="text-lg text-gray-700">
            NayePankh Foundation is dedicated to empowering
            students and communities through education,
            innovation, skill development, and social impact.
            This AI-powered platform helps students explore
            careers, improve skills, and prepare for the future.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-black">
            AI-Powered Features
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold mb-3 text-black">
                Career Guidance
              </h3>

              <p className="text-gray-600">
                Receive personalized career recommendations
                based on your interests and goals.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold mb-3 text-black">
                Skill Recommendations
              </h3>

              <p className="text-gray-600">
                Discover the skills needed for future-ready
                careers and industries.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold mb-3 text-black">
                Resume Assistance
              </h3>

              <p className="text-gray-600">
                Get AI-generated suggestions to strengthen your
                resume and professional profile.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 text-center gap-8">
            <div>
              <h3 className="text-5xl font-bold">5000+</h3>
              <p>Students Impacted</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold">120+</h3>
              <p>Career Paths</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold">10000+</h3>
              <p>AI Recommendations</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}