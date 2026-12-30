import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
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

const Services = () => {
  const services = [
    {
      title: "Frontend Excellence",
      icon: "🎨",
      features: [
        "Captivating UI Design: Engaging, modern interfaces.",
        "Flawless Development: Pixel-perfect React & Next.js implementation.",
        "Lightning-Fast Performance: Optimized for speed and Core Web Vitals.",
        "Inclusive Accessibility: WCAG compliant for all users."
      ]
    },
    {
      title: "Robust Backend",
      icon: "⚙️",
      features: [
        "Scalable Architecture: Next.js Server Actions, Node.js & Express APIs.",
        "Database Design: PostgreSQL (Neon), Prisma ORM, MongoDB & MySQL.",
        "Secure Auth & Validation: Clerk RBAC, JWT, and Zod schema validation.",
        "Real-time Logic: Smooth data handling and integration."
      ]
    },
    {
      title: "Deployment & Hosting",
      icon: "🚀",
      features: [
        "Cloud Hosting: Expert deployment on Render, Vercel, or AWS.",
        "CI/CD Pipelines: Automated workflows for seamless updates.",
        "Domain Setup: SSL configuration and custom domain mapping.",
        "Monitoring: Ensuring 99.9% uptime for your applications."
      ]
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-gray-400">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            Services <span className="text-blue-600">Offered</span>
          </h2>
          <p className="mt-4 text-slate-800 text-lg max-w-2xl mx-auto">
            From initial design to final deployment, I provide end-to-end solutions
            built with modern technologies and collaborative excellence.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="p-8 rounded-3xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 group"
            >
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform inline-block">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">{service.title}</h3>
              <ul className="space-y-4">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <span className="text-blue-500 mt-1">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
