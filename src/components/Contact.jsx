import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = ({ name }) => {
  const [state, setState] = useState({ submitting: false, success: false });

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setState({ ...state, submitting: true });

    const formData = new FormData(e.target);
    
    try {
      const response = await fetch("https://formspree.io/f/mbdzpwkq", {
        method: "POST",
        body: formData, 
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setState({ submitting: false, success: true });
        e.target.reset(); 
      } else {
        alert("Submission failed. Please try again.");
        setState({ ...state, submitting: false });
      }
    } catch (error) {
      console.error(error);
      setState({ ...state, submitting: false });
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }} 
      transition={{ duration: 0.8, ease: "easeOut" }}

     id="contact" className="py-24 px-6 bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Let's Connect, <span className="text-blue-500 underline decoration-blue-500/30 underline-offset-8 capitalize">{name}</span>
          </h2>
          {state.success ? (
            <p className="mt-4 text-green-400 text-lg font-bold">Message received! I'll get back to you soon.</p>
          ) : (
            <p className="mt-4 text-slate-400 text-lg">Have a project in mind? Let’s make it happen.</p>
          )}
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            
            
            <form onSubmit={handleSubmit} className="relative bg-slate-900/80 backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative">
                 
                  <input name="name" type="text" defaultValue={name} required className="w-full bg-transparent border-b-2 border-slate-700 py-3 outline-none focus:border-blue-500 transition-all peer text-white" />
                  <label className="absolute left-0 top-3 text-slate-500 transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-blue-500 peer-valid:-top-4 peer-valid:text-xs">Your Name</label>
                </div>
                
                <div className="relative">
                  
                  <input name="email" type="email" required className="w-full bg-transparent border-b-2 border-slate-700 py-3 outline-none focus:border-blue-500 transition-all peer text-white" />
                  <label className="absolute left-0 top-3 text-slate-500 transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-blue-500 peer-valid:-top-4 peer-valid:text-xs">Email Address</label>
                </div>
              </div>

              <div className="relative pt-4">
                
                <textarea name="message" required rows="4" className="w-full bg-transparent border-b-2 border-slate-700 py-3 outline-none focus:border-blue-500 transition-all peer text-white resize-none"></textarea>
                <label className="absolute left-0 top-7 text-slate-500 transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-500 peer-valid:top-0 peer-valid:text-xs">Project Details</label>
              </div>

              <button 
                type="submit" 
                disabled={state.submitting}
                className="group relative w-full h-14 bg-blue-600 rounded-xl overflow-hidden transition-all active:scale-95 shadow-lg shadow-blue-900/20 disabled:opacity-50"
              >
                <div className="absolute inset-0 w-3 bg-white/20 transition-all duration-[400ms] ease-out group-hover:w-full"></div>
                <span className="relative font-bold text-lg">
                  {state.submitting ? "Sending..." : "Send Message"}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;