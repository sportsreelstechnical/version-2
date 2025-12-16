import { User, Eye, Trophy, TrendingUp, Target, Video, Calendar } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function PlayerDashboard() {
  const { user } = useAuth();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1">Welcome back, {user?.name}</h1>
          <p className="text-gray-400">Track your performance and career opportunities.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-blue-500" />
            </div>
          </div>
          <div className="text-sm text-gray-400 mb-1">Scout Views</div>
          <div className="text-3xl font-bold">142</div>
          <div className="text-xs text-green-500 mt-1">+23 this week</div>
        </div>

        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
              <Trophy className="w-6 h-6 text-green-500" />
            </div>
          </div>
          <div className="text-sm text-gray-400 mb-1">Matches Played</div>
          <div className="text-3xl font-bold">18</div>
          <div className="text-xs text-gray-400 mt-1">This season</div>
        </div>

        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-yellow-500" />
            </div>
          </div>
          <div className="text-sm text-gray-400 mb-1">Performance Score</div>
          <div className="text-3xl font-bold">8.4</div>
          <div className="text-xs text-green-500 mt-1">+0.3 from last month</div>
        </div>

        <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="text-sm text-white/80 mb-1">Team Selection</div>
          <div className="text-2xl font-bold">STARTER</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">Your Performance Stats</h2>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Goals</span>
                <span className="text-sm font-bold">12</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-500 to-pink-600" style={{ width: '80%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Assists</span>
                <span className="text-sm font-bold">8</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-green-500" style={{ width: '65%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Pass Accuracy</span>
                <span className="text-sm font-bold">87%</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: '87%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Tackles Won</span>
                <span className="text-sm font-bold">72%</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-500" style={{ width: '72%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">Recent Match Highlights</h2>
          <div className="space-y-4">
            {[
              {
                match: 'vs Arsenal',
                date: 'Dec 8, 2024',
                rating: 8.5,
                goals: 1,
                assists: 2
              },
              {
                match: 'vs Chelsea',
                date: 'Dec 5, 2024',
                rating: 7.8,
                goals: 0,
                assists: 1
              },
              {
                match: 'vs Liverpool',
                date: 'Dec 1, 2024',
                rating: 9.0,
                goals: 2,
                assists: 1
              }
            ].map((match, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center">
                    <Video className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <div className="font-semibold">{match.match}</div>
                    <div className="text-sm text-gray-400">{match.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-red-500">{match.rating}</div>
                  <div className="text-xs text-gray-400">
                    {match.goals}G • {match.assists}A
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Upcoming Matches</h2>
          <button className="text-red-500 hover:text-red-400 text-sm font-semibold">
            View Schedule
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { opponent: 'Manchester United', date: 'Dec 15, 2024', time: '15:00', location: 'Home' },
            { opponent: 'Tottenham', date: 'Dec 18, 2024', time: '19:45', location: 'Away' },
            { opponent: 'Newcastle', date: 'Dec 22, 2024', time: '17:30', location: 'Home' },
          ].map((match, index) => (
            <div key={index} className="bg-gray-800/30 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Calendar className="w-5 h-5 text-red-500" />
                <div>
                  <div className="font-semibold">{match.opponent}</div>
                  <div className="text-xs text-gray-400">{match.date} • {match.time}</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-1 rounded ${
                  match.location === 'Home'
                    ? 'bg-green-500/10 text-green-500'
                    : 'bg-blue-500/10 text-blue-500'
                }`}>
                  {match.location}
                </span>
                <button className="text-xs text-red-500 hover:text-red-400 font-semibold">
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
