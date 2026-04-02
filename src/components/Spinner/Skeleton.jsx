const Skeleton = () => {
  return (
    <div className="min-h-screen bg-white p-8 space-y-10">
      {/* Navbar Skeleton */}
      <div className="flex justify-between items-center animate-pulse">
        <div className="h-10 w-32 bg-gray-200 rounded-lg"></div>
        <div className="flex gap-4">
          <div className="h-6 w-16 bg-gray-200 rounded"></div>
          <div className="h-6 w-16 bg-gray-200 rounded"></div>
        </div>
      </div>

      {/* Hero Section Skeleton */}
      <div className="flex flex-col items-center space-y-6 py-20 animate-pulse">
        <div className="h-12 w-3/4 bg-gray-300 rounded-xl"></div>
        <div className="h-6 w-1/2 bg-gray-200 rounded-lg"></div>
        <div className="h-14 w-40 bg-blue-100 rounded-full mt-4"></div>
      </div>

      {/* Projects Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-pulse">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-4">
            <div className="h-48 bg-gray-200 rounded-2xl w-full"></div>
            <div className="h-6 bg-gray-300 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skeleton;