import { Search, Users, Star, TrendingUp, Target, Eye } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function ScoutDashboard() {
  const { user } = useAuth();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1">Welcome back, {user?.name}</h1>
          <p className="text-gray-400">Discover and evaluate top talent across leagues.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-purple-500" />
            </div>
          </div>
          <div className="text-sm text-gray-400 mb-1">Shortlisted Players</div>
          <div className="text-3xl font-bold">24</div>
          <div className="text-xs text-green-500 mt-1">+5 this week</div>
        </div>

        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-blue-500" />
            </div>
          </div>
          <div className="text-sm text-gray-400 mb-1">Players Viewed</div>
          <div className="text-3xl font-bold">187</div>
          <div className="text-xs text-gray-400 mt-1">This month</div>
        </div>

        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-500" />
            </div>
          </div>
          <div className="text-sm text-gray-400 mb-1">Active Reports</div>
          <div className="text-3xl font-bold">12</div>
          <div className="text-xs text-gray-400 mt-1">In progress</div>
        </div>

        <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="text-sm text-white/80 mb-1">AI Matches</div>
          <div className="text-3xl font-bold">94%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Top Talent This Week</h2>
            <button className="text-red-500 hover:text-red-400 text-sm font-semibold">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {[
              {
                name: 'Marcus Johnson',
                position: 'Striker',
                age: 22,
                team: 'FC Barcelona B',
                rating: 92,
                potential: 96
              },
              {
                name: 'Sofia Martinez',
                position: 'Midfielder',
                age: 20,
                team: 'Real Madrid Youth',
                rating: 88,
                potential: 94
              },
              {
                name: 'David Chen',
                position: 'Defender',
                age: 24,
                team: 'Bayern Munich II',
                rating: 85,
                potential: 90
              }
            ].map((player, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg hover:bg-gray-800/50 transition-all">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold">{player.name[0]}</span>
                  </div>
                  <div>
                    <div className="font-semibold">{player.name}</div>
                    <div className="text-sm text-gray-400">
                      {player.position} • {player.age} yrs
                    </div>
                    <div className="text-xs text-gray-500">{player.team}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400 mb-1">Current: <span className="text-white font-bold">{player.rating}</span></div>
                  <div className="text-sm text-gray-400">Potential: <span className="text-green-500 font-bold">{player.potential}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">Your Recent Activity</h2>
          <div className="space-y-4">
            {[
              {
                action: 'Added to shortlist',
                player: 'Emma Rodriguez',
                time: '2 hours ago',
                icon: Star
              },
              {
                action: 'Completed scouting report',
                player: 'Carlos Mendez',
                time: '5 hours ago',
                icon: Target
              },
              {
                action: 'Viewed player profile',
                player: 'James Wilson',
                time: '1 day ago',
                icon: Eye
              },
              {
                action: 'Added to shortlist',
                player: 'Sarah Thompson',
                time: '2 days ago',
                icon: Star
              }
            ].map((activity, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-gray-800/30 rounded-lg">
                <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <activity.icon className="w-5 h-5 text-red-500" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold mb-1">{activity.action}</div>
                  <div className="text-sm text-gray-400">{activity.player}</div>
                  <div className="text-xs text-gray-500 mt-1">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">AI Recommended Matches</h2>
          <button className="text-red-500 hover:text-red-400 text-sm font-semibold">
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              name: 'Alex Turner',
              position: 'Winger',
              age: 21,
              match: '96%',
              team: 'Ajax Youth',
              stats: { pace: 94, dribbling: 91, shooting: 86 }
            },
            {
              name: 'Luis Garcia',
              position: 'Defender',
              age: 23,
              match: '94%',
              team: 'Sevilla B',
              stats: { defending: 92, physical: 89, passing: 82 }
            },
            {
              name: 'Yuki Tanaka',
              position: 'Midfielder',
              age: 19,
              match: '92%',
              team: 'Tokyo FC Youth',
              stats: { passing: 90, vision: 93, technique: 88 }
            }
          ].map((player, index) => (
            <div key={index} className="bg-gray-800/30 rounded-lg p-4 hover:bg-gray-800/50 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold">{player.name[0]}</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-red-500">{player.match}</div>
                  <div className="text-xs text-gray-400">match</div>
                </div>
              </div>
              <div className="font-semibold mb-1">{player.name}</div>
              <div className="text-sm text-gray-400 mb-2">{player.position} • {player.age} yrs</div>
              <div className="text-xs text-gray-500 mb-3">{player.team}</div>
              <div className="flex flex-wrap gap-2 mb-3">
                {Object.entries(player.stats).map(([key, value]) => (
                  <span key={key} className="text-xs bg-red-500/10 text-red-500 px-2 py-1 rounded">
                    {key}: {value}
                  </span>
                ))}
              </div>
              <button className="w-full bg-gradient-to-r from-red-500 to-pink-600 py-2 rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all">
                View Full Profile
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
