import {
  FaLinkedin,
  FaGithub,
  FaKaggle,
  FaFilePdf,
} from "react-icons/fa";

import profile from "../assets/profile.jpg";

export default function About() {
  return (
    <section className="px-6 py-14 max-w-6xl mx-auto">

      {/* ================= TOP SECTION ================= */}
      <div className="grid md:grid-cols-3 gap-10 items-center mb-16">

        {/* Profile Image */}
        <div className="flex justify-center">
          <img
            src={profile}
            alt="Anurag Jaiswal"
            className="w-52 h-52 rounded-full object-cover shadow-lg"
          />
        </div>

        {/* About Summary */}
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            I am <span className="font-semibold">Anurag Jaiswal</span>, a
            Data Scientist, MERN Developer, and DevOps enthusiast with strong
            hands-on experience in Machine Learning, Deep Learning, and
            full-stack application development.
          </p>

          <p className="text-gray-600 leading-relaxed">
            I enjoy building scalable systems, data-driven solutions, and
            AI-powered applications while continuously learning modern
            technologies.
          </p>

          {/* Resume Button */}
          <a
            href="/resume.pdf"
            target="_blank"
            className="inline-block mt-6 bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
          >
            Download Resume
          </a>
        </div>
      </div>

      {/* ================= EDUCATION ================= */}
      <div className="mb-14">
        <h3 className="text-2xl font-bold mb-4">🎓 Education</h3>
        <ul className="text-gray-700 space-y-2">
          <li>
            <strong>B.Tech</strong> – Rajkiya Engineering College, Ambedkarnagar  
            <br /> CGPA: 7.02 (2023)
          </li>
          <li>
            <strong>12th</strong> – C R I C Inter College (73.6%)
          </li>
        </ul>
      </div>

      {/* ================= CERTIFICATES ================= */}
      <div className="mb-14">
        <h3 className="text-2xl font-bold mb-6">📜 Certificates</h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <a
            href="/certificates/ds_ai.pdf"
            target="_blank"
            className="border rounded-lg p-4 hover:shadow-lg transition"
          >
            <FaFilePdf className="text-red-500 text-2xl mb-2" />
            <p className="font-medium">Data Science & Generative AI – PW Skills</p>
          </a>

          <a
            href="/certificates/mern.pdf"
            target="_blank"
            className="border rounded-lg p-4 hover:shadow-lg transition"
          >
            <FaFilePdf className="text-red-500 text-2xl mb-2" />
            <p className="font-medium">MERN Stack Development</p>
          </a>

          <a
            href="/certificates/ml.pdf"
            target="_blank"
            className="border rounded-lg p-4 hover:shadow-lg transition"
          >
            <FaFilePdf className="text-red-500 text-2xl mb-2" />
            <p className="font-medium">Machine Learning Projects</p>
          </a>

        </div>
      </div>

      {/* ================= EXPERIENCE ================= */}
      <div className="mb-14">
        <h3 className="text-2xl font-bold mb-4">💼 Experience</h3>

        <p className="text-gray-700">
          <strong>Frontend Developer Intern</strong> – ITDOSE INFOSYSTEM  
          <br />
          Worked on React.js applications, API integration, UI optimization,
          and responsive design using Tailwind CSS.
        </p>
      </div>

      {/* ================= SOCIAL LINKS ================= */}
      <div>
        <h3 className="text-2xl font-bold mb-4">🌐 Connect With Me</h3>

        <div className="flex flex-wrap gap-4">
          <a
            href="https://www.linkedin.com/in/your-linkedin"
            target="_blank"
            className="flex items-center gap-2 border px-4 py-2 rounded hover:bg-blue-600 hover:text-white"
          >
            <FaLinkedin /> LinkedIn
          </a>

          <a
            href="https://github.com/jaiswalAnu"
            target="_blank"
            className="flex items-center gap-2 border px-4 py-2 rounded hover:bg-black hover:text-white"
          >
            <FaGithub /> GitHub
          </a>

          <a
            href="https://www.kaggle.com/your-kaggle"
            target="_blank"
            className="flex items-center gap-2 border px-4 py-2 rounded hover:bg-blue-500 hover:text-white"
          >
            <FaKaggle /> Kaggle
          </a>
        </div>
      </div>

    </section>
  );
}
