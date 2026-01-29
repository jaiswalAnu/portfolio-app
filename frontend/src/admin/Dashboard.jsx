export default function Dashboard() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
      <a href="/admin/add-project" className="text-blue-500">
        ➕ Add New Project
      </a>
    </div>
  );
}
