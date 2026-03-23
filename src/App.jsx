import React, { useState } from 'react';
import LandingPage from './components/LandingPage'; // Your "What's Your Name" page
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import About from './components/About';
import Projects from './components/Project';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/Arrow';

function App() {
  const [name, setName] = useState("");
  const [isEntered, setIsEntered] = useState(false);

  const handleProceed = (inputName) => {
    if (inputName.trim()) {
      setName(inputName);
      setIsEntered(true);
    }
  };

  return (

    <div className="min-h-screen bg-white">
      {!isEntered ? (
        <LandingPage onProceed={handleProceed} />
      ) : (
        <>
          <Navbar name={name} />
          <Hero name={name} />
          <About/>
          <Projects />
          <Services />
          <Contact name={name}/>
          <Footer name={name} />
          <ScrollToTop />
        </>
      )}
    </div>
  );
}

export default App;