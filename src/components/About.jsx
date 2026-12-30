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

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-gray-400">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-5xl font-bold text-slate-900 mb-12 tracking-tight"
        >
          <span className="text-blue-600">ABOUT ME</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-4">From Caregiving to Coding</h3>
            <p className="text-slate-600 leading-relaxed text-lg">
              I’m a Full-Stack Developer who believes code should solve real-world problems, not just pass tests. My journey started in caregiving, which taught me that the best software is built with empathy for the person using it. Whether I’m building a Next.js and PostgreSQL dashboard with Prisma or a MERN-stack appointment system, I’m focused on crafting tools that make life easier.
            </p>
          </motion.div>

          <motion.div
            variants={cardVariants}
            className="bg-blue-900 p-8 rounded-3xl shadow-lg text-white"
          >
            <h3 className="text-2xl font-bold mb-4">My Tech Stack Skills</h3>
            <div className="flex flex-wrap gap-2">
              {['Next.js', 'React', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Neon', 'MongoDB', 'MySQL', 'Clerk', 'Zod', 'JWT', 'HTML', 'CSS', 'Vite', 'Git', 'Adobe Illustrator'].map((tech) => (
                <span key={tech} className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={cardVariants}
            className="bg-slate-900 p-8 rounded-3xl text-white"
          >
            <h3 className="text-xl font-bold mb-2">Beyond the Terminal</h3>
            <p className="text-slate-300 text-sm">
              When I'm not debugging, you'll find me on the pitch in <strong className="text-white">EA Sports FC</strong> or experimenting with <strong className="text-white">3D modeling in Blender</strong> for VRChat avatars.
            </p>
          </motion.div>

          <motion.div
            variants={cardVariants}
            className="md:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between"
          >
            <div>
              <p className="text-slate-400 uppercase text-xs font-bold tracking-widest">Currently</p>
              <p className="text-slate-800 text-xl font-semibold">Available for Freelance on Fiverr</p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center animate-pulse">
              <div className="h-4 w-4 bg-green-500 rounded-full"></div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
