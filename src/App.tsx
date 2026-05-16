/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { LayoutDashboard, Users, Trophy, ShieldAlert, Zap } from 'lucide-react';
import TeamManagement from './components/TeamManagement';
import MatchGrid from './components/MatchGrid';
import Leaderboard from './components/Leaderboard';
import NeonButton from './components/NeonButton';
import { motion, AnimatePresence } from 'motion/react';

type ViewMode = 'viewer' | 'admin_teams' | 'admin_scores';

export default function App() {
  const [mode, setMode] = useState<ViewMode>('viewer');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPin, setAdminPin] = useState('');

  const isConfigured = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY;

  const handleAdminLogin = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, this would be Supabase Auth
    // For this demo, let's use a simple mock PIN or just let them in
    if (adminPin === '1234') {
      setIsAdminAuthenticated(true);
      setMode('admin_teams');
    } else {
      alert("Invalid Access Protocol. Access Denied.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:px-8 space-y-8">
      {!isConfigured && (
        <div className="bg-neon-gold/10 border border-neon-gold/30 rounded-lg p-4 flex items-center gap-3 text-neon-gold text-sm font-mono">
          <ShieldAlert className="shrink-0" />
          <p>
            <span className="font-bold">Configuration Required:</span> Please set your Supabase URL and Anon Key in the Secrets panel to enable database sync. 
            Check <code className="bg-black/40 px-1 rounded">SCHEMA.sql</code> in the file explorer for the required table structure.
          </p>
        </div>
      )}
      {/* HUD Navigation */}
      <header className="flex flex-col md:flex-row items-center justify-between gap-6 border-b-2 border-glass-border pb-8 mb-8">
        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => setMode('viewer')}>
          <div className="flex flex-col font-sans">
            <h1 className="text-2xl font-black tracking-widest uppercase leading-none text-text-bright">
              TOURNAMENT<span className="text-neon-crimson">PRO</span>.v2
            </h1>
            <p className="text-[10px] tracking-[0.2em] uppercase text-text-primary/50 mt-1">Real-time Battlefield Ops</p>
          </div>
        </div>

        <nav className="flex items-center gap-2 bg-surface/50 p-1 rounded-lg border border-glass-border">
          <NavButton 
            active={mode === 'viewer'} 
            onClick={() => setMode('viewer')} 
            icon={<Trophy className="w-4 h-4" />}
            label="Live Results"
          />
          <NavButton 
            active={mode === 'admin_teams' || mode === 'admin_scores'} 
            onClick={() => {
              if (isAdminAuthenticated) setMode('admin_teams');
              else setMode('viewer'); 
            }} 
            icon={<LayoutDashboard className="w-4 h-4" />}
            label="Admin Hub"
          />
        </nav>

        {!isAdminAuthenticated ? (
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end opacity-50">
               <div className="text-[10px] uppercase font-bold text-neon-crimson">System Locked</div>
               <div className="text-[8px] font-mono">Unauthorized.dev</div>
            </div>
            <NeonButton variant="ghost" onClick={() => setMode('admin_teams')}>
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" />
                Auth
              </div>
            </NeonButton>
          </div>
        ) : (
          <div className="status-badge flex items-center gap-3 px-4 py-2 bg-neon-crimson/5 border border-neon-crimson/20 rounded-md">
            <div className="w-2 h-2 rounded-full bg-neon-crimson shadow-[0_0_8px_var(--color-neon-crimson)] animate-pulse" />
            <span className="text-xs font-bold text-neon-crimson uppercase tracking-widest">Live Data Sync</span>
          </div>
        )}
      </header>

      <main>
        <AnimatePresence mode="wait">
          {mode === 'viewer' ? (
            <motion.div
              key="viewer"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <Leaderboard />
            </motion.div>
          ) : !isAdminAuthenticated ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto py-20"
            >
              <div className="frosted-glass rounded-2xl p-8 border-neon-crimson/30 text-center space-y-6">
                <div className="w-16 h-16 bg-neon-crimson/20 border border-neon-crimson rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldAlert className="w-8 h-8 text-neon-crimson" />
                </div>
                <div>
                  <h2 className="text-2xl font-mono uppercase italic font-black">Restricted Access</h2>
                  <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mt-2">Enter Commander Protocol PIN</p>
                </div>
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <input
                    autoFocus
                    type="password"
                    value={adminPin}
                    onChange={(e) => setAdminPin(e.target.value)}
                    placeholder="PROTOCOL_KEY"
                    className="w-full bg-midnight border border-glass-border rounded-md px-4 py-3 text-center font-mono text-xl tracking-[0.5em] focus:outline-none focus:border-neon-crimson"
                  />
                  <NeonButton type="submit" variant="crimson" className="w-full py-4!">
                    Initialize Session
                  </NeonButton>
                  <p className="text-[9px] font-mono text-gray-700 uppercase">Default Dev Pin: 1234</p>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              <div className="flex gap-4 border-b border-glass-border">
                <button 
                  onClick={() => setMode('admin_teams')}
                  className={`pb-4 px-2 font-mono text-xs uppercase tracking-[0.2em] transition-all relative ${mode === 'admin_teams' ? 'text-neon-gold' : 'text-gray-600 hover:text-gray-400'}`}
                >
                  Squad Database
                  {mode === 'admin_teams' && <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-neon-gold" />}
                </button>
                <button 
                  onClick={() => setMode('admin_scores')}
                  className={`pb-4 px-2 font-mono text-xs uppercase tracking-[0.2em] transition-all relative ${mode === 'admin_scores' ? 'text-neon-gold' : 'text-gray-600 hover:text-gray-400'}`}
                >
                  Battlefront Records
                  {mode === 'admin_scores' && <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-neon-gold" />}
                </button>
              </div>

              {mode === 'admin_teams' ? <TeamManagement /> : <MatchGrid />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="pt-20 pb-8 text-center border-t border-glass-border opacity-20 hover:opacity-100 transition-opacity">
        <p className="font-mono text-[10px] uppercase tracking-[0.5em]">Battlefield Operations Interface &copy; 2024</p>
      </footer>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-md font-mono text-xs uppercase tracking-wider transition-all ${
        active 
          ? 'bg-white/10 text-white shadow-inner' 
          : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
      }`}
    >
      {icon}
      <span>{label}</span>
      {active && <motion.div layoutId="dot" className="w-1 h-1 rounded-full bg-neon-gold" />}
    </button>
  );
}

