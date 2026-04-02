import { useEffect } from 'react';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

// Configure the color (optional)
NProgress.configure({ showSpinner: false, speed: 400 });

const Loader = () => {
  useEffect(() => {
    NProgress.start(); // Start the bar when this component mounts
    return () => {
      NProgress.done(); // Stop it when the components load
    };
  }, []);

  return null; // This component doesn't need to render anything itself
};

export default Loader;