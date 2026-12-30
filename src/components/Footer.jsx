import React from 'react';

const Footer = ({ name }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 bg-slate-950 border-t border-white/5 text-slate-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Branding */}
        <div>
          <h3 className="text-white font-bold text-xl tracking-tighter">
            Charles<span  className="text-blue-500">.dev</span>
          </h3>
          
        </div>

        
        <div className="text-center">
          <p className="text-sm">
            © {currentYear} All rights reserved. 
          </p>
          <p className="text-xs mt-1 italic">
            Thanks for visiting, {name}!
          </p>
        </div>

        {/* Social Quick-Links */}
        <div className="flex gap-6">
          <a
            href="https://github.com/jtofunmi5"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.fiverr.com/ct935234"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors"
          >
            Fiverr
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;