import React, { useState } from 'react';

const Navbar = ({ name }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4">
      
      <div className="max-w-7xl mx-auto bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-3 flex justify-between items-center shadow-2xl">
        
        
        <div className="text-white font-bold text-2xl tracking-tighter">
         Welcome <span className="text-blue-500">'{name}'</span>
        </div>

        
        <ul className="hidden md:flex gap-8 text-slate-200 font-medium">
          <li>
            <button
              type="button"
              onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-blue-400 cursor-pointer transition-colors"
            >
              Home
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-blue-400 cursor-pointer transition-colors"
            >
              About
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-blue-400 cursor-pointer transition-colors"
            >
              Projects
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-blue-400 cursor-pointer transition-colors"
            >
              Services
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-blue-400 cursor-pointer transition-colors"
            >
              Contact
            </button>
          </li>
        </ul>

        
        <div className="hidden md:block">
          <button 
           type="button"
           onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-bold transition-all active:scale-95">
            Hire Me
          </button>
        </div>

       
        <button 
          type="button"
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
          </svg>
        </button>
      </div>


      
      {isOpen && (
        <div className="md:hidden mt-2 bg-slate-900/90 backdrop-blur-lg border border-white/10 rounded-2xl p-6 flex flex-col gap-4 text-white">
          <button 
           type="button"
           onClick={() => {
            document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
          setIsOpen(false); }}
          
          className="text-lg text-left hover:text-blue-400 transition-colors">Home</button>
           
            <button 
           type="button"
           onClick={() => {
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          setIsOpen(false); }}
          
          className="text-lg text-left hover:text-blue-400 transition-colors">About</button>
          
           <button 
           type="button"
           onClick={() => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          setIsOpen(false); }}
          
          className="text-lg text-left hover:text-blue-400 transition-colors">Projects</button>
          
            <button 
           type="button"
           onClick={() => {
            document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
          setIsOpen(false); }}
          
          className="text-lg text-left hover:text-blue-400 transition-colors">Services</button>
          
            <button 
           type="button"
           onClick={() => {
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          setIsOpen(false); }}
          
          className="text-lg text-left hover:text-blue-400 transition-colors">Contact</button>

          <button
            type="button"
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              setIsOpen(false);
            }}
            className="bg-blue-600 hover:bg-blue-700 w-full py-3 rounded-xl font-bold transition-colors"
          >
            Hire Me
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;