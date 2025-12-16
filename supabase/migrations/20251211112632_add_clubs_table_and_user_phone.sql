/*
  # Add clubs table and user phone field

  1. New Tables
    - `clubs`
      - `id` (uuid, primary key)
      - `admin_id` (uuid, foreign key to users)
      - `name` (text, not null)
      - `sport_type` (text, not null)
      - `year_founded` (integer, not null)
      - `league` (text, not null)
      - `country` (text, not null)
      - `logo_url` (text)
      - `description` (text)
      - `is_active` (boolean, default true)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Changes
    - Add `phone` field to `users` table

  3. Security
    - Enable RLS on `clubs` table
    - Add policies for club administrators to manage their clubs
*/

-- Add phone field to users table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'users' AND column_name = 'phone'
  ) THEN
    ALTER TABLE users ADD COLUMN phone text;
  END IF;
END $$;

-- Create clubs table
CREATE TABLE IF NOT EXISTS clubs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id uuid REFERENCES users(id) ON DELETE CASCADE,
  name text NOT NULL,
  sport_type text NOT NULL,
  year_founded integer NOT NULL,
  league text NOT NULL,
  country text NOT NULL,
  logo_url text,
  description text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_clubs_admin ON clubs(admin_id);
CREATE INDEX IF NOT EXISTS idx_clubs_sport_type ON clubs(sport_type);

-- Enable Row Level Security
ALTER TABLE clubs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for clubs table
CREATE POLICY "Club admins can view their own clubs"
  ON clubs FOR SELECT
  TO authenticated
  USING (admin_id = auth.uid());

CREATE POLICY "Club admins can update their clubs"
  ON clubs FOR UPDATE
  TO authenticated
  USING (admin_id = auth.uid())
  WITH CHECK (admin_id = auth.uid());

CREATE POLICY "Club admins can insert clubs"
  ON clubs FOR INSERT
  TO authenticated
  WITH CHECK (admin_id = auth.uid());

CREATE POLICY "Club admins can delete their clubs"
  ON clubs FOR DELETE
  TO authenticated
  USING (admin_id = auth.uid());

CREATE POLICY "Anyone can view active clubs"
  ON clubs FOR SELECT
  TO authenticated
  USING (is_active = true);
