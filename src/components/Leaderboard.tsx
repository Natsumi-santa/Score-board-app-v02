import { useMemo } from 'react';
import { Trophy, Target, Award, Star } from 'lucide-react';
import { useTeams, useMatchScores } from '../hooks/useData';
import GamerCard from './GamerCard';
import TeamLogo from './TeamLogo';
import { motion } from 'motion/react';
import { type TeamStats } from '../types';

export default function Leaderboard() {
  const { teams, loading: teamsLoading } = useTeams();
  const { scores, loading: scoresLoading } = useMatchScores();

  const stats = useMemo(() => {
    if (teams.length === 0) return [];

    const teamStatsMap: Record<string, TeamStats> = {};

    teams.forEach(team => {
      teamStatsMap[team.id] = {
        team,
        totalKills: 0,
        placementPoints: 0,
        booyahs: 0,
        totalScore: 0
      };
    });

    scores.forEach(score => {
      const stat = teamStatsMap[score.team_id];
      if (stat) {
        stat.totalKills += score.kills;
        stat.placementPoints += (13 - score.placement);
        if (score.placement === 1) stat.booyahs += 1;
      }
    });

    return Object.values(teamStatsMap)
      .map(stat => ({
        ...stat,
        totalScore: stat.totalKills + stat.placementPoints
      }))
      .sort((a, b) => b.totalScore - a.totalScore || b.totalKills - a.totalKills)
      .map((stat, index) => ({ ...stat, rank: index + 1 }));
  }, [teams, scores]);

  if (teamsLoading || scoresLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 font-mono space-y-4">
        <div className="w-12 h-12 border-4 border-neon-gold border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-500 animate-pulse tracking-widest uppercase text-xs">Synchronizing Battlefield Data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-5xl font-mono uppercase italic tracking-tighter text-neon-gold">Live Arena Leaderboard</h1>
        <p className="text-gray-500 font-mono text-sm tracking-widest uppercase">Apex Tournament &bull; Phase 1 Operations</p>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {/* Header Row */}
        <div className="hidden lg:grid grid-cols-[80px_4fr_1fr_1fr_1fr_1.5fr] gap-4 px-8 py-2 text-[10px] uppercase font-mono tracking-widest text-text-primary/50 font-bold">
          <div className="text-center">RnK</div>
          <div>Team Identity</div>
          <div className="text-center flex items-center justify-center gap-1"><Target className="w-3 h-3" /> Kills</div>
          <div className="text-center flex items-center justify-center gap-1"><Award className="w-3 h-3" /> Plc Pts</div>
          <div className="text-center flex items-center justify-center gap-1"><Trophy className="w-3 h-3" /> BYH</div>
          <div className="text-right flex items-center justify-end gap-1"><Star className="w-3 h-3 text-neon-gold" /> Total</div>
        </div>

        {stats.map((stat) => (
          <motion.div
            key={stat.team.id}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <div 
              className={`flex flex-col lg:grid lg:grid-cols-[80px_4fr_1fr_1fr_1fr_1.5fr] items-center gap-4 px-4 sm:px-8 py-4 border border-glass-border/50 rounded-lg group transition-all duration-300 ${
                stat.rank === 1 ? 'bg-linear-to-r from-neon-gold/10 to-transparent border-l-2 border-l-neon-gold' : 'bg-white/3 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center justify-center lg:border-r lg:border-glass-border">
                <span className={`text-xl font-mono italic font-black group-hover:scale-110 transition-transform ${
                  stat.rank === 1 ? 'text-neon-gold' : 'text-gray-500'
                }`}>
                  #{stat.rank?.toString().padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <TeamLogo url={stat.team.logo_url} name={stat.team.name} size="sm" />
                <div className="flex flex-col">
                  <p className="font-sans text-sm font-bold tracking-tight uppercase text-text-bright">{stat.team.name}</p>
                  {stat.booyahs > 0 && (
                    <div className="flex gap-1 items-center">
                      <Star className="w-3 h-3 text-neon-gold fill-neon-gold" />
                      <span className="text-[10px] text-neon-gold font-bold">{stat.booyahs}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Mobile Stats Grid */}
              <div className="lg:hidden grid grid-cols-3 gap-8 py-4 border-y border-glass-border w-full">
                 <div className="flex flex-col items-center">
                  <span className="text-[9px] uppercase font-mono text-gray-500">Kills</span>
                  <span className="text-lg font-mono text-neon-crimson font-bold">{stat.totalKills}</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[9px] uppercase font-mono text-gray-500">Plc</span>
                  <span className="text-lg font-mono">{stat.placementPoints}</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[9px] uppercase font-mono text-gray-500">BYH</span>
                  <span className="text-lg font-mono text-neon-gold font-bold">{stat.booyahs}</span>
                </div>
              </div>

              {/* Desktop Stats */}
              <div className="hidden lg:flex justify-center text-lg font-mono text-neon-crimson font-bold">
                {stat.totalKills}
              </div>
              <div className="hidden lg:flex justify-center text-lg font-mono font-medium opacity-60">
                {stat.placementPoints}
              </div>
              <div className="hidden lg:flex justify-center text-lg font-mono text-neon-gold font-bold">
                {stat.booyahs}
              </div>
              <div className="text-center lg:text-right">
                <span className="text-[10px] lg:hidden uppercase font-mono text-gray-500 block mb-1">Total Score</span>
                <span className="text-2xl lg:text-3xl font-mono font-black tracking-tighter text-text-bright">
                  {stat.totalScore}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
        
        {stats.length === 0 && (
          <div className="text-center py-20 bg-white/5 border border-dashed border-gray-800 rounded-xl">
             <p className="text-gray-600 font-mono uppercase tracking-[0.3em] text-xs">Waiting for deployment data...</p>
          </div>
        )}
      </div>
    </div>
  );
}
