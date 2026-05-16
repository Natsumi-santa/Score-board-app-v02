import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { type Team } from '../types';

export function useTeams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTeams = async () => {
    try {
      const { data, error } = await supabase
        .from('teams')
        .select('*')
        .order('name');
      
      if (error) throw error;
      setTeams(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();

    const channel = supabase
      .channel('teams-all')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'teams' }, () => {
        fetchTeams();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const addTeam = async (name: string, logoUrl: string | null) => {
    const { error } = await supabase
      .from('teams')
      .insert([{ name, logo_url: logoUrl }]);
    if (error) throw error;
  };

  const updateTeam = async (id: string, name: string, logoUrl: string | null) => {
    const { error } = await supabase
      .from('teams')
      .update({ name, logo_url: logoUrl })
      .eq('id', id);
    if (error) throw error;
  };

  const deleteTeam = async (id: string) => {
    const { error } = await supabase
      .from('teams')
      .delete()
      .eq('id', id);
    if (error) throw error;
  };

  return { teams, loading, error, addTeam, updateTeam, deleteTeam, refresh: fetchTeams };
}

export function useMatchScores(matchNumber?: number) {
  const [scores, setScores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchScores = async () => {
    let query = supabase
      .from('match_scores')
      .select('*');
    
    if (matchNumber) {
      query = query.eq('match_number', matchNumber);
    }

    const { data, error } = await query;
    if (error) console.error(error);
    else setScores(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchScores();

    const channel = supabase
      .channel(`scores-${matchNumber || 'all'}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'match_scores' }, () => {
        fetchScores();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [matchNumber]);

  const saveScore = async (matchNum: number, teamId: string, kills: number, placement: number) => {
    // We use upsert because the unique constraint (match_number, team_id) handles the logic
    const { error } = await supabase
      .from('match_scores')
      .upsert({
        match_number: matchNum,
        team_id: teamId,
        kills,
        placement
      }, { onConflict: 'match_number,team_id' });
    
    if (error) throw error;
  };

  return { scores, loading, saveScore, refresh: fetchScores };
}
