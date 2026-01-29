// export default function Blog() {
//   return (
//     <section className="p-10 bg-gray-100">
//       <h2 className="text-2xl font-bold">Blog</h2>
//       <p className="mt-2">Coming soon...</p>
//     </section>
//   );
// }
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPython,
  FaReact,
  FaNodeJs,
  FaLinux,
  FaDatabase,
  FaFilePdf,
  FaChartBar,
  FaRobot,
  FaDocker,
} from "react-icons/fa";

import { SiFastapi, SiMongodb, SiMysql, SiDjango, SiFlask, SiNumpy, SiPandas } from "react-icons/si";

export default function Blog() {
  const blogs = [
    {
      title: "HTML Basics",
      desc: "Structure of web pages, semantic tags, forms, and best practices.",
      icon: <FaHtml5 className="text-orange-600 text-3xl" />,
      link: "/pdfs/html.pdf",
    },
    {
      title: "CSS Fundamentals",
      desc: "Layouts, Flexbox, Grid, responsiveness, and modern UI styling.",
      icon: <FaCss3Alt className="text-blue-600 text-3xl" />,
      link: "/pdfs/css.pdf",
    },
    {
      title: "JavaScript Deep Dive",
      desc: "Closures, promises, async/await, DOM, and ES6+ concepts.",
      icon: <FaJs className="text-yellow-400 text-3xl" />,
      link: "/pdfs/javascript.pdf",
    },
    {
      title: "Python for Data Science",
      desc: "Python fundamentals with data analysis and automation examples.",
      icon: <FaPython className="text-blue-500 text-3xl" />,
      link: "/pdfs/python.pdf",
    },
    {
      title: "React.js Guide",
      desc: "Components, hooks, routing, and scalable frontend architecture.",
      icon: <FaReact className="text-cyan-500 text-3xl" />,
      link: "/pdfs/react.pdf",
    },
    {
      title: "Node.js & Express",
      desc: "Backend APIs, middleware, authentication, and REST principles.",
      icon: <FaNodeJs className="text-green-600 text-3xl" />,
      link: "/pdfs/node.pdf",
    },
    {
      title: "FastAPI",
      desc: "High-performance Python APIs with async support and Swagger docs.",
      icon: <SiFastapi className="text-green-500 text-3xl" />,
      link: "/pdfs/fastapi.pdf",
    },
    {
      title: "Databases (MongoDB & MySQL)",
      desc: "NoSQL vs SQL, schema design, indexing, and queries.",
      icon: <FaDatabase className="text-gray-700 text-3xl" />,
      link: "/pdfs/database.pdf",
    },
    {
      title: "Linux Basics",
      desc: "Linux commands, shell scripting, permissions, and processes.",
      icon: <FaLinux className="text-black text-3xl" />,
      link: "/pdfs/linux.pdf",
    },
    {
      title: "Django & Flask",
      desc: "Python web frameworks, MVC/MVT, APIs, and deployment.",
      icon: <SiDjango className="text-green-700 text-3xl" />,
      link: "/pdfs/django-flask.pdf",
    },
    {
      title: "Statistics & Data Analysis",
      desc: "Probability, distributions, hypothesis testing, and EDA.",
      icon: <FaChartBar className="text-purple-600 text-3xl" />,
      link: "/pdfs/statistics.pdf",
    },
    {
      title: "NumPy & Pandas",
      desc: "Numerical computing, data manipulation, and analysis workflows.",
      icon: (
        <div className="flex gap-2">
          <SiNumpy className="text-blue-500 text-3xl" />
          <SiPandas className="text-green-700 text-3xl" />
        </div>
      ),
      link: "/pdfs/numpy-pandas.pdf",
    },
    {
      title: "Machine Learning & Deep Learning",
      desc: "Supervised, unsupervised learning, neural networks, and models.",
      icon: <FaRobot className="text-red-500 text-3xl" />,
      link: "/pdfs/ml-dl.pdf",
    },
    {
      title: "LLM & Generative AI",
      desc: "Transformers, prompt engineering, and real-world LLM use cases.",
      icon: <FaRobot className="text-indigo-600 text-3xl" />,
      link: "/pdfs/llm.pdf",
    },
    {
      title: "DevOps",
      desc: "Docker, CI/CD pipelines, cloud deployment, and monitoring.",
      icon: <FaDocker className="text-blue-500 text-3xl" />,
      link: "/pdfs/devops.pdf",
    },
  ];

  return (
    <section className="px-6 py-14 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold mb-3">Blogs & Notes</h2>
        <p className="text-gray-600">
          Technical notes, tutorials, and PDF resources across development,
          data science, AI, and DevOps.
        </p>
      </div>

      {/* Blog Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog, index) => (
          <a
            key={index}
            href={blog.link}
            target="_blank"
            rel="noreferrer"
            className="border rounded-xl p-5 hover:shadow-lg transition bg-white"
          >
            <div className="flex items-center gap-4 mb-4">
              {blog.icon}
              <FaFilePdf className="text-red-500 text-xl ml-auto" />
            </div>

            <h3 className="text-lg font-semibold mb-2">
              {blog.title}
            </h3>

            <p className="text-gray-600 text-sm">
              {blog.desc}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
