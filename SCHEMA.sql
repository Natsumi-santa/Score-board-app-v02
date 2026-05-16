-- SQL Script for Supabase Table Setup

-- 1. Teams Table
CREATE TABLE teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  logo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Match Scores Table
CREATE TABLE match_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_number INT NOT NULL CHECK (match_number >= 1 AND match_number <= 6),
  team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  kills INT NOT NULL CHECK (kills >= 0 AND kills <= 50),
  placement INT NOT NULL CHECK (placement >= 1 AND placement <= 12),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Prevent duplicate placements per match
  UNIQUE (match_number, placement),
  -- Prevent duplicate team entries per match
  UNIQUE (match_number, team_id)
);

-- 3. Row Level Security (RLS)
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_scores ENABLE ROW LEVEL SECURITY;

-- 4. Policies for Teams
-- Public View
CREATE POLICY "Teams are viewable by everyone" 
ON teams FOR SELECT 
USING (true);

-- Admin CRUD (requires authentication)
CREATE POLICY "Teams are manageable by admins" 
ON teams FOR ALL 
USING (auth.role() = 'authenticated');

-- 5. Policies for Match Scores
-- Public View
CREATE POLICY "Scores are viewable by everyone" 
ON match_scores FOR SELECT 
USING (true);

-- Admin CRUD (requires authentication)
CREATE POLICY "Scores are manageable by admins" 
ON match_scores FOR ALL 
USING (auth.role() = 'authenticated');

-- 6. Real-time Setup
-- Enable real-time for these tables
ALTER PUBLICATION supabase_realtime ADD TABLE teams;
ALTER PUBLICATION supabase_realtime ADD TABLE match_scores;
