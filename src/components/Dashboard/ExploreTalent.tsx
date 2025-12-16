import { useState } from 'react';
import { Search, Filter, Star, MapPin, TrendingUp, Eye, Mail } from 'lucide-react';

const samplePlayers = [
  { id: 1, name: 'Alex Martinez', position: 'Forward', age: 22, rating: 85, nationality: 'Spain', availability: 'Available', image: 'AM', price: '2.5M' },
  { id: 2, name: 'James Wilson', position: 'Midfielder', age: 24, rating: 82, nationality: 'England', availability: 'Available', image: 'JW', price: '1.8M' },
  { id: 3, name: 'Lucas Silva', position: 'Defender', age: 26, rating: 88, nationality: 'Brazil', availability: 'On Loan', image: 'LS', price: '3.2M' },
  { id: 4, name: 'Mohamed Hassan', position: 'Goalkeeper', age: 23, rating: 80, nationality: 'Egypt', availability: 'Available', image: 'MH', price: '1.5M' },
  { id: 5, name: 'Pierre Dubois', position: 'Forward', age: 21, rating: 83, nationality: 'France', availability: 'Available', image: 'PD', price: '2.0M' },
  { id: 6, name: 'Hans Mueller', position: 'Midfielder', age: 25, rating: 86, nationality: 'Germany', availability: 'Available', image: 'HM', price: '2.8M' },
];

export function ExploreTalent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState<typeof samplePlayers[0] | null>(null);

  const filteredPlayers = samplePlayers.filter(player =>
    player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    player.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-1">Explore Talent</h1>
        <p className="text-gray-400">Discover and recruit talented players for your team</p>
      </div>

      <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name or position..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
            />
          </div>
          <div className="flex space-x-3">
            <button className="border border-gray-700 px-4 py-3 rounded-lg hover:border-red-500 transition-all flex items-center space-x-2">
              <Filter className="w-5 h-5" />
              <span>Filters</span>
            </button>
            <button className="bg-gradient-to-r from-red-500 to-pink-600 px-4 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all">
              Advanced Search
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPlayers.map((player) => (
              <div
                key={player.id}
                onClick={() => setSelectedPlayer(player)}
                className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6 hover:border-red-500 transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold">{player.image}</span>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 mb-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="font-bold">{player.rating}</span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      player.availability === 'Available'
                        ? 'bg-green-500/10 text-green-500'
                        : 'bg-blue-500/10 text-blue-500'
                    }`}>
                      {player.availability}
                    </span>
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-1">{player.name}</h3>
                <p className="text-gray-400 text-sm mb-3">{player.position}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-1 text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{player.nationality}</span>
                  </div>
                  <span className="text-gray-400">{player.age} years</span>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-800 flex items-center justify-between">
                  <span className="text-lg font-bold text-green-500">{player.price}</span>
                  <button className="text-sm text-red-500 hover:underline">View Profile</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6 sticky top-6">
            {selectedPlayer ? (
              <>
                <div className="text-center mb-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold">{selectedPlayer.image}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-1">{selectedPlayer.name}</h3>
                  <p className="text-gray-400">{selectedPlayer.position}</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between py-2 border-b border-gray-800">
                    <span className="text-gray-400">Overall Rating</span>
                    <span className="font-semibold">{selectedPlayer.rating}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-800">
                    <span className="text-gray-400">Age</span>
                    <span className="font-semibold">{selectedPlayer.age} years</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-800">
                    <span className="text-gray-400">Nationality</span>
                    <span className="font-semibold">{selectedPlayer.nationality}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-800">
                    <span className="text-gray-400">Market Value</span>
                    <span className="font-semibold text-green-500">{selectedPlayer.price}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all flex items-center justify-center space-x-2">
                    <Mail className="w-5 h-5" />
                    <span>Contact Player</span>
                  </button>
                  <button className="w-full border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all flex items-center justify-center space-x-2">
                    <Eye className="w-5 h-5" />
                    <span>View Full Profile</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-12 text-gray-400">
                <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Select a player to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
