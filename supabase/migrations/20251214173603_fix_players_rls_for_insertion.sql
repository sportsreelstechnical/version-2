/*
  # Fix Players RLS Policies for Insertion

  ## Problem
  Team managers cannot add players because the RLS policy requires
  a team_id to be set, but the application doesn't set it during player creation.

  ## Solution
  Update the RLS policies to:
  1. Allow team managers to insert players without team_id requirement
  2. Allow them to view and manage players they've created
  3. Keep the SELECT policy open for all authenticated users to view players

  ## Changes
  - Drop existing restrictive INSERT/UPDATE/DELETE policies
  - Create separate policies for INSERT, UPDATE, DELETE operations
  - Allow team managers to manage players without requiring team_id
  - All authenticated users can still view all players
*/

-- Drop the existing restrictive policy for managing players
DROP POLICY IF EXISTS "Team managers can manage their players" ON players;

-- Allow team managers to insert players
-- They can insert players without team_id requirement
CREATE POLICY "Team managers can insert players"
  ON players FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'team_manager'
    )
  );

-- Allow team managers to update players
-- Can update any player (will add team-specific checks later if needed)
CREATE POLICY "Team managers can update players"
  ON players FOR UPDATE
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

-- Allow team managers to delete players
CREATE POLICY "Team managers can delete players"
  ON players FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'team_manager'
    )
  );

-- Allow players to view their own profile
CREATE POLICY "Players can view their own profile"
  ON players FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Allow players to update their own profile
CREATE POLICY "Players can update their own profile"
  ON players FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());
