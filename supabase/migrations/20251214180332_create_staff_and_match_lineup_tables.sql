/*
  # Create Staff Management and Match Lineup Tables

  ## New Tables
  1. `staff`
    - `id` (uuid, primary key)
    - `user_id` (uuid, foreign key to users) - optional, for staff with accounts
    - `club_id` (uuid, foreign key to clubs)
    - `first_name` (text, not null)
    - `last_name` (text, not null)
    - `role` (text, not null) - e.g., 'coach', 'assistant_coach', 'physio', 'analyst'
    - `email` (text)
    - `phone` (text)
    - `date_of_birth` (date)
    - `nationality` (text)
    - `hire_date` (date)
    - `status` (text) - 'active', 'inactive'
    - `photo_url` (text)
    - `bio` (text)
    - `created_at` (timestamptz)
    - `updated_at` (timestamptz)

  2. `match_lineups`
    - `id` (uuid, primary key)
    - `match_id` (uuid, foreign key to videos/matches)
    - `formation` (text, not null) - e.g., '4-4-2', '3-5-2'
    - `status` (text) - 'draft', 'finalized'
    - `created_by` (uuid, foreign key to users)
    - `created_at` (timestamptz)
    - `updated_at` (timestamptz)

  3. `lineup_players`
    - `id` (uuid, primary key)
    - `lineup_id` (uuid, foreign key to match_lineups)
    - `player_id` (uuid, foreign key to players)
    - `position` (text, not null) - 'goalkeeper', 'defender', 'midfielder', 'forward'
    - `position_number` (integer) - position on field (1-11 for starting, 12+ for subs)
    - `is_substitute` (boolean, default false)
    - `field_x` (decimal) - x coordinate on field visualization
    - `field_y` (decimal) - y coordinate on field visualization
    - `created_at` (timestamptz)

  4. `lineup_notifications`
    - `id` (uuid, primary key)
    - `lineup_id` (uuid, foreign key to match_lineups)
    - `player_id` (uuid, foreign key to players)
    - `sent_at` (timestamptz)
    - `read_at` (timestamptz)
    - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Add appropriate policies for team managers and staff
*/

-- Create staff table
CREATE TABLE IF NOT EXISTS staff (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  club_id uuid REFERENCES clubs(id) ON DELETE CASCADE,
  first_name text NOT NULL,
  last_name text NOT NULL,
  role text NOT NULL,
  email text,
  phone text,
  date_of_birth date,
  nationality text,
  hire_date date,
  status text DEFAULT 'active',
  photo_url text,
  bio text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create match_lineups table
CREATE TABLE IF NOT EXISTS match_lineups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id uuid REFERENCES videos(id) ON DELETE CASCADE,
  formation text NOT NULL,
  status text DEFAULT 'draft',
  created_by uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create lineup_players table
CREATE TABLE IF NOT EXISTS lineup_players (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lineup_id uuid REFERENCES match_lineups(id) ON DELETE CASCADE,
  player_id uuid REFERENCES players(id) ON DELETE CASCADE,
  position text NOT NULL,
  position_number integer NOT NULL,
  is_substitute boolean DEFAULT false,
  field_x decimal(5,2),
  field_y decimal(5,2),
  created_at timestamptz DEFAULT now()
);

-- Create lineup_notifications table
CREATE TABLE IF NOT EXISTS lineup_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lineup_id uuid REFERENCES match_lineups(id) ON DELETE CASCADE,
  player_id uuid REFERENCES players(id) ON DELETE CASCADE,
  sent_at timestamptz DEFAULT now(),
  read_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_staff_club ON staff(club_id);
CREATE INDEX IF NOT EXISTS idx_staff_user ON staff(user_id);
CREATE INDEX IF NOT EXISTS idx_match_lineups_match ON match_lineups(match_id);
CREATE INDEX IF NOT EXISTS idx_lineup_players_lineup ON lineup_players(lineup_id);
CREATE INDEX IF NOT EXISTS idx_lineup_players_player ON lineup_players(player_id);
CREATE INDEX IF NOT EXISTS idx_lineup_notifications_player ON lineup_notifications(player_id);

-- Enable RLS
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_lineups ENABLE ROW LEVEL SECURITY;
ALTER TABLE lineup_players ENABLE ROW LEVEL SECURITY;
ALTER TABLE lineup_notifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for staff table
CREATE POLICY "Team managers can view staff"
  ON staff FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'team_manager'
    )
  );

CREATE POLICY "Team managers can insert staff"
  ON staff FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'team_manager'
    )
  );

CREATE POLICY "Team managers can update staff"
  ON staff FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'team_manager'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'team_manager'
    )
  );

CREATE POLICY "Team managers can delete staff"
  ON staff FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'team_manager'
    )
  );

-- RLS Policies for match_lineups table
CREATE POLICY "Authenticated users can view lineups"
  ON match_lineups FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Team managers can manage lineups"
  ON match_lineups FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'team_manager'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'team_manager'
    )
  );

-- RLS Policies for lineup_players table
CREATE POLICY "Authenticated users can view lineup players"
  ON lineup_players FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Team managers can manage lineup players"
  ON lineup_players FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'team_manager'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'team_manager'
    )
  );

-- RLS Policies for lineup_notifications table
CREATE POLICY "Players can view their notifications"
  ON lineup_notifications FOR SELECT
  TO authenticated
  USING (player_id IN (
    SELECT id FROM players WHERE user_id = auth.uid()
  ));

CREATE POLICY "Team managers can manage notifications"
  ON lineup_notifications FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'team_manager'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'team_manager'
    )
  );
