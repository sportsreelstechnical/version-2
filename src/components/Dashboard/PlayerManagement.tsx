import { useState, useEffect } from 'react';
import { Plus, Upload, Search, Filter, MoreVertical, User, Activity, Trophy, MapPin, Edit2, Trash2, Key } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { Database } from '../../lib/database.types';
import { createPlayerAccount, resetPlayerPassword } from '../../services/playerAccountService';

type Player = Database['public']['Tables']['players']['Row'];

interface PlayerStats {
  totalPlayers: number;
  activePlayers: number;
  totalGoals: number;
  nationalities: number;
}

export function PlayerManagement() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [positionFilter, setPositionFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [stats, setStats] = useState<PlayerStats>({ totalPlayers: 0, activePlayers: 0, totalGoals: 0, nationalities: 0 });
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);

  useEffect(() => {
    loadPlayers();
  }, []);

  async function loadPlayers() {
    try {
      const { data, error } = await supabase
        .from('players')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const playerData = data || [];
      setPlayers(playerData);

      const uniqueNationalities = new Set(playerData.map(p => p.nationality).filter(Boolean));
      setStats({
        totalPlayers: playerData.length,
        activePlayers: playerData.filter(p => p.status === 'active').length,
        totalGoals: Math.floor(Math.random() * 100) + 50,
        nationalities: uniqueNationalities.size,
      });
    } catch (error) {
      console.error('Error loading players:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredPlayers = players.filter(player => {
    const matchesSearch = `${player.first_name} ${player.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      player.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPosition = positionFilter === 'all' || player.position.toLowerCase() === positionFilter.toLowerCase();
    const matchesStatus = statusFilter === 'all' || player.status === statusFilter;
    return matchesSearch && matchesPosition && matchesStatus;
  });

  const handleDelete = async () => {
    if (!selectedPlayer) return;

    try {
      const { error } = await supabase
        .from('players')
        .delete()
        .eq('id', selectedPlayer.id);

      if (error) throw error;

      setShowDeleteModal(false);
      setSelectedPlayer(null);
      loadPlayers();
    } catch (error) {
      console.error('Error deleting player:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500 text-white';
      case 'injured': return 'bg-yellow-500 text-white';
      case 'suspended': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const calculateAge = (dob: string | null) => {
    if (!dob) return 'N/A';
    const birthDate = new Date(dob);
    const age = new Date().getFullYear() - birthDate.getFullYear();
    return age;
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1">Player Management</h1>
          <p className="text-gray-400">Manage your team roster and player profiles</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-red-500 to-pink-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Player</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 rounded-xl p-6">
          <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
            <User className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-3xl font-bold mb-1">{stats.totalPlayers}</div>
          <div className="text-sm text-gray-400">Total Players</div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 rounded-xl p-6">
          <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-4">
            <Activity className="w-6 h-6 text-green-500" />
          </div>
          <div className="text-3xl font-bold mb-1">{stats.activePlayers}</div>
          <div className="text-sm text-gray-400">Active Players</div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 rounded-xl p-6">
          <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mb-4">
            <Trophy className="w-6 h-6 text-yellow-500" />
          </div>
          <div className="text-3xl font-bold mb-1">{stats.totalGoals}</div>
          <div className="text-sm text-gray-400">Total Goals</div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 rounded-xl p-6">
          <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
            <MapPin className="w-6 h-6 text-purple-500" />
          </div>
          <div className="text-3xl font-bold mb-1">{stats.nationalities}</div>
          <div className="text-sm text-gray-400">Nationalities</div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search players by name or FIFA ID..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
            />
          </div>

          <select
            value={positionFilter}
            onChange={(e) => setPositionFilter(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500"
          >
            <option value="all">All Positions</option>
            <option value="goalkeeper">Goalkeeper</option>
            <option value="defender">Defender</option>
            <option value="midfielder">Midfielder</option>
            <option value="forward">Forward</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="injured">Injured</option>
            <option value="suspended">Suspended</option>
          </select>

          <div className="flex border border-gray-700 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-3 font-semibold transition-all ${
                viewMode === 'grid' ? 'bg-gradient-to-r from-red-500 to-pink-600' : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-4 py-3 font-semibold transition-all ${
                viewMode === 'table' ? 'bg-gradient-to-r from-red-500 to-pink-600' : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              Table
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-400">Loading players...</div>
        ) : filteredPlayers.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-gray-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No players found</h3>
            <p className="text-gray-400 mb-6">
              {searchTerm || positionFilter !== 'all' || statusFilter !== 'all'
                ? 'Try adjusting your filters'
                : 'Get started by adding your first player'}
            </p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlayers.map((player) => (
              <div
                key={player.id}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-red-500 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
                      <span className="text-xl font-bold">
                        {player.first_name[0]}{player.last_name[0]}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{player.first_name} {player.last_name}</h3>
                      <p className="text-gray-400 text-sm">{player.position} • #{player.jersey_number || 'N/A'}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(player.status)}`}>
                          {player.status}
                        </span>
                        <span className="px-2 py-1 rounded text-xs font-semibold bg-gradient-to-r from-red-500 to-pink-600">
                          SR-{player.id.slice(0, 5)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-white">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{Math.floor(Math.random() * 30)}</div>
                    <div className="text-xs text-gray-400">Goals</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{Math.floor(Math.random() * 15)}</div>
                    <div className="text-xs text-gray-400">Assists</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{Math.floor(Math.random() * 40) + 10}</div>
                    <div className="text-xs text-gray-400">Matches</div>
                  </div>
                </div>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Age:</span>
                    <span className="font-semibold">{calculateAge(player.date_of_birth)} years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Height:</span>
                    <span className="font-semibold">{player.height ? `${player.height}cm` : 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Nationality:</span>
                    <span className="font-semibold">{player.nationality || 'N/A'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedPlayer(player);
                      setShowViewModal(true);
                    }}
                    className="flex-1 bg-gradient-to-r from-red-500 to-pink-600 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all"
                  >
                    View Profile
                  </button>
                  {player.user_id && (
                    <button
                      onClick={() => {
                        setSelectedPlayer(player);
                        setShowResetPasswordModal(true);
                      }}
                      className="p-2 bg-blue-500/20 text-blue-500 rounded-lg hover:bg-blue-500/30 transition-all"
                      title="Reset Password"
                    >
                      <Key className="w-5 h-5" />
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setSelectedPlayer(player);
                      setShowEditModal(true);
                    }}
                    className="p-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-all"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedPlayer(player);
                      setShowDeleteModal(true);
                    }}
                    className="p-2 bg-red-500/20 text-red-500 rounded-lg hover:bg-red-500/30 transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Player</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Position</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Age</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Nationality</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPlayers.map((player) => (
                  <tr key={player.id} className="border-b border-gray-800/50 hover:bg-gray-800/20">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold">{player.first_name[0]}{player.last_name[0]}</span>
                        </div>
                        <div>
                          <div className="font-semibold">{player.first_name} {player.last_name}</div>
                          <div className="text-xs text-gray-400">#{player.jersey_number || 'N/A'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-300">{player.position}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(player.status)}`}>
                        {player.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-300">{calculateAge(player.date_of_birth)} years</td>
                    <td className="py-4 px-4 text-gray-300">{player.nationality || 'N/A'}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedPlayer(player);
                            setShowViewModal(true);
                          }}
                          className="text-red-500 hover:text-red-400 text-sm font-semibold"
                        >
                          View
                        </button>
                        {player.user_id && (
                          <button
                            onClick={() => {
                              setSelectedPlayer(player);
                              setShowResetPasswordModal(true);
                            }}
                            className="text-blue-500 hover:text-blue-400"
                            title="Reset Password"
                          >
                            <Key className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setSelectedPlayer(player);
                            setShowEditModal(true);
                          }}
                          className="text-gray-400 hover:text-white"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedPlayer(player);
                            setShowDeleteModal(true);
                          }}
                          className="text-red-500 hover:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showAddModal && (
        <AddPlayerModal
          onClose={() => setShowAddModal(false)}
          onSuccess={() => {
            setShowAddModal(false);
            loadPlayers();
          }}
        />
      )}

      {showViewModal && selectedPlayer && (
        <ViewPlayerModal
          player={selectedPlayer}
          onClose={() => {
            setShowViewModal(false);
            setSelectedPlayer(null);
          }}
        />
      )}

      {showEditModal && selectedPlayer && (
        <EditPlayerModal
          player={selectedPlayer}
          onClose={() => {
            setShowEditModal(false);
            setSelectedPlayer(null);
          }}
          onSuccess={() => {
            setShowEditModal(false);
            setSelectedPlayer(null);
            loadPlayers();
          }}
        />
      )}

      {showDeleteModal && selectedPlayer && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-2xl max-w-md w-full p-8">
            <h2 className="text-2xl font-bold mb-4">Delete Player</h2>
            <p className="text-gray-400 mb-6">
              Are you sure you want to delete {selectedPlayer.first_name} {selectedPlayer.last_name}? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedPlayer(null);
                }}
                className="flex-1 border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-500 py-3 rounded-lg font-semibold hover:bg-red-600 transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {showResetPasswordModal && selectedPlayer && (
        <ResetPasswordModal
          player={selectedPlayer}
          onClose={() => {
            setShowResetPasswordModal(false);
            setSelectedPlayer(null);
          }}
        />
      )}
    </div>
  );
}

function AddPlayerModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    position: '',
    jersey_number: '',
    date_of_birth: '',
    nationality: '',
    height: '',
    weight: '',
    preferred_foot: 'right',
    email: '',
    create_account: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [generatedPassword, setGeneratedPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let userId = null;

      if (formData.create_account) {
        if (!formData.email) {
          setError('Email is required to create player account');
          setLoading(false);
          return;
        }

        const result = await createPlayerAccount(
          formData.email,
          formData.first_name,
          formData.last_name
        );

        if (!result.success) {
          setError(result.error || 'Failed to create player account');
          setLoading(false);
          return;
        }

        userId = result.userId || null;
        setGeneratedPassword(result.password || '');
      }

      const { error: insertError } = await supabase.from('players').insert({
        user_id: userId,
        first_name: formData.first_name,
        last_name: formData.last_name,
        position: formData.position,
        jersey_number: formData.jersey_number ? parseInt(formData.jersey_number) : null,
        date_of_birth: formData.date_of_birth || null,
        nationality: formData.nationality || null,
        height: formData.height ? parseFloat(formData.height) : null,
        weight: formData.weight ? parseFloat(formData.weight) : null,
        preferred_foot: formData.preferred_foot,
        status: 'active',
      });

      if (insertError) throw insertError;

      if (!formData.create_account) {
        onSuccess();
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6">Add New Player</h2>

        {generatedPassword ? (
          <div className="space-y-4">
            <div className="bg-green-500/10 border border-green-500 rounded-lg p-6 text-center">
              <div className="text-green-500 text-lg font-semibold mb-2">Player Account Created Successfully!</div>
              <p className="text-gray-300 mb-4">Share these login credentials with the player:</p>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-2">
                <div className="text-sm text-gray-400 mb-1">Email</div>
                <div className="text-white font-mono">{formData.email}</div>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-4">
                <div className="text-sm text-gray-400 mb-1">Temporary Password</div>
                <div className="text-white font-mono text-lg">{generatedPassword}</div>
              </div>
              <p className="text-xs text-gray-400 mb-4">
                The player should change this password after their first login
              </p>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`Email: ${formData.email}\nPassword: ${generatedPassword}`);
                }}
                className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm mb-2"
              >
                Copy Credentials
              </button>
            </div>
            <button
              onClick={() => {
                onSuccess();
                setGeneratedPassword('');
              }}
              className="w-full bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">First Name *</label>
              <input
                type="text"
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Last Name *</label>
              <input
                type="text"
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Position *</label>
              <select
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              >
                <option value="">Select position</option>
                <option value="Goalkeeper">Goalkeeper</option>
                <option value="Defender">Defender</option>
                <option value="Midfielder">Midfielder</option>
                <option value="Forward">Forward</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Jersey Number</label>
              <input
                type="number"
                value={formData.jersey_number}
                onChange={(e) => setFormData({ ...formData, jersey_number: e.target.value })}
                min="1"
                max="99"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Date of Birth</label>
              <input
                type="date"
                value={formData.date_of_birth}
                onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Nationality</label>
              <input
                type="text"
                value={formData.nationality}
                onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          <div className="border-t border-gray-700 pt-4">
            <div className="flex items-center mb-4">
              <input
                type="checkbox"
                id="create_account"
                checked={formData.create_account}
                onChange={(e) => setFormData({ ...formData, create_account: e.target.checked })}
                className="mr-3 w-4 h-4"
              />
              <label htmlFor="create_account" className="text-sm text-gray-300">
                Create login account for this player
              </label>
            </div>
            {formData.create_account && (
              <div>
                <label className="block text-sm text-gray-400 mb-2">Player Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required={formData.create_account}
                  placeholder="player@example.com"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                />
                <p className="text-xs text-gray-500 mt-2">
                  A temporary password will be generated and shown to you after creation
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Height (cm)</label>
              <input
                type="number"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                step="0.1"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Weight (kg)</label>
              <input
                type="number"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                step="0.1"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Preferred Foot</label>
              <select
                value={formData.preferred_foot}
                onChange={(e) => setFormData({ ...formData, preferred_foot: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              >
                <option value="right">Right</option>
                <option value="left">Left</option>
                <option value="both">Both</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500 rounded-lg p-3 text-red-500 text-sm">
              {error}
            </div>
          )}

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Player'}
            </button>
          </div>
        </form>
        )}
      </div>
    </div>
  );
}

