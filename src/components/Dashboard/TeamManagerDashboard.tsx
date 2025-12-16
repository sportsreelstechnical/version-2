import { Users, Video, TrendingUp, Crown, MoreVertical, Shield, BarChart3, Target, Building2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

interface Player {
  id: string;
  first_name: string;
  last_name: string;
  position: string;
  status: string;
  photo_url: string | null;
  created_at: string;
}

interface Club {
  id: string;
  name: string;
  sport_type: string;
  league: string;
  division: string;
}

export function TeamManagerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalPlayers: 0,
    matchesUploaded: 0,
    aiRecommendations: 0,
  });
  const [recentPlayers, setRecentPlayers] = useState<Player[]>([]);
  const [clubInfo, setClubInfo] = useState<Club | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  async function loadDashboardData() {
    try {
      const { data: club, error: clubError } = await supabase
        .from('clubs')
        .select('id, name, sport_type, league, division')
        .eq('admin_id', user?.id)
        .maybeSingle();

      if (clubError) throw clubError;
      setClubInfo(club);

      const { data: players, error: playersError } = await supabase
        .from('players')
        .select('id, first_name, last_name, position, status, photo_url, created_at')
        .order('created_at', { ascending: false })
        .limit(4);

      if (playersError) throw playersError;

      const { count: playersCount } = await supabase
        .from('players')
        .select('*', { count: 'exact', head: true });

      const { count: videosCount } = await supabase
        .from('videos')
        .select('*', { count: 'exact', head: true });

      setStats({
        totalPlayers: playersCount || 0,
        matchesUploaded: videosCount || 0,
        aiRecommendations: 7,
      });

      setRecentPlayers(players || []);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'injured':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'suspended':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      default:
        return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1">Welcome back, {user?.name}</h1>
          <p className="text-gray-400">Manage your club and track team performance.</p>
          {clubInfo && (
            <div className="flex items-center space-x-2 mt-2">
              <Building2 className="w-4 h-4 text-red-500" />
              <span className="text-sm text-gray-300">{clubInfo.name}</span>
              <span className="text-sm text-gray-500">•</span>
              <span className="text-sm text-gray-400 capitalize">{clubInfo.sport_type}</span>
            </div>
          )}
        </div>
        <button className="text-red-500 hover:text-red-400 text-sm font-semibold">
          View All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-gray-400" />
            </div>
          </div>
          <div className="text-sm text-gray-400 mb-1">Total Players</div>
          <div className="text-3xl font-bold">{stats.totalPlayers}</div>
        </div>

        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
              <Video className="w-6 h-6 text-yellow-500" />
            </div>
          </div>
          <div className="text-sm text-gray-400 mb-1">Matches Uploaded</div>
          <div className="text-3xl font-bold">{stats.matchesUploaded}</div>
        </div>

        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
          </div>
          <div className="text-sm text-gray-400 mb-1">AI Recommendations</div>
          <div className="text-3xl font-bold">{stats.aiRecommendations}</div>
        </div>

        <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
              <Crown className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="text-sm text-white/80 mb-1">Subscription</div>
          <div className="text-3xl font-bold">PREMIUM</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Recent Players</h2>
            <button className="text-red-500 hover:text-red-400 text-sm font-semibold">
              View All
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12 text-gray-400">Loading...</div>
          ) : recentPlayers.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              No players yet. Add your first player to get started!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Player</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Position</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">FIFA ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPlayers.map((player) => (
                    <tr key={player.id} className="border-b border-gray-800/50 hover:bg-gray-800/20">
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold">
                              {player.first_name[0]}{player.last_name[0]}
                            </span>
                          </div>
                          <div>
                            <div className="font-semibold">
                              {player.first_name} {player.last_name}
                            </div>
                            <div className="text-xs text-gray-400">
                              Added: {new Date(player.created_at).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-300">{player.position}</td>
                      <td className="py-4 px-4">
                        <span className="bg-red-500/10 text-red-500 px-2 py-1 rounded text-xs font-mono">
                          SR-{player.id.slice(0, 5)}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(player.status)}`}>
                          {player.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <button className="text-gray-400 hover:text-white">
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Team Performance</h2>
              <select className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm">
                <option>Last 30 days</option>
                <option>Last 90 days</option>
                <option>Last year</option>
              </select>
            </div>

            <div className="mb-6">
              <div className="flex items-end justify-between mb-2">
                <span className="text-4xl font-bold">68%</span>
                <div className="flex space-x-4 text-sm">
                  <div>
                    <span className="text-green-500 font-bold">12</span>
                    <span className="text-gray-400"> Wins</span>
                  </div>
                  <div>
                    <span className="text-yellow-500 font-bold">4</span>
                    <span className="text-gray-400"> Draws</span>
                  </div>
                  <div>
                    <span className="text-red-500 font-bold">2</span>
                    <span className="text-gray-400"> Losses</span>
                  </div>
                </div>
              </div>
              <div className="text-sm text-gray-400 mb-4">Win Rate</div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Goals Scored</span>
                  <span className="text-sm font-bold">38</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-red-500 to-pink-600" style={{ width: '76%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Goals Conceded</span>
                  <span className="text-sm font-bold">14</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gray-600" style={{ width: '28%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Possession</span>
                  <span className="text-sm font-bold">62%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: '62%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Shot Accuracy</span>
                  <span className="text-sm font-bold">48%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-500" style={{ width: '48%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">AI Insights for Your Club</h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-4 p-4 bg-gray-800/30 rounded-lg">
              <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Defensive Vulnerability</h3>
                <p className="text-sm text-gray-400">
                  Your team shows a pattern of conceding goals in the last 15 minutes. Consider defensive substitutions.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 bg-gray-800/30 rounded-lg">
              <div className="w-10 h-10 bg-pink-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <BarChart3 className="w-5 h-5 text-pink-500" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Squad Performance Trends</h3>
                <p className="text-sm text-gray-400">
                  Your squad's passing accuracy has improved by 12% over the last month. Maintain current training focus.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 bg-gray-800/30 rounded-lg">
              <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Target className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Recruitment Opportunity</h3>
                <p className="text-sm text-gray-400">
                  Based on your tactical setup, a defensive midfielder with high interception stats would strengthen your squad.
                </p>
              </div>
            </div>
          </div>

          <button className="w-full mt-4 text-red-500 hover:text-red-400 font-semibold py-2">
            View All Insights
          </button>
        </div>

        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Recommended Talent</h2>
            <button className="text-red-500 hover:text-red-400 text-sm font-semibold">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {[
              {
                name: 'Emma Rodriguez',
                position: 'Forward',
                age: '23 yrs',
                team: 'Bayern Munich Youth',
                country: 'Germany',
                match: '94%',
                stats: { pace: 92, shot: 88, pass: 85 }
              },
              {
                name: 'Carlos Mendez',
                position: 'Defender',
                age: '27 yrs',
                team: 'Atletico Madrid B',
                country: 'Spain',
                match: '85%',
                stats: { pace: 78, def: 92, pass: 81 }
              },
              {
                name: 'James Wilson',
                position: 'Midfielder',
                age: '25 yrs',
                team: 'FC Barcelona B',
                country: 'Spain',
                match: '89%',
                stats: { pace: 84, pass: 91, shot: 79 }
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
                      {player.position} • {player.age}
                    </div>
                    <div className="text-xs text-gray-500">
                      {Object.entries(player.stats).map(([key, value]) =>
                        `${key}: ${value}`
                      ).join(' • ')}
                    </div>
                    <div className="text-xs text-gray-500">
                      {player.team} • {player.country}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-red-500 mb-2">{player.match}</div>
                  <div className="text-xs text-gray-400 mb-2">match</div>
                  <button className="bg-gradient-to-r from-red-500 to-pink-600 px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
