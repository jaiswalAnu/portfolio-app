import { useEffect, useState } from "react";
import { apiFetch } from "../utils/api";

export default function BlogsTable() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    apiFetch("/blogs").then(setBlogs);
  }, []);

  return (
    <table className="w-full border">
      <thead className="bg-gray-200">
        <tr>
          <th>Title</th>
        </tr>
      </thead>
      <tbody>
        {blogs.map(b => (
          <tr key={b._id} className="border-t">
            <td className="p-2">{b.title}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
