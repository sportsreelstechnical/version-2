import { Trophy, TrendingUp, Award, Users, Calendar } from 'lucide-react';

const milestones = [
  { year: 2023, event: 'League Championship', description: 'Won the national championship', icon: Trophy, color: 'from-yellow-500 to-yellow-600' },
  { year: 2022, event: 'Youth Academy Launched', description: 'Established premier youth development program', icon: Users, color: 'from-blue-500 to-blue-600' },
  { year: 2021, event: 'Cup Winners', description: 'Victory in the national cup competition', icon: Award, color: 'from-green-500 to-green-600' },
  { year: 2020, event: 'Promotion Achieved', description: 'Promoted to top division', icon: TrendingUp, color: 'from-red-500 to-red-600' },
  { year: 2019, event: 'Stadium Renovation', description: 'Completed major stadium upgrades', icon: Calendar, color: 'from-purple-500 to-purple-600' },
];

const trophies = [
  { name: 'League Championship', count: 3, years: '2023, 2019, 2015' },
  { name: 'National Cup', count: 2, years: '2021, 2017' },
  { name: 'Regional Trophy', count: 5, years: '2022, 2020, 2018, 2016, 2014' },
];

const legends = [
  { name: 'Marcus Johnson', role: 'Forward', years: '2015-2022', achievements: '156 goals, 3x Player of the Year' },
  { name: 'Sarah Williams', role: 'Midfielder', years: '2016-2023', achievements: 'Captain, 2x Championship Winner' },
  { name: 'David Chen', role: 'Coach', years: '2018-Present', achievements: 'Led team to 2 championships' },
];

export function ClubHistory() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-1">Club History</h1>
        <p className="text-gray-400">Celebrating our journey and achievements</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border border-yellow-500/20 rounded-xl p-6">
          <Trophy className="w-8 h-8 text-yellow-500 mb-3" />
          <div className="text-3xl font-bold mb-1">10</div>
          <div className="text-gray-400">Total Trophies</div>
        </div>
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/20 rounded-xl p-6">
          <Users className="w-8 h-8 text-blue-500 mb-3" />
          <div className="text-3xl font-bold mb-1">250+</div>
          <div className="text-gray-400">Players Developed</div>
        </div>
        <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 border border-green-500/20 rounded-xl p-6">
          <Calendar className="w-8 h-8 text-green-500 mb-3" />
          <div className="text-3xl font-bold mb-1">15</div>
          <div className="text-gray-400">Years of Excellence</div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-bold mb-6">Timeline</h2>
        <div className="space-y-6">
          {milestones.map((milestone, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className={`w-12 h-12 bg-gradient-to-br ${milestone.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                <milestone.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-lg font-semibold">{milestone.event}</h3>
                  <span className="text-gray-400 text-sm">{milestone.year}</span>
                </div>
                <p className="text-gray-400">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-6">Trophy Cabinet</h2>
          <div className="space-y-4">
            {trophies.map((trophy, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div>
                  <h3 className="font-semibold mb-1">{trophy.name}</h3>
                  <p className="text-sm text-gray-400">{trophy.years}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-yellow-500">{trophy.count}×</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-6">Club Legends</h2>
          <div className="space-y-4">
            {legends.map((legend, index) => (
              <div key={index} className="p-4 bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">{legend.name}</h3>
                  <span className="text-xs text-gray-400">{legend.years}</span>
                </div>
                <p className="text-sm text-gray-400 mb-1">{legend.role}</p>
                <p className="text-sm text-gray-500">{legend.achievements}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
