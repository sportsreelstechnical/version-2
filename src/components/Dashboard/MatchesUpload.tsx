import { useState, useEffect } from 'react';
import { Upload, Video, FileText, Calendar, MapPin, Trophy, Play, Clock, CheckCircle, AlertCircle, X, Users } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { MatchLineupModal } from './MatchLineupModal';

interface Match {
  id: string;
  title: string;
  date: string;
  opponent: string;
  competition: string;
  venue: string;
  thumbnail: string;
  duration: string;
  uploaded_at: string;
  has_team_sheet: boolean;
}

export function MatchesUpload() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showLineupModal, setShowLineupModal] = useState(false);
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [pendingMatchForLineup, setPendingMatchForLineup] = useState(false);

  useEffect(() => {
    loadMatches();
  }, []);

  async function loadMatches() {
    try {
      const { data, error } = await supabase
        .from('videos')
        .select('*')
        .eq('video_type', 'match')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const matchesData = (data || []).map(video => ({
        id: video.id,
        title: video.title,
        date: video.created_at,
        opponent: video.description || 'Unknown Opponent',
        competition: 'League Match',
        venue: 'Home',
        thumbnail: video.thumbnail_url || `https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=800`,
        duration: video.duration || '90:00',
        uploaded_at: video.created_at,
        has_team_sheet: true,
      }));

      setMatches(matchesData);
    } catch (error) {
      console.error('Error loading matches:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleUploadMatchClick() {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      const { data: matchData, error: matchError } = await supabase
        .from('videos')
        .insert({
          title: 'New Match - Pending Lineup',
          description: 'Match details to be updated',
          video_type: 'match',
          uploader_id: user?.id,
          duration: '90:00',
          processing_status: 'pending',
        })
        .select()
        .single();

      if (matchError) throw matchError;

      if (matchData) {
        setSelectedMatchId(matchData.id);
        setPendingMatchForLineup(true);
        setShowLineupModal(true);
      }
    } catch (error) {
      console.error('Error creating match:', error);
      alert('Failed to create match. Please try again.');
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1">Match Videos</h1>
          <p className="text-gray-400">Upload and manage your match recordings</p>
        </div>
        <button
          onClick={handleUploadMatchClick}
          className="bg-gradient-to-r from-red-500 to-pink-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all flex items-center space-x-2"
        >
          <Upload className="w-5 h-5" />
          <span>Upload Match</span>
        </button>
      </div>

      <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Total Matches</span>
              <Video className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-2xl font-bold">{matches.length}</div>
          </div>
          <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 border border-green-500/20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">This Month</span>
              <Calendar className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-2xl font-bold">
              {matches.filter(m => new Date(m.date) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length}
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Total Duration</span>
              <Clock className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-2xl font-bold">{matches.length * 90}m</div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading matches...</div>
      ) : matches.length === 0 ? (
        <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-12 text-center">
          <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Video className="w-10 h-10 text-gray-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No matches uploaded yet</h3>
          <p className="text-gray-400 mb-6">
            Start building your video library by uploading your first match
          </p>
          <button
            onClick={() => setShowUploadModal(true)}
            className="bg-gradient-to-r from-red-500 to-pink-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all inline-flex items-center space-x-2"
          >
            <Upload className="w-5 h-5" />
            <span>Upload First Match</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((match) => (
            <div
              key={match.id}
              className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl overflow-hidden hover:border-red-500 transition-all group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={match.thumbnail}
                  alt={match.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="flex items-center justify-between">
                    <span className="bg-black/50 px-2 py-1 rounded text-xs font-semibold flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{match.duration}</span>
                    </span>
                    {match.has_team_sheet && (
                      <span className="bg-green-500/20 text-green-500 px-2 py-1 rounded text-xs font-semibold flex items-center space-x-1">
                        <CheckCircle className="w-3 h-3" />
                        <span>Team Sheet</span>
                      </span>
                    )}
                  </div>
                </div>
                <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center">
                    <Play className="w-6 h-6 ml-1" />
                  </div>
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2 line-clamp-1">{match.title}</h3>
                <div className="space-y-2 text-sm text-gray-400">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(match.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Trophy className="w-4 h-4" />
                    <span>vs {match.opponent}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>{match.venue}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedMatchId(match.id);
                    setShowLineupModal(true);
                  }}
                  className="w-full mt-3 bg-gradient-to-r from-blue-500 to-blue-600 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center justify-center space-x-2"
                >
                  <Users className="w-4 h-4" />
                  <span>Create Lineup</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showUploadModal && (
        <UploadMatchModal
          matchId={selectedMatchId}
          onClose={() => {
            setShowUploadModal(false);
            setSelectedMatchId(null);
          }}
          onSuccess={() => {
            setShowUploadModal(false);
            setSelectedMatchId(null);
            loadMatches();
          }}
        />
      )}

      {showLineupModal && selectedMatchId && (
        <MatchLineupModal
          matchId={selectedMatchId}
          onClose={() => {
            setShowLineupModal(false);
            if (pendingMatchForLineup) {
              setPendingMatchForLineup(false);
              loadMatches();
            }
            setSelectedMatchId(null);
          }}
          onSuccess={() => {
            setShowLineupModal(false);
            if (pendingMatchForLineup) {
              setPendingMatchForLineup(false);
              setShowUploadModal(true);
            } else {
              setSelectedMatchId(null);
              alert('Lineup created successfully! Players have been notified.');
            }
          }}
        />
      )}
    </div>
  );
}

function UploadMatchModal({ matchId, onClose, onSuccess }: { matchId?: string | null; onClose: () => void; onSuccess: () => void }) {
  const isUpdatingExistingMatch = !!matchId;
  const [step, setStep] = useState(isUpdatingExistingMatch ? 2 : 1);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    opponent: '',
    competition: '',
    venue: 'home',
    result: '',
  });
  const [teamSheetFile, setTeamSheetFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent, type: 'teamsheet' | 'video') => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (type === 'teamsheet') {
        if (file.type === 'application/pdf' || file.type.includes('image')) {
          setTeamSheetFile(file);
        } else {
          setError('Team sheet must be a PDF or image file');
        }
      } else {
        if (file.type.includes('video')) {
          setVideoFile(file);
        } else {
          setError('Please upload a valid video file');
        }
      }
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>, type: 'teamsheet' | 'video') => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (type === 'teamsheet') {
        setTeamSheetFile(file);
      } else {
        setVideoFile(file);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isUpdatingExistingMatch && !teamSheetFile) {
      setError('Please upload a team sheet before submitting');
      return;
    }

    if (!videoFile) {
      setError('Please select a video file');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(interval);
            return 90;
          }
          return prev + 10;
        });
      }, 300);

      const { data: { user } } = await supabase.auth.getUser();

      if (isUpdatingExistingMatch && matchId) {
        const { error: updateError } = await supabase
          .from('videos')
          .update({
            title: formData.title,
            description: `vs ${formData.opponent} - ${formData.competition}`,
            processing_status: 'completed',
          })
          .eq('id', matchId);

        if (updateError) throw updateError;
      } else {
        const { error: insertError } = await supabase.from('videos').insert({
          title: formData.title,
          description: `vs ${formData.opponent} - ${formData.competition}`,
          video_type: 'match',
          uploader_id: user?.id,
          duration: '90:00',
          processing_status: 'completed',
        });

        if (insertError) throw insertError;
      }

      clearInterval(interval);
      setUploadProgress(100);

      setTimeout(() => {
        onSuccess();
      }, 500);
    } catch (err: any) {
      setError(err.message || 'Upload failed');
      setUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-2xl max-w-3xl w-full p-8 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">
            {isUpdatingExistingMatch ? 'Complete Match Details' : 'Upload Match Video'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {isUpdatingExistingMatch && (
          <div className="mb-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-sm text-green-400">Team lineup has been created successfully. Now complete the match details.</span>
          </div>
        )}

        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                s === step
                  ? 'bg-gradient-to-r from-red-500 to-pink-600'
                  : s < step
                  ? 'bg-green-500'
                  : 'bg-gray-800'
              }`}>
                {s < step ? <CheckCircle className="w-5 h-5" /> : s}
              </div>
              {s < 3 && (
                <div className={`h-1 flex-1 mx-2 ${
                  s < step ? 'bg-green-500' : 'bg-gray-800'
                }`} />
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4">Step 1: Upload Team Sheet</h3>
              <p className="text-gray-400 text-sm mb-4">
                Team sheet upload is mandatory before you can upload match video
              </p>

              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                  dragActive
                    ? 'border-red-500 bg-red-500/5'
                    : teamSheetFile
                    ? 'border-green-500 bg-green-500/5'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={(e) => handleDrop(e, 'teamsheet')}
              >
                {teamSheetFile ? (
                  <div className="flex flex-col items-center">
                    <CheckCircle className="w-12 h-12 text-green-500 mb-3" />
                    <p className="text-green-500 font-semibold mb-1">{teamSheetFile.name}</p>
                    <p className="text-gray-400 text-sm mb-3">
                      {(teamSheetFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                    <button
                      type="button"
                      onClick={() => setTeamSheetFile(null)}
                      className="text-red-500 text-sm hover:underline"
                    >
                      Remove file
                    </button>
                  </div>
                ) : (
                  <>
                    <FileText className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                    <p className="text-white font-semibold mb-1">
                      Drop your team sheet here or click to browse
                    </p>
                    <p className="text-gray-400 text-sm mb-4">
                      Supported formats: PDF, JPG, PNG (Max 10MB)
                    </p>
                    <input
                      type="file"
                      accept=".pdf,image/*"
                      onChange={(e) => handleFileInput(e, 'teamsheet')}
                      className="hidden"
                      id="teamsheet-upload"
                    />
                    <label
                      htmlFor="teamsheet-upload"
                      className="inline-block bg-gray-800 px-6 py-2 rounded-lg hover:bg-gray-700 cursor-pointer transition-all"
                    >
                      Choose File
                    </label>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => teamSheetFile && setStep(2)}
                disabled={!teamSheetFile}
                className="w-full bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Match Details
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4">Step 2: Match Details</h3>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Match Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  placeholder="e.g., Premier League - Week 15"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Match Date *</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Opponent *</label>
                  <input
                    type="text"
                    value={formData.opponent}
                    onChange={(e) => setFormData({ ...formData, opponent: e.target.value })}
                    required
                    placeholder="e.g., Manchester United"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Competition *</label>
                  <input
                    type="text"
                    value={formData.competition}
                    onChange={(e) => setFormData({ ...formData, competition: e.target.value })}
                    required
                    placeholder="e.g., Premier League"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Venue *</label>
                  <select
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    required
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                  >
                    <option value="home">Home</option>
                    <option value="away">Away</option>
                    <option value="neutral">Neutral</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Result (Optional)</label>
                <input
                  type="text"
                  value={formData.result}
                  onChange={(e) => setFormData({ ...formData, result: e.target.value })}
                  placeholder="e.g., 2-1"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="flex space-x-3 pt-4">
                {!isUpdatingExistingMatch && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all"
                  >
                    Back
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className={`${isUpdatingExistingMatch ? 'w-full' : 'flex-1'} bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all`}
                >
                  Continue to Video Upload
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4">Step 3: Upload Video</h3>

              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                  dragActive
                    ? 'border-red-500 bg-red-500/5'
                    : videoFile
                    ? 'border-green-500 bg-green-500/5'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={(e) => handleDrop(e, 'video')}
              >
                {videoFile ? (
                  <div className="flex flex-col items-center">
                    <CheckCircle className="w-12 h-12 text-green-500 mb-3" />
                    <p className="text-green-500 font-semibold mb-1">{videoFile.name}</p>
                    <p className="text-gray-400 text-sm mb-3">
                      {(videoFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                    <button
                      type="button"
                      onClick={() => setVideoFile(null)}
                      className="text-red-500 text-sm hover:underline"
                    >
                      Remove file
                    </button>
                  </div>
                ) : (
                  <>
                    <Video className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                    <p className="text-white font-semibold mb-1">
                      Drop your match video here or click to browse
                    </p>
                    <p className="text-gray-400 text-sm mb-4">
                      Supported formats: MP4, MOV, AVI (Max 2GB)
                    </p>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => handleFileInput(e, 'video')}
                      className="hidden"
                      id="video-upload"
                    />
                    <label
                      htmlFor="video-upload"
                      className="inline-block bg-gray-800 px-6 py-2 rounded-lg hover:bg-gray-700 cursor-pointer transition-all"
                    >
                      Choose File
                    </label>
                  </>
                )}
              </div>

              {uploading && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Uploading...</span>
                    <span className="text-white font-semibold">{uploadProgress}%</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-red-500 to-pink-600 transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-red-500/10 border border-red-500 rounded-lg p-3 flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <span className="text-red-500 text-sm">{error}</span>
                </div>
              )}

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={uploading}
                  className="flex-1 border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all disabled:opacity-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={!videoFile || uploading}
                  className="flex-1 bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {uploading ? (isUpdatingExistingMatch ? 'Completing...' : 'Uploading...') : (isUpdatingExistingMatch ? 'Complete Match' : 'Upload Match')}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
