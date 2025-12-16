import { useState } from 'react';
import { Brain, BarChart3, TrendingUp, Target, Activity, Eye, Download } from 'lucide-react';

const recommendations = [
  { id: 1, name: 'Carlos Rodriguez', position: 'Forward', matchScore: 94, strengths: ['Pace', 'Finishing', 'Movement'], image: 'CR' },
  { id: 2, name: 'Thomas Anderson', position: 'Midfielder', matchScore: 89, strengths: ['Vision', 'Passing', 'Stamina'], image: 'TA' },
  { id: 3, name: 'Marco Rossi', position: 'Defender', matchScore: 87, strengths: ['Tackling', 'Positioning', 'Strength'], image: 'MR' },
];

const performanceData = [
  { metric: 'Speed', value: 85, benchmark: 78 },
  { metric: 'Stamina', value: 82, benchmark: 75 },
  { metric: 'Technical', value: 88, benchmark: 80 },
  { metric: 'Tactical', value: 90, benchmark: 82 },
];

export function AIScoutingPage() {
  const [selectedPlayer, setSelectedPlayer] = useState(recommendations[0]);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-1">AI-Assisted Scouting</h1>
        <p className="text-gray-400">Intelligent player analysis and recommendations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/20 rounded-xl p-4">
          <Brain className="w-6 h-6 text-purple-500 mb-2" />
          <div className="text-2xl font-bold mb-1">156</div>
          <div className="text-sm text-gray-400">Players Analyzed</div>
        </div>
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/20 rounded-xl p-4">
          <Target className="w-6 h-6 text-blue-500 mb-2" />
          <div className="text-2xl font-bold mb-1">23</div>
          <div className="text-sm text-gray-400">Match Recommendations</div>
        </div>
        <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 border border-green-500/20 rounded-xl p-4">
          <Activity className="w-6 h-6 text-green-500 mb-2" />
          <div className="text-2xl font-bold mb-1">89%</div>
          <div className="text-sm text-gray-400">AI Accuracy</div>
        </div>
        <div className="bg-gradient-to-br from-red-500/10 to-red-600/10 border border-red-500/20 rounded-xl p-4">
          <TrendingUp className="w-6 h-6 text-red-500 mb-2" />
          <div className="text-2xl font-bold mb-1">12</div>
          <div className="text-sm text-gray-400">Reports Generated</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">AI Recommendations</h2>
              <span className="text-sm text-gray-400">Based on your team needs</span>
            </div>
            <div className="space-y-4">
              {recommendations.map((player) => (
                <div
                  key={player.id}
                  onClick={() => setSelectedPlayer(player)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedPlayer.id === player.id
                      ? 'border-red-500 bg-red-500/5'
                      : 'border-gray-800 hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
                        <span className="text-lg font-bold">{player.image}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{player.name}</h3>
                        <p className="text-gray-400 text-sm">{player.position}</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {player.strengths.map((strength, idx) => (
                            <span key={idx} className="text-xs bg-gray-800 px-2 py-1 rounded-full">
                              {strength}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-500 mb-1">{player.matchScore}%</div>
                      <div className="text-xs text-gray-400">Match Score</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-6">Performance Comparison</h2>
            <div className="space-y-4">
              {performanceData.map((metric, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">{metric.metric}</span>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-400">League Avg: {metric.benchmark}</span>
                      <span className="font-semibold">{metric.value}</span>
                    </div>
                  </div>
                  <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-500 to-pink-600"
                      style={{ width: `${(metric.value / 100) * 100}%` }}
                    />
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-blue-500"
                      style={{ left: `${metric.benchmark}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">AI Insights</h3>
            <div className="space-y-4">
              <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Brain className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold mb-1">Strong Technical Skills</p>
                    <p className="text-xs text-gray-400">
                      This player shows exceptional technical ability above league average
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="flex items-start space-x-2">
                  <TrendingUp className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold mb-1">High Growth Potential</p>
                    <p className="text-xs text-gray-400">
                      Performance trending upward over last 6 months
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Target className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold mb-1">Perfect Fit</p>
                    <p className="text-xs text-gray-400">
                      Matches 94% of your team requirements
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4">Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all flex items-center justify-center space-x-2">
                <Eye className="w-5 h-5" />
                <span>View Full Report</span>
              </button>
              <button className="w-full border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all flex items-center justify-center space-x-2">
                <Download className="w-5 h-5" />
                <span>Export Analysis</span>
              </button>
              <button className="w-full border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all flex items-center justify-center space-x-2">
                <BarChart3 className="w-5 h-5" />
                <span>Compare Players</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
