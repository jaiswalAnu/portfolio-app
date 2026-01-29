import { useState } from "react";
import { apiFetch } from "../utils/api";

export default function EditProject({ project, onSaved }) {
  const [title, setTitle] = useState(project.title);

  const save = async () => {
    await apiFetch(`/projects/${project._id}`, {
      method: "PUT",
      body: JSON.stringify({ title })
    });
    onSaved();
  };

  return (
    <div className="p-4 border">
      <input
        className="border p-2"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={save} className="ml-2 bg-black text-white px-4">
        Save
      </button>
    </div>
  );
}
