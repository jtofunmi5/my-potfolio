import React, { useState } from 'react';

const LandingPage = ({ onProceed, isBtnLoading }) => {
  const [nameInput, setNameInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onProceed(nameInput);
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-[#0f172a] p-6">
      <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl w-full gap-12">
        
        
        <div className="flex-1 space-y-8 text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
            Who is <span className="text-blue-500">Visiting?</span>
          </h1>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row w-full max-w-md bg-white rounded-2xl overflow-hidden shadow-2xl">
            <input 
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Enter your name"
              className="flex-1 px-8 py-5 text-gray-800 outline-none text-lg"
              disabled={isBtnLoading}
            />
            <button 
  type="submit"
  disabled={isBtnLoading}
  className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 font-bold text-lg transition-all active:scale-95 flex items-center justify-center min-w-[160px]"
>
  {isBtnLoading ? (
    /* This div is the spinner */
    <div className="h-6 w-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
  ) : (
    "Proceed"
  )}
</button>
          </form>
          
          <p className="text-slate-400 font-medium">
            Enter your name to unlock the full experience.
          </p>
        </div>

        
        <div className="flex-1 flex justify-center items-center">
          <img 
            src="https://michaelking.vercel.app/static/media/what.d16afd4c83903a121ba5.png" 
            alt="Welcome Illustration" 
            className="w-full max-w-[400px] md:max-w-[500px] drop-shadow-2xl animate-pulse"
          />
        </div>

      </div>
    </div>
  );
};

export default LandingPage;