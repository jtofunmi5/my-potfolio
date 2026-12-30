import React from 'react';
import { motion } from 'framer-motion';

const smoothEase = [0.22, 1, 0.36, 1];

const assembleTransition = (delay = 0) => ({
  duration: 0.9,
  delay,
  ease: smoothEase,
});

const Hero = ({ name }) => {
  return (
    <section
      id="home"
      className="relative h-screen w-full flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: smoothEase }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.3)), url("/assets/HeroBg.webp")`,
        }}
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
        className="relative z-10 text-center"
      >
        <h1 className="text-5xl md:text-8xl font-bold text-white leading-tight flex flex-wrap items-center justify-center gap-x-4">
          <motion.span
            variants={{
              hidden: { opacity: 0, x: -120, y: -30 },
              visible: { opacity: 1, x: 0, y: 0, transition: assembleTransition(0.1) },
            }}
            className="inline-block"
          >
            Welcome,
          </motion.span>
          <motion.span
            variants={{
              hidden: { opacity: 0, x: 120, y: -30 },
              visible: { opacity: 1, x: 0, y: 0, transition: assembleTransition(0.1) },
            }}
            className="inline-block"
          >
            <span className="text-blue-500 uppercase tracking-tight">
              {name}!
            </span>{' '}
            🚀
          </motion.span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-white max-w-2xl mx-auto font-medium space-y-1">
          <motion.span
            variants={{
              hidden: { opacity: 0, x: -90 },
              visible: { opacity: 1, x: 0, transition: assembleTransition(0.25) },
            }}
            className="block"
          >
            I'm a Full-Stack Developer specializing in Next.js, PostgreSQL, and the MERN stack.
          </motion.span>
          <motion.span
            variants={{
              hidden: { opacity: 0, x: 90 },
              visible: { opacity: 1, x: 0, transition: assembleTransition(0.32) },
            }}
            className="block"
          >
            I build digital experiences that are as functional as they are beautiful.
          </motion.span>
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            type="button"
            variants={{
              hidden: { opacity: 0, x: -80, y: 60 },
              visible: { opacity: 1, x: 0, y: 0, transition: assembleTransition(0.4) },
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              document
                .getElementById('projects')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
          >
            View My Work
          </motion.button>
          <motion.button
            type="button"
            variants={{
              hidden: { opacity: 0, x: 80, y: 60 },
              visible: { opacity: 1, x: 0, y: 0, transition: assembleTransition(0.4) },
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              document
                .getElementById('contact')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="border-2 border-white/30 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
          >
            Contact Me
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
