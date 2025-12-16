import { useState, useEffect } from 'react';
import { Edit2, Save, X, Trophy, Users, Calendar, MapPin, Globe, Mail, Phone } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

interface ClubData {
  id: string;
  name: string;
  sport_type: string;
  year_founded: number;
  league: string;
  division?: string;
  country: string;
  logo_url?: string;
  description?: string;
  stadium?: string;
  capacity?: number;
  website?: string;
  email?: string;
  phone?: string;
}

export function ClubProfile() {
  const { user } = useAuth();
  const [club, setClub] = useState<ClubData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editData, setEditData] = useState<Partial<ClubData>>({});

  useEffect(() => {
    loadClubData();
  }, [user]);

  async function loadClubData() {
    try {
      const { data, error } = await supabase
        .from('clubs')
        .select('*')
        .eq('admin_id', user?.id)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setClub(data);
        setEditData(data);
      }
    } catch (error) {
      console.error('Error loading club data:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('clubs')
        .update(editData)
        .eq('id', club?.id);

      if (error) throw error;

      setClub({ ...club, ...editData } as ClubData);
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving club data:', error);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="p-6 text-center text-gray-400">Loading club profile...</div>;
  }

  if (!club) {
    return (
      <div className="p-6 text-center">
        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-12">
          <h2 className="text-2xl font-bold mb-2">No Club Found</h2>
          <p className="text-gray-400">Please contact support to set up your club profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1">Club Profile</h1>
          <p className="text-gray-400">Manage your club information and settings</p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-gradient-to-r from-red-500 to-pink-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all flex items-center space-x-2"
          >
            <Edit2 className="w-5 h-5" />
            <span>Edit Profile</span>
          </button>
        ) : (
          <div className="flex space-x-3">
            <button
              onClick={() => {
                setIsEditing(false);
                setEditData(club);
              }}
              className="border border-gray-700 px-6 py-3 rounded-lg font-semibold hover:border-red-500 transition-all flex items-center space-x-2"
            >
              <X className="w-5 h-5" />
              <span>Cancel</span>
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-gradient-to-r from-red-500 to-pink-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all flex items-center space-x-2 disabled:opacity-50"
            >
              <Save className="w-5 h-5" />
              <span>{saving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-5xl font-bold">{club.name[0]}</span>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  value={editData.name || ''}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  className="w-full text-2xl font-bold text-center bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 mb-2"
                />
              ) : (
                <h2 className="text-2xl font-bold mb-2">{club.name}</h2>
              )}
              <p className="text-gray-400">{club.sport_type}</p>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <Calendar className="w-5 h-5" />
                <span>Founded {club.year_founded}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Trophy className="w-5 h-5" />
                <span>{club.league}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="w-5 h-5" />
                <span>{club.country}</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6 mt-6">
            <h3 className="font-semibold mb-4">Statistics</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Total Players</span>
                <span className="font-semibold">0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Matches</span>
                <span className="font-semibold">0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Videos</span>
                <span className="font-semibold">0</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6 mb-6">
            <h3 className="text-xl font-semibold mb-4">Club Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">League</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.league || ''}
                    onChange={(e) => setEditData({ ...editData, league: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2"
                  />
                ) : (
                  <p className="text-white">{club.league}</p>
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Division</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.division || ''}
                    onChange={(e) => setEditData({ ...editData, division: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2"
                  />
                ) : (
                  <p className="text-white">{club.division || 'N/A'}</p>
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Stadium</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.stadium || ''}
                    onChange={(e) => setEditData({ ...editData, stadium: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2"
                  />
                ) : (
                  <p className="text-white">{club.stadium || 'Not specified'}</p>
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Capacity</label>
                {isEditing ? (
                  <input
                    type="number"
                    value={editData.capacity || ''}
                    onChange={(e) => setEditData({ ...editData, capacity: parseInt(e.target.value) })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2"
                  />
                ) : (
                  <p className="text-white">{club.capacity?.toLocaleString() || 'Not specified'}</p>
                )}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6 mb-6">
            <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2 flex items-center space-x-2">
                  <Globe className="w-4 h-4" />
                  <span>Website</span>
                </label>
                {isEditing ? (
                  <input
                    type="url"
                    value={editData.website || ''}
                    onChange={(e) => setEditData({ ...editData, website: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2"
                    placeholder="https://yourclub.com"
                  />
                ) : (
                  <p className="text-white">{club.website || 'Not specified'}</p>
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2 flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editData.email || ''}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2"
                    placeholder="contact@yourclub.com"
                  />
                ) : (
                  <p className="text-white">{club.email || 'Not specified'}</p>
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2 flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>Phone</span>
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editData.phone || ''}
                    onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2"
                    placeholder="+1 234 567 8900"
                  />
                ) : (
                  <p className="text-white">{club.phone || 'Not specified'}</p>
                )}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">About</h3>
            {isEditing ? (
              <textarea
                value={editData.description || ''}
                onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                rows={6}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 resize-none"
                placeholder="Tell us about your club..."
              />
            ) : (
              <p className="text-gray-400">
                {club.description || 'No description available. Click Edit Profile to add one.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
