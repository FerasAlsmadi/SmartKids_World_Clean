import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface KidProfile {
  id: string;
  name: string;
  age: number;
  avatar_color: string;
  created_at: string;
}

export interface GameScore {
  id: string;
  kid_id: string;
  game_type: 'math_quiz' | 'memory_cards' | 'spelling';
  score: number;
  completed_at: string;
}

export interface StoryHistory {
  id: string;
  kid_id: string;
  prompt: string;
  story_text: string;
  created_at: string;
}