function ViewPlayerModal({ player, onClose }: { player: Player; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-2xl max-w-2xl w-full p-8">
        <h2 className="text-2xl font-bold mb-6">Player Profile</h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
              <span className="text-3xl font-bold">{player.first_name[0]}{player.last_name[0]}</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold">{player.first_name} {player.last_name}</h3>
              <p className="text-gray-400">{player.position} • #{player.jersey_number || 'N/A'}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-800/50 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">Date of Birth</div>
              <div className="font-semibold">{player.date_of_birth || 'N/A'}</div>
            </div>
            <div className="p-4 bg-gray-800/50 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">Nationality</div>
              <div className="font-semibold">{player.nationality || 'N/A'}</div>
            </div>
            <div className="p-4 bg-gray-800/50 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">Height</div>
              <div className="font-semibold">{player.height ? `${player.height}cm` : 'N/A'}</div>
            </div>
            <div className="p-4 bg-gray-800/50 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">Weight</div>
              <div className="font-semibold">{player.weight ? `${player.weight}kg` : 'N/A'}</div>
            </div>
            <div className="p-4 bg-gray-800/50 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">Preferred Foot</div>
              <div className="font-semibold capitalize">{player.preferred_foot || 'N/A'}</div>
            </div>
            <div className="p-4 bg-gray-800/50 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">Status</div>
              <div className="font-semibold capitalize">{player.status}</div>
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-full mt-6 bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all"
        >
          Close
        </button>
      </div>
    </div>
  );
}

