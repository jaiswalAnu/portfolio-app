export default function Home() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center text-center px-6">

      {/* Name */}
      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        Hi, I'm <span className="text-blue-600">Anurag Jaiswal</span> 👋
      </h1>

      {/* Role Line */}
      <h2 className="text-xl md:text-2xl font-semibold text-gray-700 mb-4">
        Data Scientist | MERN Developer | DevOps Developer | AI Enthusiast
      </h2>

      {/* Summary */}
       <p className="max-w-2xl text-gray-600 leading-relaxed mb-6">
        I build data-driven solutions, scalable MERN applications, and DevOps
        pipelines, with a strong focus on AI-powered systems and real-world
        problem solving.
      </p>

      {/* CTA Buttons */}
      <div className="flex gap-4">
        <a
          href="https://github.com/jaiswalAnu"
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
        >
          Github
        </a>

        <a
          href="https://drive.google.com/file/d/1BlvhGXWO5q8MC6dTwIRd_gWUO6OSoZCe/view?usp=drive_link"
          target="_blank"
          className="border border-black px-6 py-2 rounded hover:bg-black hover:text-white"
        >
          Download Resume
        </a>
      </div> 

    </section>
  );
}
