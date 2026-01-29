// import ProjectCard from "../components/ProjectCard";

// // 👇 Images import
// import homecredit from "../assets/homecredit.jpg";

// export default function Projects() {
//   const projects = [
//     {
//       title: "Home Credit Risk Prediction",
//       image: homecredit,
//       description:
//         "End-to-end machine learning project predicting loan default risk using feature engineering, model training, and deployment-ready pipeline.",
//       github: "https://github.com/jaiswalAnu/credit_prediction.git",
    
//     },
//   ];

//   return (
//     <section className="px-6 py-12 max-w-7xl mx-auto">
//       <div className="text-center mb-14">
//         <h2 className="text-4xl font-bold mb-3">Projects</h2>
//         <p className="text-gray-600">
//           A collection of real-world projects showcasing my skills.
//         </p>
//       </div>

//       <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
//         {projects.map((project, index) => (
//           <ProjectCard key={index} {...project} />
//         ))}
//       </div>
//     </section>
//   );
// }
import ProjectCard from "../components/ProjectCard";

// 👇 Image import (assets folder se)
import homecredit from "../assets/homecredit.jpg";

export default function Projects() {
  const projects = [
    {
      title: "Home Credit Risk Prediction",
      image: homecredit,
      description:
        "End-to-end machine learning project predicting loan default risk using feature engineering, model training, and deployment-ready pipeline.",
      github: "https://github.com/jaiswalAnu/credit_prediction.git",
      demo: "", // optional
    },
    {
      title: "Home Credit Risk Prediction",
      image: homecredit,
      description:
        "End-to-end machine learning project predicting loan default risk using feature engineering, model training, and deployment-ready pipeline.",
      github: "https://github.com/jaiswalAnu/credit_prediction.git",
      demo: "", // optional
    },
    {
      title: "Home Credit Risk Prediction",
      image: homecredit,
      description:
        "End-to-end machine learning project predicting loan default risk using feature engineering, model training, and deployment-ready pipeline.",
      github: "https://github.com/jaiswalAnu/credit_prediction.git",
      demo: "", // optional
    },
    {
      title: "Home Credit Risk Prediction",
      image: homecredit,
      description:
        "End-to-end machine learning project predicting loan default risk using feature engineering, model training, and deployment-ready pipeline.",
      github: "https://github.com/jaiswalAnu/credit_prediction.git",
      demo: "", // optional
    },
    {
      title: "Home Credit Risk Prediction",
      image: homecredit,
      description:
        "End-to-end machine learning project predicting loan default risk using feature engineering, model training, and deployment-ready pipeline.",
      github: "https://github.com/jaiswalAnu/credit_prediction.git",
      demo: "", // optional
    },
  ];

  return (
    <section className="px-6 py-12 max-w-7xl mx-auto">
      
      {/* Page Header */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold mb-3">Projects</h2>
        <p className="text-gray-600">
          A collection of real-world projects showcasing my skills.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            image={project.image}
            description={project.description}
            github={project.github}
            demo={project.demo}
          />
        ))}
      </div>
    </section>
  );
}
