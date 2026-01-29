// import { useState } from "react";

// export default function AddProject() {
//   const [title, setTitle] = useState("");

//   const addProject = async () => {
//     await fetch("http://localhost:5000/api/projects", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: localStorage.getItem("token")
//       },
//       body: JSON.stringify({ title, description: "Demo project" })
//     });
//     alert("Project added");
//   };

//   return (
//     <div>
//       <input onChange={e => setTitle(e.target.value)} />
//       <button onClick={addProject}>Add</button>
//     </div>
//   );
// }
// import { useState } from "react";

// export default function AddProject() {
//   const [title, setTitle] = useState("");
//   const [image, setImage] = useState(null);

//   const submit = async () => {
//     const formData = new FormData();
//     formData.append("title", title);
//     formData.append("image", image);

//     await fetch("http://localhost:5000/api/projects", {
//       method: "POST",
//       headers: {
//         Authorization: localStorage.getItem("token")
//       },
//       body: formData
//     });

//     alert("Project added with image");
//   };

//   return (
//     <div className="p-6">
//       <input
//         placeholder="Project title"
//         onChange={e => setTitle(e.target.value)}
//       />

//       <input
//         type="file"
//         onChange={e => setImage(e.target.files[0])}
//       />

//       <button onClick={submit}>Upload</button>
//     </div>
//   );
// }
import { useState } from "react";
import api from "../api/axios";

export default function AddProject() {
  const [data, setData] = useState({
    title: "",
    description: "",
    image: "",
    github: "",
  });

  const submit = async () => {
    await api.post("/projects", data, {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });
    alert("Project Added");
  };

  return (
    <div className="p-10 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Add Project</h2>

      {Object.keys(data).map((key) => (
        <input
          key={key}
          placeholder={key}
          className="border w-full p-2 mb-3"
          onChange={(e) => setData({ ...data, [key]: e.target.value })}
        />
      ))}

      <button onClick={submit} className="bg-black text-white px-4 py-2">
        Save
      </button>
    </div>
  );
}
