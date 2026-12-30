import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = ({ name }) => {
  const [state, setState] = useState({ submitting: false, success: false, error: "" });

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setState({ submitting: true, success: false, error: "" });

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
        setState({ submitting: false, success: true, error: "" });
        e.target.reset(); 
      } else {
        setState({ submitting: false, success: false, error: "Submission failed. Please try again." });
      }
    } catch (error) {
      console.error(error);
      setState({ submitting: false, success: false, error: "Network error. Please check your connection and try again." });
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: false, amount: 0.15 }} 
      transition={{ duration: 0.8, ease: "easeOut" }}

     id="contact" className="py-24 px-6 bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Let's Connect, <span className="text-blue-500 underline decoration-blue-500/30 underline-offset-8 capitalize">{name}</span>
          </h2>
          {state.success ? (
            <p role="status" className="mt-4 text-green-400 text-lg font-bold">Message received! I'll get back to you soon.</p>
          ) : state.error ? (
            <p role="alert" className="mt-4 text-red-400 text-lg font-medium">{state.error}</p>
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
                 
                  <input id="contact-name" name="name" type="text" defaultValue={name} placeholder=" " required className="w-full bg-transparent border-b-2 border-slate-700 py-3 outline-none focus:border-blue-500 transition-all peer text-white" />
                  <label htmlFor="contact-name" className="absolute left-0 -top-4 text-xs text-slate-400 transition-all pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-blue-500">Your Name</label>
                </div>
                
                <div className="relative">
                  
                  <input id="contact-email" name="email" type="email" placeholder=" " required className="w-full bg-transparent border-b-2 border-slate-700 py-3 outline-none focus:border-blue-500 transition-all peer text-white" />
                  <label htmlFor="contact-email" className="absolute left-0 -top-4 text-xs text-slate-400 transition-all pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-blue-500">Email Address</label>
                </div>
              </div>

              <div className="relative pt-4">
                
                <textarea id="contact-message" name="message" placeholder=" " required rows="4" className="w-full bg-transparent border-b-2 border-slate-700 py-3 outline-none focus:border-blue-500 transition-all peer text-white resize-none"></textarea>
                <label htmlFor="contact-message" className="absolute left-0 top-0 text-xs text-slate-400 transition-all pointer-events-none peer-placeholder-shown:top-7 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-500">Project Details</label>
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