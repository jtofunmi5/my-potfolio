import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ name }) => {
  return (
    <section id="home" className="relative h-screen w-full flex flex-col items-center justify-center px-6 overflow-hidden">
      
      
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.3)), url('https://michaelking.vercel.app/static/media/nikita-kachanovsky-OVbeSXRk_9E-unsplash.61d62b90696a528ad44a.jpg')` 
        }}
      ></div>
    
      
      <div className="relative z-10 text-center animate-in fade-in duration-1000">
        <motion.h1 
        
        initial={{ opacity: 0,x:-100, scale:0.9 }}
          animate={{ opacity: 1,x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        className="text-5xl   md:text-8xl font-bold text-white leading-tight">
          Welcome, <span className="text-blue-500 uppercase tracking-tight">{name}!</span> 🚀
        </motion.h1>
        
        <motion.p className="mt-6 text-lg md:text-xl text-white max-w-2xl mx-auto font-medium">
          I'm a Full-Stack Developer specializing in the MERN stack. 
          I build digital experiences that are as functional as they are beautiful.
        </motion.p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button 
             onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 hover:scale-105 transition-all shadow-lg shadow-blue-500/20">
            View My Work
          </button>
          <button 
           onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="border-2 border-white/30 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-all">
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;