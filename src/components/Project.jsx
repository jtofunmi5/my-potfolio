import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Projects = () => {
  const projectData = [
    {
      title: "School Management System",
      description: "A full-stack school dashboard with role-based access (Clerk) and Zod-validated Server Actions for managing students, teachers, parents, classes, subjects, events, and announcements.",
      tech: ["Next.js", "JavaScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Neon", "Clerk", "Zod"],
      link: "https://school-management-dun-seven.vercel.app/",
      type: "Live"
    },
    {
      title: "Full-Stack Appointment System",
      description: "A complete scheduling platform with real-time booking, automated email notifications, and a custom admin dashboard.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Render"],
      link: "https://appointment-system-rtoh.vercel.app/",
      type: "Featured"
    },
    {
      title: "Patient Dashboard",
      description: "A responsive healthcare dashboard frontend that fetches and displays patient data from an external API.",
      tech: ["React", "Tailwind CSS", "REST API", "Vercel"],
      link: "https://patient-dashboard-cyan-sigma.vercel.app/",
      type: "Dashboard"
    },
    {
      title: "Shine Luxury Interior Suite",
      description: "A modern furniture and interior design website showcasing timeless pieces that turn a house into a home.",
      tech: ["React", "Tailwind CSS", "Vercel"],
      link: "https://main-furniture-5h9c.vercel.app/",
      type: "E-Commerce"
    },
    {
      title: "3D Avatar Portfolio",
      description: "Custom VRChat avatars and 3D assets created and optimized using Blender and Unity.",
      tech: ["Blender", "Unity", "3D Modeling"],
      link: "https://drive.google.com/drive/folders/1K45MxacSl21awdSsT9pkqYNJxnaFA2Ko",
      type: "Creative"
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-gray-400">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-between items-end mb-12"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Selected <span className="text-blue-600">PROJECTS</span>
            </h2>
            <p className="text-slate-800 mt-4 text-lg">A glimpse into the systems I've built and deployed.</p>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projectData.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group relative bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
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
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center font-bold text-slate-900 group-hover:text-blue-600 transition-colors"
              >
                View Project
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
