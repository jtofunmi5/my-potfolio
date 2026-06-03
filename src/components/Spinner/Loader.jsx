import { useEffect } from 'react';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

// Configure the color (optional)
NProgress.configure({ showSpinner: false, speed: 400 });

const Loader = () => {
  useEffect(() => {
    NProgress.start(); 
    return () => {
      NProgress.done(); 
    };
  }, []);

  return null; 
};

export default Loader;