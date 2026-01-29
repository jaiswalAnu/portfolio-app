// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Projects from "./pages/Projects";
// import Blog from "./pages/Blog";
// import Contact from "./pages/Contact";


// export default function App() {
//   return (
//     <div className="flex flex-col min-h-screen">
//       <Header />
//       <main className="flex-grow">
//         <Home />
//         <About />
//         <Projects />
//         <Blog />
//         <Contact />
//       </main>
//       <Footer />
//     </div>
//   );
// }
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
// import { Routes, Route } from "react-router-dom";
// import Projects from "./pages/Projects";
import AdminLogin from "./admin/AdminLogin";
import Dashboard from "./admin/Dashboard";
import AddProject from "./admin/AddProject";
export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/add-project" element={<AddProject />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
