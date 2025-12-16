import { useState, useEffect } from 'react';
import { X, Users, Check, Send } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Player {
  id: string;
  first_name: string;
  last_name: string;
  position: string;
  jersey_number: number | null;
  status: string;
}

interface LineupPlayer {
  player: Player;
  position: string;
  fieldX: number;
  fieldY: number;
  positionNumber: number;
}

const FORMATIONS = [
  { id: '4-4-2', name: '4-4-2', positions: [
    { pos: 'GK', x: 50, y: 10 },
    { pos: 'DF', x: 20, y: 30 }, { pos: 'DF', x: 40, y: 30 }, { pos: 'DF', x: 60, y: 30 }, { pos: 'DF', x: 80, y: 30 },
    { pos: 'MF', x: 20, y: 55 }, { pos: 'MF', x: 40, y: 55 }, { pos: 'MF', x: 60, y: 55 }, { pos: 'MF', x: 80, y: 55 },
    { pos: 'FW', x: 35, y: 80 }, { pos: 'FW', x: 65, y: 80 },
  ]},
  { id: '4-3-3', name: '4-3-3', positions: [
    { pos: 'GK', x: 50, y: 10 },
    { pos: 'DF', x: 20, y: 30 }, { pos: 'DF', x: 40, y: 30 }, { pos: 'DF', x: 60, y: 30 }, { pos: 'DF', x: 80, y: 30 },
    { pos: 'MF', x: 30, y: 55 }, { pos: 'MF', x: 50, y: 55 }, { pos: 'MF', x: 70, y: 55 },
    { pos: 'FW', x: 20, y: 80 }, { pos: 'FW', x: 50, y: 80 }, { pos: 'FW', x: 80, y: 80 },
  ]},
  { id: '3-5-2', name: '3-5-2', positions: [
    { pos: 'GK', x: 50, y: 10 },
    { pos: 'DF', x: 30, y: 30 }, { pos: 'DF', x: 50, y: 30 }, { pos: 'DF', x: 70, y: 30 },
    { pos: 'MF', x: 15, y: 55 }, { pos: 'MF', x: 35, y: 55 }, { pos: 'MF', x: 50, y: 55 }, { pos: 'MF', x: 65, y: 55 }, { pos: 'MF', x: 85, y: 55 },
    { pos: 'FW', x: 35, y: 80 }, { pos: 'FW', x: 65, y: 80 },
  ]},
  { id: '5-3-2', name: '5-3-2', positions: [
    { pos: 'GK', x: 50, y: 10 },
    { pos: 'DF', x: 15, y: 30 }, { pos: 'DF', x: 32, y: 30 }, { pos: 'DF', x: 50, y: 30 }, { pos: 'DF', x: 68, y: 30 }, { pos: 'DF', x: 85, y: 30 },
    { pos: 'MF', x: 30, y: 55 }, { pos: 'MF', x: 50, y: 55 }, { pos: 'MF', x: 70, y: 55 },
    { pos: 'FW', x: 35, y: 80 }, { pos: 'FW', x: 65, y: 80 },
  ]},
];

