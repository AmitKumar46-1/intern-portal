import React from 'react';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800">
      
      <div className="flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-4xl">
          
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Make a 
            <span className="text-gray-400"> Difference</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join our community of passionate interns working together to create positive change in the world.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="/login"
              className="px-8 py-4 bg-white text-black font-semibold text-lg rounded-xl 
                hover:bg-gray-200 transform hover:scale-105 transition-all duration-200 
                shadow-lg hover:shadow-white/20"
            >
              Get Started
            </a>
            
            <a 
              href="/dashboard"
              className="px-8 py-4 bg-transparent border-2 border-gray-600 text-white font-semibold text-lg rounded-xl 
                hover:border-gray-400 hover:bg-gray-800/50 transform hover:scale-105 transition-all duration-200"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
      
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">
            Why Join Our Program?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/30 rounded-2xl p-8 text-center hover:bg-gray-800/50 transition-all duration-300">
              <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Build Community</h3>
              <p className="text-gray-400">Connect with like-minded individuals and create lasting impact together.</p>
            </div>
            
            <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/30 rounded-2xl p-8 text-center hover:bg-gray-800/50 transition-all duration-300">
              <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Gain Experience</h3>
              <p className="text-gray-400">Develop valuable skills while making a meaningful contribution to society.</p>
            </div>
            
            <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/30 rounded-2xl p-8 text-center hover:bg-gray-800/50 transition-all duration-300">
              <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Track Progress</h3>
              <p className="text-gray-400">Monitor your achievements and compete on our leaderboard system.</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join hundreds of interns making a real difference in their communities.
          </p>
          <a 
            href="/login"
            className="inline-block px-10 py-4 bg-white text-black font-bold text-lg rounded-xl 
              hover:bg-gray-200 transform hover:scale-105 transition-all duration-200 
              shadow-lg hover:shadow-white/20"
          >
            Join Now
          </a>
        </div>
      </div>
      
      <footer className="py-8 px-4 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-500">
            2025 NGO Intern Portal. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;