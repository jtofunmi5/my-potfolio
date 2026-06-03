import React from 'react';

const Projects = () => {
  const projectData = [
    {
      title: "Full-Stack Appointment System",
      description: "A complete scheduling solution with real-time booking, automated emails, and a custom dashboard.",
      tech: ["React", "Node.js", "MongoDB", "Render","EXPRESS"],
      link: "https://appointment-system-rtoh.vercel.app/", 
      type: "Featured"
    },
    {
      title: "Inventory Management System",
      description: "An enterprise-grade IMS for tracking stock levels, orders, and sales with data visualization.",
      tech: ["MERN Stack", "Tailwind CSS", "Mongoose"],
      link: "#",
      type: "In Progress"
    },
    
    {
      title: "Patient Dashboard Frontend",
      description: "Frontend via API.",
      tech: ["React", "Tailwind CSS", "Vercel"],
      link: "https://patient-dashboard-cyan-sigma.vercel.app/",
      type: "Dashboard"
    },

     {
      title: "Shine Luxury: Spatial Interior Suite",
      description: "Timeless furniture pieces that turn your house into a home",
      tech: ["React", "Tailwind CSS", "Vercel"],
      link: "https://main-furniture-5h9c.vercel.app/",
      type: "Enterprise"
    },

    {
      title: "3D Avatar Portfolio",
      description: "Custom VRChat models and 3D assets created using Blender and Unity.",
      tech: ["Blender", "Unity", "3D Modeling"],
      link: "https://drive.google.com/drive/folders/1K45MxacSl21awdSsT9pkqYNJxnaFA2Ko",
      type: "Creative"
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-gray-400">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Selected <span className="text-blue-600">PROJECTS</span>
            </h2>
            <p className="text-slate-500 mt-4 text-lg">A glimpse into the systems I've built and deployed.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData.map((project, index) => (
            <div key={index} className="group relative bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="flex justify-between items-start mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {project.type}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{project.title}</h3>
              <p className="text-slate-600 mb-6 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs font-semibold text-slate-500 bg-slate-200/50 px-2 py-1 rounded-md">
                    {t}
                  </span>
                ))}
              </div>

              <a 
                href={project.link} 
                className="inline-flex items-center font-bold text-slate-900 group-hover:text-blue-600 transition-colors"
              >
                View Project 
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;