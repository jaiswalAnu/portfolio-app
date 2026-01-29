// import { useEffect, useState } from "react";
// import { apiFetch } from "../utils/api";

// export default function ProjectsTable() {
//   const [projects, setProjects] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const load = async () => {
//     setLoading(true);
//     setProjects(await apiFetch("/projects"));
//     setLoading(false);
//   };

//   useEffect(() => { load(); }, []);

//   const remove = async (id) => {
//     if (!window.confirm("Delete this project?")) return;
//     await apiFetch(`/projects/${id}`, { method: "DELETE" });
//     load();
//   };

//   if (loading) return <p>Loading projects...</p>;

//   return (
//     <table className="w-full border mb-8">
//       <thead className="bg-gray-200">
//         <tr>
//           <th>Title</th>
//           <th>Actions</th>
//         </tr>
//       </thead>
//       <tbody>
//         {projects.map(p => (
//           <tr key={p._id} className="border-t">
//             <td className="p-2">{p.title}</td>
//             <td className="p-2 flex gap-3">
//               <button className="text-blue-600">Edit</button>
//               <button
//                 onClick={() => remove(p._id)}
//                 className="text-red-600"
//               >
//                 Delete
//               </button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }
import { useEffect, useState } from "react";
import { apiFetch } from "../utils/api";

export default function ProjectsTable() {
  const [projects, setProjects] = useState([]);

  // ✅ READ ROLE
  const role = localStorage.getItem("role");

  useEffect(() => {
    apiFetch("/projects").then(setProjects);
  }, []);

  return (
    <table className="w-full border">
      <thead>
        <tr>
          <th>Title</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {projects.map(p => (
          <tr key={p._id}>
            <td>{p.title}</td>

            <td className="flex gap-3">
              {/* ✅ ADMIN + EDITOR */}
              {(role === "admin" || role === "editor") && (
                <button className="text-blue-600">Edit</button>
              )}

              {/* ✅ ADMIN ONLY */}
              {role === "admin" && (
                <button className="text-red-600">Delete</button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
