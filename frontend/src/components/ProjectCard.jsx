// export default function ProjectCard({ title, desc, github, demo }) {
//   return (
//     <div className="border rounded-lg p-4 shadow hover:shadow-lg">
//       <h3 className="text-xl font-semibold">{title}</h3>
//       <p className="text-gray-600 mt-2">{desc}</p>

//       <div className="flex gap-4 mt-4">
//         <a href={github} className="text-blue-500">GitHub</a>
//         {demo && <a href={demo} className="text-green-500">Live</a>}
//       </div>
//     </div>
//   );
// }
export default function ProjectCard({ title, description, image, github, demo }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg bg-white">
      
      {/* Project Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover rounded mb-4"
      />

      {/* Project Title */}
      <h3 className="text-xl font-semibold">{title}</h3>

      {/* Project Description */}
      <p className="text-gray-600 mt-2 text-sm">
        {description}
      </p>

      {/* Links */}
      <div className="flex gap-4 mt-4">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="text-blue-500 hover:underline"
          >
            GitHub
          </a>
        )}

        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noreferrer"
            className="text-green-500 hover:underline"
          >
            Live
          </a>
        )}
      </div>
    </div>
  );
}
