import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [userData, setUserData] = useState({
    name: '',
    referralCode: '',
    donationsRaised: 0,
    totalReferrals: 0,
    rank: 0
  });
  const [copiedIndex, setCopiedIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setUserData({
        name: 'John doe',
        referralCode: 'johndoe2025',
        donationsRaised: 15750,
        totalReferrals: 12,
        rank: 5
      });
      setIsLoading(false);
    }, 800);
  }, []);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(userData.referralCode);
    setCopiedIndex(0);
    setTimeout(() => setCopiedIndex(-1), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center justify-center">
        <div className="text-white text-xl">Loading your dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Welcome back, {userData.name}</h1>
          <p className="text-gray-400 text-lg">Here's your performance overview</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-900/95 backdrop-blur-lg border border-gray-700/50 shadow-xl rounded-2xl p-6 hover:shadow-gray-700/25 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Total Raised</p>
                <p className="text-3xl font-bold text-white mt-1">${userData.donationsRaised.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                <span className="text-green-400 text-xl">💰</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/95 backdrop-blur-lg border border-gray-700/50 shadow-xl rounded-2xl p-6 hover:shadow-gray-700/25 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Referrals</p>
                <p className="text-3xl font-bold text-white mt-1">{userData.totalReferrals}</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <span className="text-blue-400 text-xl">👥</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/95 backdrop-blur-lg border border-gray-700/50 shadow-xl rounded-2xl p-6 hover:shadow-gray-700/25 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Current Rank</p>
                <p className="text-3xl font-bold text-white mt-1">#{userData.rank}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                <span className="text-yellow-400 text-xl">🏆</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/95 backdrop-blur-lg border border-gray-700/50 shadow-xl rounded-2xl p-6 hover:shadow-gray-700/25 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">This Month</p>
                <p className="text-3xl font-bold text-white mt-1">$450</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <span className="text-purple-400 text-xl">📈</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-gray-900/95 backdrop-blur-lg border border-gray-700/50 shadow-xl rounded-2xl p-6">
            <h3 className="text-2xl font-bold text-white mb-6">Recent Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl border border-gray-700/30">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                    <span className="text-green-400">✅</span>
                  </div>
                  <div>
                    <p className="text-white font-medium">New donation received</p>
                    <p className="text-gray-400 text-sm">2 hours ago</p>
                  </div>
                </div>
                <span className="text-green-400 font-bold">+$150</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl border border-gray-700/30">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                    <span className="text-blue-400">👤</span>
                  </div>
                  <div>
                    <p className="text-white font-medium">New referral joined</p>
                    <p className="text-gray-400 text-sm">1 day ago</p>
                  </div>
                </div>
                <span className="text-blue-400 font-bold">+$25</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl border border-gray-700/30">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                    <span className="text-purple-400">🎯</span>
                  </div>
                  <div>
                    <p className="text-white font-medium">Goal milestone reached</p>
                    <p className="text-gray-400 text-sm">3 days ago</p>
                  </div>
                </div>
                <span className="text-purple-400 font-bold">Bonus</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/95 backdrop-blur-lg border border-gray-700/50 shadow-xl rounded-2xl p-6">
            <h3 className="text-2xl font-bold text-white mb-6">Your Referral Code</h3>
            <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30 mb-4">
              <p className="text-gray-400 text-sm mb-2">Share this code to earn rewards</p>
              <div className="flex items-center justify-between">
                <code className="text-xl font-mono text-white bg-gray-700/50 px-3 py-2 rounded-lg">
                  {userData.referralCode}
                </code>
                <button 
                  onClick={handleCopyCode}
                  className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-gray-700/25 ml-2"
                >
                  {copiedIndex === 0 ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-gray-700/25">
                Share on Social Media
              </button>
              <button className="w-full px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-gray-700/25">
                Generate QR Code
              </button>
            </div>
          </div>
        </div>

        <div className="bg-gray-900/95 backdrop-blur-lg border border-gray-700/50 shadow-xl rounded-2xl p-6">
          <h3 className="text-2xl font-bold text-white mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="px-6 py-4 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-gray-700/25 text-left">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🚀</span>
                <div>
                  <p className="font-semibold">Start New Campaign</p>
                  <p className="text-gray-400 text-sm">Create your fundraising goal</p>
                </div>
              </div>
            </button>

            <button className="px-6 py-4 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-gray-700/25 text-left">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">📊</span>
                <div>
                  <p className="font-semibold">View Analytics</p>
                  <p className="text-gray-400 text-sm">Track your performance</p>
                </div>
              </div>
            </button>

            <button className="px-6 py-4 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-gray-700/25 text-left">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">⚙️</span>
                <div>
                  <p className="font-semibold">Account Settings</p>
                  <p className="text-gray-400 text-sm">Manage your profile</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;