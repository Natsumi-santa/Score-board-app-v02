import { useState } from 'react';
import type { FormEvent } from 'react';
import { Plus, Trash2, Edit2, X, Check } from 'lucide-react';
import { useTeams } from '../hooks/useData';
import GamerCard from './GamerCard';
import NeonButton from './NeonButton';
import TeamLogo from './TeamLogo';

export default function TeamManagement() {
  const { teams, addTeam, updateTeam, deleteTeam, loading } = useTeams();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', logoUrl: '' });
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      if (editingId) {
        await updateTeam(editingId, formData.name, formData.logoUrl || null);
      } else {
        if (teams.length >= 12) {
          throw new Error("Maximum 12 teams allowed.");
        }
        await addTeam(formData.name, formData.logoUrl || null);
      }
      resetForm();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', logoUrl: '' });
    setEditingId(null);
    setIsAdding(false);
  };

  const handleEdit = (team: any) => {
    setFormData({ name: team.name, logoUrl: team.logo_url || '' });
    setEditingId(team.id);
    setIsAdding(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-mono uppercase tracking-tighter">Team Roster ({teams.length}/12)</h2>
        {!isAdding && teams.length < 12 && (
          <NeonButton onClick={() => setIsAdding(true)} variant="gold">
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Team
            </div>
          </NeonButton>
        )}
      </div>

      {isAdding && (
        <GamerCard title={editingId ? "Update Team" : "Register Team"} variant="gold">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs uppercase text-gray-500 font-mono">Team Name</label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter team name..."
                  className="w-full bg-midnight border border-glass-border rounded-md px-4 py-2 focus:outline-none focus:border-neon-gold"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs uppercase text-gray-500 font-mono">Logo URL (Optional)</label>
                <input
                  type="url"
                  value={formData.logoUrl}
                  onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-midnight border border-glass-border rounded-md px-4 py-2 focus:outline-none focus:border-neon-gold"
                />
              </div>
            </div>
            {error && <p className="text-neon-crimson text-xs font-mono">{error}</p>}
            <div className="flex gap-2">
              <NeonButton type="submit" variant="gold" className="flex-1">
                <div className="flex items-center justify-center gap-2">
                  <Check className="w-4 h-4" />
                  {editingId ? 'Save Changes' : 'Confirm Entry'}
                </div>
              </NeonButton>
              <NeonButton variant="ghost" onClick={resetForm}>
                <X className="w-4 h-4" />
              </NeonButton>
            </div>
          </form>
        </GamerCard>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {teams.map((team) => (
          <div key={team.id} className="relative group">
            <GamerCard>
              <div className="flex items-center gap-4">
                <TeamLogo url={team.logo_url} name={team.name} />
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-sm font-bold truncate">{team.name}</p>
                  <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEdit(team)} className="text-gray-500 hover:text-neon-gold">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteTeam(team.id)} className="text-gray-500 hover:text-neon-crimson">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </GamerCard>
          </div>
        ))}
        {teams.length === 0 && !loading && (
          <div className="col-span-full py-12 text-center text-gray-600 font-mono">
            No teams registered in the database.
          </div>
        )}
      </div>
    </div>
  );
}
