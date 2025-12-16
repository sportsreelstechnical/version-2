/*
  # Sports Reels Platform - Core Database Schema

  1. New Tables
    - `users`
      - `id` (uuid, primary key)
      - `email` (text, unique, not null)
      - `password_hash` (text, not null)
      - `role` (text, not null) - super_admin, team_manager, scout, player, moderator
      - `name` (text, not null)
      - `created_at` (timestamptz)
      - `last_login` (timestamptz)
      - `avatar_url` (text)
      - `is_active` (boolean)
    
    - `teams`
      - `id` (uuid, primary key)
      - `manager_id` (uuid, foreign key to users)
      - `name` (text, not null)
      - `sport` (text, not null)
      - `country` (text)
      - `founded_year` (integer)
      - `leagues` (jsonb) - array of league names
      - `verified` (boolean)
      - `profile_completion` (integer) - 0-100 percentage
      - `logo_url` (text)
      - `description` (text)
      - `created_at` (timestamptz)
    
    - `players`
      - `id` (uuid, primary key)
      - `team_id` (uuid, foreign key to teams)
      - `user_id` (uuid, foreign key to users, nullable)
      - `first_name` (text, not null)
      - `last_name` (text, not null)
      - `date_of_birth` (date)
      - `nationality` (text)
      - `position` (text, not null)
      - `jersey_number` (integer)
      - `height` (decimal) - in cm
      - `weight` (decimal) - in kg
      - `preferred_foot` (text)
      - `status` (text) - active, injured, suspended, transferred
      - `contract_start` (date)
      - `contract_end` (date)
      - `market_value` (decimal)
      - `bio` (text)
      - `photo_url` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `videos`
      - `id` (uuid, primary key)
      - `team_id` (uuid, foreign key to teams)
      - `uploader_id` (uuid, foreign key to users)
      - `title` (text, not null)
      - `type` (text) - match, training, highlight
      - `file_url` (text, not null)
      - `thumbnail_url` (text)
      - `duration` (integer) - in seconds
      - `match_date` (date)
      - `opponent` (text)
      - `metadata` (jsonb) - additional video information
      - `processing_status` (text) - uploaded, processing, completed, failed
      - `created_at` (timestamptz)
    
    - `video_tags`
      - `id` (uuid, primary key)
      - `video_id` (uuid, foreign key to videos)
      - `player_id` (uuid, foreign key to players)
      - `event_type` (text) - goal, assist, shot, pass, tackle, etc.
      - `timestamp_start` (integer) - in seconds
      - `timestamp_end` (integer) - in seconds
      - `bbox_coordinates` (jsonb) - bounding box for player tracking
      - `notes` (text)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for role-based access control
*/

-- Create enum types
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('super_admin', 'team_manager', 'scout', 'player', 'moderator');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE player_status AS ENUM ('active', 'injured', 'suspended', 'transferred');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE video_type AS ENUM ('match', 'training', 'highlight');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE processing_status AS ENUM ('uploaded', 'processing', 'completed', 'failed');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  role user_role NOT NULL DEFAULT 'player',
  name text NOT NULL,
  created_at timestamptz DEFAULT now(),
  last_login timestamptz,
  avatar_url text,
  is_active boolean DEFAULT true
);

-- Teams table
CREATE TABLE IF NOT EXISTS teams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  manager_id uuid REFERENCES users(id) ON DELETE SET NULL,
  name text NOT NULL,
  sport text NOT NULL,
  country text,
  founded_year integer,
  leagues jsonb DEFAULT '[]'::jsonb,
  verified boolean DEFAULT false,
  profile_completion integer DEFAULT 0,
  logo_url text,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Players table
CREATE TABLE IF NOT EXISTS players (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid REFERENCES teams(id) ON DELETE CASCADE,
  user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  date_of_birth date,
  nationality text,
  position text NOT NULL,
  jersey_number integer,
  height decimal(5,2),
  weight decimal(5,2),
  preferred_foot text,
  status player_status DEFAULT 'active',
  contract_start date,
  contract_end date,
  market_value decimal(12,2),
  bio text,
  photo_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Videos table
CREATE TABLE IF NOT EXISTS videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid REFERENCES teams(id) ON DELETE CASCADE,
  uploader_id uuid REFERENCES users(id) ON DELETE SET NULL,
  title text NOT NULL,
  type video_type DEFAULT 'match',
  file_url text NOT NULL,
  thumbnail_url text,
  duration integer,
  match_date date,
  opponent text,
  metadata jsonb DEFAULT '{}'::jsonb,
  processing_status processing_status DEFAULT 'uploaded',
  created_at timestamptz DEFAULT now()
);

-- Video tags table
CREATE TABLE IF NOT EXISTS video_tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid REFERENCES videos(id) ON DELETE CASCADE,
  player_id uuid REFERENCES players(id) ON DELETE CASCADE,
  event_type text,
  timestamp_start integer NOT NULL,
  timestamp_end integer,
  bbox_coordinates jsonb,
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_teams_manager ON teams(manager_id);
CREATE INDEX IF NOT EXISTS idx_players_team ON players(team_id);
CREATE INDEX IF NOT EXISTS idx_players_user ON players(user_id);
CREATE INDEX IF NOT EXISTS idx_videos_team ON videos(team_id);
CREATE INDEX IF NOT EXISTS idx_video_tags_video ON video_tags(video_id);
CREATE INDEX IF NOT EXISTS idx_video_tags_player ON video_tags(player_id);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_tags ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view their own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id OR role = 'super_admin');

CREATE POLICY "Users can update their own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Super admins can view all users"
  ON users FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid() AND users.role = 'super_admin'
    )
  );

-- RLS Policies for teams table
CREATE POLICY "Anyone can view verified teams"
  ON teams FOR SELECT
  TO authenticated
  USING (verified = true OR manager_id = auth.uid());

CREATE POLICY "Team managers can update their teams"
  ON teams FOR UPDATE
  TO authenticated
  USING (manager_id = auth.uid())
  WITH CHECK (manager_id = auth.uid());

CREATE POLICY "Team managers can create teams"
  ON teams FOR INSERT
  TO authenticated
  WITH CHECK (manager_id = auth.uid());

-- RLS Policies for players table
CREATE POLICY "Authenticated users can view players"
  ON players FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Team managers can manage their players"
  ON players FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM teams
      WHERE teams.id = players.team_id AND teams.manager_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM teams
      WHERE teams.id = players.team_id AND teams.manager_id = auth.uid()
    )
  );

-- RLS Policies for videos table
CREATE POLICY "Authenticated users can view videos"
  ON videos FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Team managers can manage their videos"
  ON videos FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM teams
      WHERE teams.id = videos.team_id AND teams.manager_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM teams
      WHERE teams.id = videos.team_id AND teams.manager_id = auth.uid()
    )
  );

-- RLS Policies for video_tags table
CREATE POLICY "Authenticated users can view video tags"
  ON video_tags FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Team managers can manage video tags"
  ON video_tags FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM videos v
      JOIN teams t ON t.id = v.team_id
      WHERE v.id = video_tags.video_id AND t.manager_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM videos v
      JOIN teams t ON t.id = v.team_id
      WHERE v.id = video_tags.video_id AND t.manager_id = auth.uid()
    )
  );