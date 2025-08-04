import React from 'react';

const Navbar = () => {
  return (
    <div className="m-4">
      <nav className="flex items-center justify-between px-8 py-4 bg-gray-900/95 backdrop-blur-lg border border-gray-700/50 shadow-xl rounded-2xl">
        
        <div className="flex items-center">
          <div className="text-3xl font-bold text-white tracking-wider">
            INTERN
            <span className="text-gray-400 text-sm ml-2 font-normal">Portal</span>
          </div>
        </div>

        <ul className="flex items-center space-x-8">
          <li>
            <a
              href="/"
              className="text-gray-300 hover:text-white text-lg font-medium transition-all duration-200 hover:scale-105 relative group"
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
          </li>
          
          <li>
            <a
              href="/login"
              className="text-gray-300 hover:text-white text-lg font-medium transition-all duration-200 hover:scale-105 relative group"
            >
              Login
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
          </li>
          
          <li>
            <a
              href="/dashboard"
              className="text-gray-300 hover:text-white text-lg font-medium transition-all duration-200 hover:scale-105 relative group"
            >
              Dashboard
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
          </li>
          
          <li>
            <a
              href="/leaderboard"
              className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white text-lg font-medium rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-gray-700/25"
            >
              Leaderboard
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;