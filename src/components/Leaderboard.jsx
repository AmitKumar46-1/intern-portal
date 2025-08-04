import React, { useState, useEffect } from 'react';

const Leaderboard = () => {
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser] = useState({ name: 'John Doe', rank: 8 });

  useEffect(() => {
    const fetchLeaderboardData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/leaderboard');
        
        if (!response.ok) {
          throw new Error('Failed to fetch leaderboard data');
        }
        
        const data = await response.json();
        setLeaderboardData(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
        
        const mockData = [
          { rank: 1, name: 'Sarah Johnson', donationsRaised: 45000, referralCode: 'sarah2025' },
          { rank: 2, name: 'Mike Chen', donationsRaised: 38500, referralCode: 'mike2025' },
          { rank: 3, name: 'Emily Davis', donationsRaised: 32200, referralCode: 'emily2025' },
          { rank: 4, name: 'David Wilson', donationsRaised: 28900, referralCode: 'david2025' },
          { rank: 5, name: 'Lisa Anderson', donationsRaised: 25600, referralCode: 'lisa2025' },
          { rank: 6, name: 'Alex Rodriguez', donationsRaised: 22400, referralCode: 'alex2025' },
          { rank: 7, name: 'Jennifer Kim', donationsRaised: 19300, referralCode: 'jen2025' },
          { rank: 8, name: 'John Doe', donationsRaised: 15750, referralCode: 'johndoe2025' },
          { rank: 9, name: 'Rachel Green', donationsRaised: 12800, referralCode: 'rachel2025' },
          { rank: 10, name: 'Tom Brown', donationsRaised: 9500, referralCode: 'tom2025' }
        ];
        
        setLeaderboardData(mockData);
        setLoading(false);
      }
    };

    fetchLeaderboardData();
  }, []);

  const getRankBadge = (rank) => {
    if (rank === 1) return 'GOLD';
    if (rank === 2) return 'SILVER';
    if (rank === 3) return 'BRONZE';
    return '';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center justify-center">
        <div className="text-white text-xl">Loading leaderboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 p-4">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Leaderboard</h1>
          <p className="text-gray-400">Top performing interns this month</p>
        </div>

        <div className="bg-gray-800/60 backdrop-blur-lg border border-gray-600/50 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">Your Current Position</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-white">Rank #{currentUser.rank}</p>
              <p className="text-gray-300">{currentUser.name}</p>
            </div>
            <div className="text-right">
              <p className="text-lg text-gray-300">Keep pushing to reach top 5!</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {leaderboardData.slice(0, 3).map((user, index) => (
            <div 
              key={user.rank} 
              className={`bg-gray-900/60 backdrop-blur-lg border rounded-2xl p-6 text-center
                ${user.rank === 1 ? 'border-yellow-500/50 bg-yellow-500/5' : 
                  user.rank === 2 ? 'border-gray-400/50 bg-gray-400/5' : 
                  'border-orange-500/50 bg-orange-500/5'}`}
            >
              <div className="text-sm font-bold mb-3 text-white">{getRankBadge(user.rank)}</div>
              <h3 className="text-xl font-bold text-white mb-2">{user.name}</h3>
              <p className="text-2xl font-semibold text-white mb-1">
                Rs.{user.donationsRaised.toLocaleString()}
              </p>
              <p className="text-gray-400 text-sm">Rank #{user.rank}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/30 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-gray-700/50">
            <h2 className="text-2xl font-bold text-white">Full Rankings</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-800/50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Donations</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Code</th>
                </tr>
              </thead>
              <tbody>
                {leaderboardData.map((user, index) => (
                  <tr 
                    key={user.rank}
                    className={`border-b border-gray-700/30 hover:bg-gray-800/30 transition-colors
                      ${user.name === currentUser.name ? 'bg-gray-700/50' : ''}`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-lg font-bold text-white mr-2">#{user.rank}</span>
                        {getRankBadge(user.rank) && (
                          <span className="text-xs bg-gray-700 px-2 py-1 rounded text-white">{getRankBadge(user.rank)}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-white">{user.name}</div>
                      {user.name === currentUser.name && (
                        <div className="text-sm text-gray-400">(You)</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-lg font-semibold text-white">
                        Rs.{user.donationsRaised.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-400 font-mono text-sm">
                        {user.referralCode}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Want to climb higher?</h3>
            <p className="text-gray-300 mb-6">
              Share your referral code and help raise more donations to improve your ranking!
            </p>
            <button className="bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-200 hover:scale-105">
              Share Your Code
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;