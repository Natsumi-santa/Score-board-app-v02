import { useState, useEffect } from 'react';
import { Map, ArrowLeft, Save, AlertCircle } from 'lucide-react';
import { useTeams, useMatchScores } from '../hooks/useData';
import GamerCard from './GamerCard';
import NeonButton from './NeonButton';
import NumericInput from './NumericInput';
import PlacementDropdown from './PlacementDropdown';
import TeamLogo from './TeamLogo';
import { motion, AnimatePresence } from 'motion/react';

const MAPS = [
  { id: 1, name: 'Bermuda', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800' },
  { id: 2, name: 'Purgatory', img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800' },
  { id: 3, name: 'Kalahari', img: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800' },
  { id: 4, name: 'Alpine', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800' },
  { id: 5, name: 'Nexterra', img: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800' },
  { id: 6, name: 'Final Stand', img: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=800' },
];

export default function MatchGrid() {
  const [selectedMatch, setSelectedMatch] = useState<number | null>(null);
  const { teams } = useTeams();

  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        {!selectedMatch ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {MAPS.map((map) => (
              <div 
                key={map.id} 
                className={`flex flex-col items-center justify-center h-24 rounded-lg border cursor-pointer transition-all duration-300 group ${
                  selectedMatch === map.id 
                    ? 'border-neon-crimson bg-neon-crimson/5' 
                    : 'border-glass-border bg-black/20 hover:border-gray-500'
                }`}
                onClick={() => setSelectedMatch(map.id)}
              >
                <span className="text-2xl font-black font-mono text-text-bright leading-none group-hover:scale-110 transition-transform">
                  0{map.id}
                </span>
                <span className="text-[9px] uppercase font-bold tracking-tighter text-text-primary/50 mt-1">
                  {map.id <= 3 ? 'COMPLETED' : map.id === 4 ? 'ACTIVE' : 'PENDING'}
                </span>
                {map.id === 4 && <div className="w-1 h-1 bg-neon-crimson rounded-full mt-1 shadow-[0_0_4px_var(--color-neon-crimson)]" />}
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="scorer"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <button 
                onClick={() => setSelectedMatch(null)}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="font-mono uppercase text-sm">Return to Grid</span>
              </button>
              <div className="flex items-center gap-4">
                <div className="h-10 w-1 bg-neon-gold" />
                <div>
                  <h2 className="text-3xl font-mono uppercase italic leading-none">Scoring Interface</h2>
                  <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-1">Match #{selectedMatch} &bull; {MAPS.find(m => m.id === selectedMatch)?.name}</p>
                </div>
              </div>
            </div>
            
            <MatchScorer matchNumber={selectedMatch} teams={teams} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MatchScorer({ matchNumber, teams }: { matchNumber: number, teams: any[] }) {
  const { scores, saveScore, loading } = useMatchScores(matchNumber);
  const [localScores, setLocalScores] = useState<Record<string, { kills: number, placement: number }>>({});
  const [savingStatus, setSavingStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');

  // Initialize local state from DB
  useEffect(() => {
    const map: Record<string, { kills: number, placement: number }> = {};
    scores.forEach((s: any) => {
      map[s.team_id] = { kills: s.kills, placement: s.placement };
    });
    setLocalScores(map);
  }, [scores]);

  const handleUpdate = (teamId: string, field: 'kills' | 'placement', val: number) => {
    setLocalScores(prev => ({
      ...prev,
      [teamId]: {
        ...(prev[teamId] || { kills: 0, placement: 0 }),
        [field]: val
      }
    }));
  };

  const getUsedPlacements = () => {
    return Object.values(localScores).map((s: any) => s.placement).filter(p => p > 0);
  };

  const handleSave = async (teamId: string) => {
    const score = localScores[teamId];
    if (!score || score.placement === 0) return;
    
    setSavingStatus('saving');
    try {
      await saveScore(matchNumber, teamId, score.kills, score.placement);
      setSavingStatus('success');
      setTimeout(() => setSavingStatus('idle'), 2000);
    } catch (err) {
      console.error(err);
      setSavingStatus('error');
    }
  };

  if (teams.length === 0) {
    return (
      <GamerCard variant="crimson">
        <div className="flex items-center gap-3 text-neon-crimson font-mono">
          <AlertCircle />
          <span>Error: At least one team must be registered to record scores.</span>
        </div>
      </GamerCard>
    );
  }

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-[1fr_80px_140px_100px] gap-4 px-6 opacity-50 text-[10px] font-bold uppercase tracking-widest mb-4">
        <div>Squad Identity</div>
        <div className="text-center">Kills</div>
        <div>Placement Rank</div>
        <div className="text-right">Action</div>
      </div>
      
      {teams.map((team) => {
        const current = localScores[team.id] || { kills: 0, placement: 0 };
        const isModified = scores.find(s => s.team_id === team.id)?.kills !== current.kills || 
                           scores.find(s => s.team_id === team.id)?.placement !== current.placement;

        return (
          <div key={team.id} className="grid grid-cols-[1fr_80px_140px_100px] items-center gap-4 px-6 py-3 bg-white/3 border border-glass-border rounded-lg group hover:border-gray-500 transition-all">
            <div className="flex items-center gap-3 overflow-hidden">
              <TeamLogo url={team.logo_url} name={team.name} size="sm" />
              <p className="font-bold text-sm truncate text-text-bright">{team.name}</p>
            </div>

            <div className="flex justify-center">
              <NumericInput 
                value={current.kills} 
                onChange={(v) => handleUpdate(team.id, 'kills', v)} 
                className="w-14! py-1! text-sm!"
              />
            </div>
            
            <div className="min-w-[140px]">
              <PlacementDropdown 
                value={current.placement} 
                usedPlacements={getUsedPlacements()} 
                onChange={(v) => handleUpdate(team.id, 'placement', v)} 
                className="scale-90"
              />
            </div>

            <div className="flex justify-end">
              <button 
                disabled={current.placement === 0 || !isModified}
                onClick={() => handleSave(team.id)}
                className={`p-2 rounded transition-all ${
                  isModified 
                    ? 'bg-neon-crimson text-white shadow-[0_0_8px_var(--color-neon-crimson)]' 
                    : 'text-gray-600 cursor-default'
                }`}
              >
                <Save className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