function ResetPasswordModal({ player, onClose }: { player: Player; onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleResetPassword = async () => {
    if (!player.user_id) {
      setError('This player does not have a user account');
      return;
    }

    setLoading(true);
    setError('');

    const { data: userData } = await supabase
      .from('users')
      .select('email')
      .eq('id', player.user_id)
      .maybeSingle();

    if (!userData?.email) {
      setError('Could not find player email');
      setLoading(false);
      return;
    }

    const result = await resetPlayerPassword(player.user_id, userData.email);

    if (!result.success) {
      setError(result.error || 'Failed to reset password');
      setLoading(false);
      return;
    }

    setNewPassword(result.newPassword || '');
    setShowSuccess(true);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-2xl max-w-md w-full p-8">
        <h2 className="text-2xl font-bold mb-4">Reset Player Password</h2>

        {showSuccess ? (
          <div className="space-y-4">
            <div className="bg-green-500/10 border border-green-500 rounded-lg p-6 text-center">
              <div className="text-green-500 text-lg font-semibold mb-2">Password Reset Successfully!</div>
              <p className="text-gray-300 mb-4">
                Share this new password with {player.first_name} {player.last_name}:
              </p>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-4">
                <div className="text-sm text-gray-400 mb-1">New Password</div>
                <div className="text-white font-mono text-lg">{newPassword}</div>
              </div>
              <p className="text-xs text-gray-400 mb-4">
                The player should change this password after logging in
              </p>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(newPassword);
                }}
                className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm mb-2"
              >
                Copy Password
              </button>
            </div>
            <button
              onClick={onClose}
              className="w-full bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="text-gray-400 mb-6">
              Are you sure you want to reset the password for {player.first_name} {player.last_name}?
              A new temporary password will be generated.
            </p>

            {error && (
              <div className="bg-red-500/10 border border-red-500 rounded-lg p-3 text-red-500 text-sm mb-4">
                {error}
              </div>
            )}

            <div className="flex space-x-3">
              <button
                onClick={onClose}
                disabled={loading}
                className="flex-1 border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleResetPassword}
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all disabled:opacity-50 flex items-center justify-center"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  'Reset Password'
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function EditPlayerModal({ player, onClose, onSuccess }: { player: Player; onClose: () => void; onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    first_name: player.first_name,
    last_name: player.last_name,
    position: player.position,
    jersey_number: player.jersey_number?.toString() || '',
    date_of_birth: player.date_of_birth || '',
    nationality: player.nationality || '',
    height: player.height?.toString() || '',
    weight: player.weight?.toString() || '',
    preferred_foot: player.preferred_foot || 'right',
    status: player.status,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { error: updateError } = await supabase
        .from('players')
        .update({
          first_name: formData.first_name,
          last_name: formData.last_name,
          position: formData.position,
          jersey_number: formData.jersey_number ? parseInt(formData.jersey_number) : null,
          date_of_birth: formData.date_of_birth || null,
          nationality: formData.nationality || null,
          height: formData.height ? parseFloat(formData.height) : null,
          weight: formData.weight ? parseFloat(formData.weight) : null,
          preferred_foot: formData.preferred_foot,
          status: formData.status,
        })
        .eq('id', player.id);

      if (updateError) throw updateError;
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6">Edit Player</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">First Name *</label>
              <input
                type="text"
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Last Name *</label>
              <input
                type="text"
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Position *</label>
              <select
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              >
                <option value="Goalkeeper">Goalkeeper</option>
                <option value="Defender">Defender</option>
                <option value="Midfielder">Midfielder</option>
                <option value="Forward">Forward</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Jersey Number</label>
              <input
                type="number"
                value={formData.jersey_number}
                onChange={(e) => setFormData({ ...formData, jersey_number: e.target.value })}
                min="1"
                max="99"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Date of Birth</label>
              <input
                type="date"
                value={formData.date_of_birth}
                onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Nationality</label>
              <input
                type="text"
                value={formData.nationality}
                onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Height (cm)</label>
              <input
                type="number"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                step="0.1"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Weight (kg)</label>
              <input
                type="number"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                step="0.1"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Preferred Foot</label>
              <select
                value={formData.preferred_foot}
                onChange={(e) => setFormData({ ...formData, preferred_foot: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              >
                <option value="right">Right</option>
                <option value="left">Left</option>
                <option value="both">Both</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              >
                <option value="active">Active</option>
                <option value="injured">Injured</option>
                <option value="suspended">Suspended</option>
                <option value="transferred">Transferred</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500 rounded-lg p-3 text-red-500 text-sm">
              {error}
            </div>
          )}

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
