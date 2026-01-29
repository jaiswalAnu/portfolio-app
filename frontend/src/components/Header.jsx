// import { Link } from "react-router-dom";

// export default function Header() {
//   return (
//     <header className="bg-black text-white p-4">
//       <div className="container mx-auto flex justify-between items-center">
        
//         <h1 className="text-xl font-bold">
//           <Link to="/">Anurag Portfolio</Link>
//         </h1>

//         <nav className="space-x-4">
//           <Link to="/" className="hover:text-gray-400">Home</Link>
//           <Link to="/about" className="hover:text-gray-400">About</Link>
//           <Link to="/projects" className="hover:text-gray-400">Projects</Link>
//           <Link to="/blog" className="hover:text-gray-400">Blog</Link>
//           <Link to="/contact" className="hover:text-gray-400">Contact</Link>
//         </nav>

//       </div>
//     </header>
//   );
// }
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  // 🔐 Admin check
  const isAdmin = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <header className="bg-black text-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-xl font-bold">
          <Link to="/">Anurag Portfolio</Link>
        </h1>

        {/* Navigation */}
        <nav className="flex gap-5 items-center">

          {/* Public Routes */}
          <Link to="/" className="hover:text-gray-400">Home</Link>
          <Link to="/about" className="hover:text-gray-400">About</Link>
          <Link to="/projects" className="hover:text-gray-400">Projects</Link>
          <Link to="/blog" className="hover:text-gray-400">Blog</Link>
          <Link to="/contact" className="hover:text-gray-400">Contact</Link>

          {/* Admin Routes */}
          {!isAdmin ? (
            <Link
              to="/admin/login"
              className="border px-3 py-1 rounded hover:bg-white hover:text-black"
            >
              Admin Login
            </Link>
          ) : (
            <>
              <Link
                to="/admin/dashboard"
                className="hover:text-yellow-400"
              >
                Dashboard
              </Link>

              <Link
                to="/admin/add-project"
                className="hover:text-yellow-400"
              >
                Add Project
              </Link>

              <button
                onClick={logout}
                className="border px-3 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}

        </nav>
      </div>
    </header>
  );
}