export function MatchLineupModal({ matchId, onClose, onSuccess }: { matchId: string; onClose: () => void; onSuccess: () => void }) {
  const [step, setStep] = useState(1);
  const [formation, setFormation] = useState(FORMATIONS[0]);
  const [lineup, setLineup] = useState<LineupPlayer[]>([]);
  const [substitutes, setSubstitutes] = useState<Player[]>([]);
  const [availablePlayers, setAvailablePlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isDraft, setIsDraft] = useState(false);

  useEffect(() => {
    loadPlayers();
  }, []);

  async function loadPlayers() {
    try {
      const { data, error } = await supabase
        .from('players')
        .select('*')
        .eq('status', 'active')
        .order('jersey_number');

      if (error) throw error;
      setAvailablePlayers(data || []);
    } catch (error) {
      console.error('Error loading players:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleFormationChange = (formationId: string) => {
    const newFormation = FORMATIONS.find(f => f.id === formationId);
    if (newFormation) {
      setFormation(newFormation);
      setLineup([]);
    }
  };

  const addPlayerToLineup = (player: Player, positionIndex: number) => {
    if (lineup.find(l => l.player.id === player.id)) {
      return;
    }

    const position = formation.positions[positionIndex];
    const newLineupPlayer: LineupPlayer = {
      player,
      position: position.pos,
      fieldX: position.x,
      fieldY: position.y,
      positionNumber: positionIndex + 1,
    };

    setLineup([...lineup, newLineupPlayer]);
  };

  const removePlayerFromLineup = (playerId: string) => {
    setLineup(lineup.filter(l => l.player.id !== playerId));
  };

  const addSubstitute = (player: Player) => {
    if (!substitutes.find(s => s.id === player.id) && !lineup.find(l => l.player.id === player.id)) {
      setSubstitutes([...substitutes, player]);
    }
  };

  const removeSubstitute = (playerId: string) => {
    setSubstitutes(substitutes.filter(s => s.id !== playerId));
  };

  const handleSave = async (asDraft: boolean) => {
    setSaving(true);
    setIsDraft(asDraft);

    try {
      const { data: { user } } = await supabase.auth.getUser();

      const { data: lineupData, error: lineupError } = await supabase
        .from('match_lineups')
        .insert({
          match_id: matchId,
          formation: formation.id,
          status: asDraft ? 'draft' : 'finalized',
          created_by: user?.id,
        })
        .select()
        .single();

      if (lineupError) throw lineupError;

      const lineupPlayers = lineup.map(l => ({
        lineup_id: lineupData.id,
        player_id: l.player.id,
        position: l.position,
        position_number: l.positionNumber,
        is_substitute: false,
        field_x: l.fieldX,
        field_y: l.fieldY,
      }));

      const substituteData = substitutes.map((sub, idx) => ({
        lineup_id: lineupData.id,
        player_id: sub.id,
        position: 'SUB',
        position_number: 12 + idx,
        is_substitute: true,
        field_x: null,
        field_y: null,
      }));

      const { error: playersError } = await supabase
        .from('lineup_players')
        .insert([...lineupPlayers, ...substituteData]);

      if (playersError) throw playersError;

      if (!asDraft) {
        const notifications = [...lineup.map(l => l.player), ...substitutes]
          .filter(p => p.id)
          .map(p => ({
            lineup_id: lineupData.id,
            player_id: p.id,
          }));

        if (notifications.length > 0) {
          const { error: notifError } = await supabase
            .from('lineup_notifications')
            .insert(notifications);

          if (notifError) console.error('Error sending notifications:', notifError);
        }
      }

      onSuccess();
    } catch (error) {
      console.error('Error saving lineup:', error);
    } finally {
      setSaving(false);
    }
  };

  const selectedPlayerIds = [...lineup.map(l => l.player.id), ...substitutes.map(s => s.id)];
  const unselectedPlayers = availablePlayers.filter(p => !selectedPlayerIds.includes(p.id));

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-2xl max-w-7xl w-full max-h-[95vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Create Match Lineup</h2>
              <p className="text-gray-400 text-sm mt-1">Select players and assign positions for the match</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex items-center justify-center mt-6 space-x-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  s === step
                    ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white'
                    : s < step
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-800 text-gray-400'
                }`}>
                  {s < step ? <Check className="w-5 h-5" /> : s}
                </div>
                {s < 3 && <div className={`w-24 h-1 mx-2 ${s < step ? 'bg-green-500' : 'bg-gray-800'}`} />}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {step === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-4">Select Formation</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {FORMATIONS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => handleFormationChange(f.id)}
                    className={`p-6 rounded-xl border-2 transition-all ${
                      formation.id === f.id
                        ? 'border-red-500 bg-red-500/10'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <div className="text-2xl font-bold mb-2">{f.name}</div>
                    <div className="text-sm text-gray-400">Formation</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Football Field - {formation.name}</h3>
                <div className="relative bg-gradient-to-b from-green-700 to-green-600 rounded-xl p-4 aspect-[3/4] border-4 border-white/20">
                  <div className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `
                        linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent),
                        linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent)
                      `,
                      backgroundSize: '50px 50px'
                    }}
                  />

                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-12 border-2 border-white/30 border-t-0" />
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/3 h-12 border-2 border-white/30 border-b-0" />
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/30" />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 border-2 border-white/30 rounded-full" />

                  {formation.positions.map((pos, idx) => {
                    const assignedPlayer = lineup.find(l => l.positionNumber === idx + 1);
                    return (
                      <div
                        key={idx}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                        style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                      >
                        {assignedPlayer ? (
                          <div className="relative">
                            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center font-bold text-white border-2 border-white shadow-lg">
                              {assignedPlayer.player.jersey_number || '?'}
                            </div>
                            <button
                              onClick={() => removePlayerFromLineup(assignedPlayer.player.id)}
                              className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              ×
                            </button>
                            <div className="absolute top-full mt-1 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                              {assignedPlayer.player.first_name} {assignedPlayer.player.last_name}
                            </div>
                          </div>
                        ) : (
                          <div className="w-12 h-12 bg-gray-700/50 border-2 border-dashed border-white/50 rounded-full flex items-center justify-center text-white/50 font-bold">
                            {idx + 1}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 p-4 bg-gray-800/50 rounded-lg">
                  <div className="text-sm font-semibold mb-2">Starting XI: {lineup.length}/11</div>
                  <div className="flex flex-wrap gap-2">
                    {lineup.map(l => (
                      <div key={l.player.id} className="flex items-center space-x-1 bg-gray-700 rounded-full px-3 py-1 text-sm">
                        <span className="font-semibold">#{l.player.jersey_number || '?'}</span>
                        <span>{l.player.first_name} {l.player.last_name}</span>
                        <button
                          onClick={() => removePlayerFromLineup(l.player.id)}
                          className="ml-1 text-red-500 hover:text-red-400"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4">Available Players</h3>
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {unselectedPlayers.map(player => (
                    <div
                      key={player.id}
                      className="bg-gray-800/50 border border-gray-700 rounded-lg p-3 hover:border-red-500 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center font-bold">
                            {player.jersey_number || '?'}
                          </div>
                          <div>
                            <div className="font-semibold">{player.first_name} {player.last_name}</div>
                            <div className="text-sm text-gray-400">{player.position}</div>
                          </div>
                        </div>
                        {lineup.length < 11 && (
                          <select
                            onChange={(e) => {
                              if (e.target.value) {
                                addPlayerToLineup(player, parseInt(e.target.value));
                                e.target.value = '';
                              }
                            }}
                            className="bg-gray-700 border border-gray-600 rounded px-3 py-1 text-sm"
                          >
                            <option value="">Add to position...</option>
                            {formation.positions.map((pos, idx) => {
                              const occupied = lineup.find(l => l.positionNumber === idx + 1);
                              return (
                                <option key={idx} value={idx} disabled={!!occupied}>
                                  Position {idx + 1} {pos.pos} {occupied ? '(Occupied)' : ''}
                                </option>
                              );
                            })}
                          </select>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Select Substitutes</h3>
                <p className="text-gray-400 mb-4">Choose players who will be available as substitutes</p>

                <div className="mb-6">
                  <div className="text-sm font-semibold mb-3">Selected Substitutes: {substitutes.length}</div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {substitutes.map(sub => (
                      <div key={sub.id} className="flex items-center space-x-1 bg-gray-700 rounded-full px-3 py-1">
                        <span className="font-semibold">#{sub.jersey_number || '?'}</span>
                        <span className="text-sm">{sub.first_name} {sub.last_name}</span>
                        <button
                          onClick={() => removeSubstitute(sub.id)}
                          className="ml-1 text-red-500 hover:text-red-400"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                  {unselectedPlayers.map(player => (
                    <button
                      key={player.id}
                      onClick={() => addSubstitute(player)}
                      className="bg-gray-800/50 border border-gray-700 rounded-lg p-3 hover:border-red-500 transition-all text-left"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center font-bold">
                          {player.jersey_number || '?'}
                        </div>
                        <div>
                          <div className="font-semibold">{player.first_name} {player.last_name}</div>
                          <div className="text-sm text-gray-400">{player.position}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Send className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-400 mb-1">Automatic Notifications</h4>
                    <p className="text-sm text-gray-400">
                      When you finalize this lineup, all selected players (starting XI + substitutes) will automatically receive a notification with:
                    </p>
                    <ul className="text-sm text-gray-400 mt-2 space-y-1 list-disc list-inside">
                      <li>Confirmation of their selection</li>
                      <li>Their assigned position</li>
                      <li>Team formation ({formation.name})</li>
                      <li>Match details</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-800">
          <div className="flex items-center justify-between">
            <button
              onClick={() => step > 1 && setStep(step - 1)}
              disabled={step === 1}
              className="px-6 py-3 border border-gray-700 rounded-lg font-semibold hover:border-red-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Back
            </button>

            <div className="flex space-x-3">
              {step === 3 && (
                <button
                  onClick={() => handleSave(true)}
                  disabled={lineup.length === 0 || saving}
                  className="px-6 py-3 border border-gray-700 rounded-lg font-semibold hover:border-red-500 transition-all disabled:opacity-50"
                >
                  {saving && isDraft ? 'Saving...' : 'Save as Draft'}
                </button>
              )}

              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={(step === 2 && lineup.length !== 11)}
                  className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {step === 2 && lineup.length !== 11 ? `Select ${11 - lineup.length} more players` : 'Continue'}
                </button>
              ) : (
                <button
                  onClick={() => handleSave(false)}
                  disabled={lineup.length === 0 || saving}
                  className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all disabled:opacity-50 flex items-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>{saving && !isDraft ? 'Finalizing...' : 'Finalize & Notify Players'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
