import React, { useState, lazy, Suspense } from 'react';
import LandingPage from './components/LandingPage';
import Spinner from './components/Spinner/Spinner';
import Skeleton from './components/Spinner/Skeleton';
import Loader from './components/Spinner/Loader';
import CombinedLoader from './components/Spinner/CombinedLoader';

const Hero = lazy(() => import('./components/Hero'));
const Navbar = lazy(() => import('./components/Navbar'));
const About = lazy(() => import('./components/About'));
const Projects = lazy(() => import('./components/Project'));
const Services = lazy(() => import('./components/Services'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const ScrollToTop = lazy(() => import('./components/Arrow'));

function App() {
  const [name, setName] = useState("");
  const [isEntered, setIsEntered] = useState(false);
  const [isBtnLoading, setIsBtnLoading] = useState(false); // New state

  const handleProceed = (inputName) => {
    if (inputName.trim()) {
      setIsBtnLoading(true); // Start button spinner

      // Give it 1 second to look "processed" before switching
      setTimeout(() => {
        setName(inputName);
        setIsEntered(true);
        setIsBtnLoading(false);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {!isEntered ? (
        // Pass the loading state down to the LandingPage
        <LandingPage onProceed={handleProceed} isBtnLoading={isBtnLoading} />
      ) : (
        <Suspense fallback={<CombinedLoader /> }>
          <Navbar name={name} />
          <Hero name={name} />
          <About />
          <Projects />
          <Services />
          <Contact name={name} />
          <Footer name={name} />
          <ScrollToTop />
        </Suspense>
      )}
    </div>
  );
}
export default App;