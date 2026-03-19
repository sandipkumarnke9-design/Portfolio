export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f48d6] via-[#6e2be2] to-black text-white relative font-sans">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute w-[500px] h-[500px] bg-blue-500 opacity-20 blur-3xl top-[-100px] left-[-100px]"></div>
        <div className="absolute w-[400px] h-[400px] bg-purple-500 opacity-20 blur-3xl bottom-[-100px] right-[-100px]"></div>
      </div>

      {/* NAVBAR */}
      <nav className="sticky top-0 backdrop-blur-md bg-black/30 flex justify-between items-center px-8 py-4 border-b border-gray-800 z-50">
        <h1 className="text-xl font-bold tracking-wide">Sandip Kumar</h1>

        <div className="space-x-6 hidden md:block">
          <a href="#about" className="hover:text-gray-300 transition">About</a>
          <a href="#skills" className="hover:text-gray-300 transition">Skills</a>
          <a href="#projects" className="hover:text-gray-300 transition">Projects</a>
          <a href="#contact" className="hover:text-gray-300 transition">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="text-center py-24 px-4">
        <img
          src="/profile.jpg"
          alt="Sandip"
          className="w-36 h-36 rounded-full mx-auto border-4 border-gray-700 shadow-xl hover:scale-105 transition"
        />

        <h1 className="text-5xl md:text-6xl font-bold mt-6">
          Sandip Kumar
        </h1>

        <p className="text-gray-300 mt-3 text-lg">
          Software Engineer • Full Stack Developer • AI • Cybersecurity
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <a
            href="mailto:sandipkumarnke9@gmail.com"
            className="bg-white text-black px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition shadow-lg"
          >
            Hire Me
          </a>

          <a
            href="https://www.linkedin.com/in/sandip-kumar-6bba96293"
            target="_blank"
            rel="noreferrer"
            className="border border-gray-600 px-6 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/sandipkumarnke9-design"
            target="_blank"
            rel="noreferrer"
            className="border border-gray-600 px-6 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-4xl mx-auto text-center px-6 py-20">
        <h2 className="text-3xl font-semibold mb-4">About Me</h2>

        <p className="text-gray-300 leading-relaxed">
          Computer Science Engineer with strong skills in Full Stack Development,
          Artificial Intelligence, and Cybersecurity. Passionate about building
          scalable, secure, and modern web applications with real-world impact.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="text-center py-20">
        <h2 className="text-3xl font-semibold mb-8">Skills</h2>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {[
            "C/C++","Python","Java","JavaScript","React",
            "Node.js","HTML","CSS","PHP","MySQL","Git",
            "AI Basics","Cybersecurity","DSA","OOPS"
          ].map((skill) => (
            <span
              key={skill}
              className="bg-gray-900 border border-gray-700 px-5 py-2 rounded-full hover:bg-gray-800 transition shadow-md"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-6 py-20">
        <h2 className="text-3xl font-semibold text-center mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {[
            {
              title: "Cyber Threat Detection",
              desc: "Detect and analyze cyber threats using monitoring logic.",
              link: "https://github.com/sandipkumarnke9-design/cyber-threat-detection-system"
            },
            {
              title: "Smart Portfolio Dashboard",
              desc: "Responsive dashboard for showcasing projects.",
              link: "https://github.com/sandipkumarnke9-design/smart-portfolio-dashboard"
            },
            {
              title: "Image Steganography",
              desc: "Hide confidential data inside images securely.",
              link: "https://github.com/sandipkumarnke9-design/image-steganography-system"
            },
            {
              title: "Movie Booking System",
              desc: "Ticket booking system with authentication.",
              link: "https://github.com/sandipkumarnke9-design/movie-booking"
            },
            {
              title: "CSE Project Archive",
              desc: "Manage academic projects with CRUD operations.",
              link: "https://github.com/sandipkumarnke9-design/CSE_Project_Archive_System"
            }
          ].map((project, i) => (
            <div
              key={i}
              className="bg-gray-900/80 backdrop-blur-md p-6 rounded-2xl border border-gray-800 hover:border-blue-500 hover:scale-105 transition duration-300 shadow-lg"
            >
              <h3 className="text-xl font-semibold">
                {project.title}
              </h3>

              <p className="text-gray-400 mt-3 text-sm">
                {project.desc}
              </p>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-4 text-blue-400 hover:underline"
              >
                View Project →
              </a>
            </div>
          ))}

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="text-center py-20">
        <h2 className="text-3xl font-semibold mb-6">Contact</h2>

        <p className="text-gray-300">📞 8493992392</p>
        <p className="text-gray-300">✉️ sandipkumarnke9@gmail.com</p>

        <a
          href="https://www.linkedin.com/in/sandip-kumar-6bba96293"
          target="_blank"
          rel="noreferrer"
          className="text-blue-400 hover:underline block mt-2"
        >
          LinkedIn Profile
        </a>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-500 py-6 border-t border-gray-800">
        © 2026 Sandip Kumar • Built with React & Tailwind
      </footer>

    </div>
  )
}