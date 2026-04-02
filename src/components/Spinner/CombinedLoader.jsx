import React, { useEffect } from 'react';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

// Custom configuration for the top bar
NProgress.configure({ showSpinner: false, speed: 500 });

const CombinedLoader = () => {
  useEffect(() => {
    NProgress.start(); // Start the top bar
    return () => {
      NProgress.done(); // Finish the top bar when the page loads
    };
  }, []);

  return (
    <div className="min-h-screen bg-white p-6 space-y-10 animate-pulse">
      {/* Top Bar is active, now we show the Skeleton shapes below */}
      
      {/* Navbar Skeleton */}
      <div className="h-16 bg-gray-100 rounded-2xl w-full"></div>
      
      {/* Hero Skeleton */}
      <div className="flex flex-col items-center py-20 space-y-6">
        <div className="h-14 w-3/4 bg-gray-200 rounded-lg"></div>
        <div className="h-6 w-1/2 bg-gray-100 rounded-lg"></div>
        <div className="h-12 w-40 bg-blue-50 rounded-full mt-4"></div>
      </div>
      
      {/* Grid Skeleton (for Projects/Services) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-4">
            <div className="h-52 bg-gray-100 rounded-3xl w-full"></div>
            <div className="h-6 bg-gray-200 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CombinedLoader;