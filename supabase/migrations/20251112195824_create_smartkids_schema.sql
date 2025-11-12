-- SmartKids World Database Schema
-- Creates tables to track children's learning progress, game scores, and story generation history

-- Kids Profiles Table
CREATE TABLE IF NOT EXISTS kids_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) <= 50),
  age integer NOT NULL CHECK (age >= 6 AND age <= 12),
  avatar_color text DEFAULT '#FF6B6B',
  created_at timestamptz DEFAULT now()
);

-- Game Scores Table
CREATE TABLE IF NOT EXISTS game_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kid_id uuid REFERENCES kids_profiles(id) ON DELETE CASCADE,
  game_type text NOT NULL CHECK (game_type IN ('math_quiz', 'memory_cards', 'spelling')),
  score integer DEFAULT 0,
  completed_at timestamptz DEFAULT now()
);

-- Story History Table
CREATE TABLE IF NOT EXISTS story_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kid_id uuid REFERENCES kids_profiles(id) ON DELETE CASCADE,
  prompt text NOT NULL,
  story_text text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE kids_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE story_history ENABLE ROW LEVEL SECURITY;

-- Create public access policies for demo purposes
CREATE POLICY "Public can view all profiles"
  ON kids_profiles FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can create profiles"
  ON kids_profiles FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Public can view all scores"
  ON game_scores FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can insert scores"
  ON game_scores FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Public can view all stories"
  ON story_history FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can create stories"
  ON story_history FOR INSERT
  TO anon
  WITH CHECK (true);