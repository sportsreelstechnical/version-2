/*
  # Create scout profiles table

  1. New Tables
    - `scout_profiles`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to users, unique)
      - `organization` (text) - Scout's organization/agency name
      - `specialization` (text) - Sport or position specialization
      - `years_experience` (integer) - Years of scouting experience
      - `regions` (jsonb) - Geographic regions they scout (array of country codes)
      - `bio` (text) - Professional bio
      - `certifications` (jsonb) - Professional certifications (array)
      - `verified` (boolean) - Whether the scout is verified
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `scout_profiles` table
    - Add policies for scouts to manage their own profiles
    - Allow authenticated users to view verified scout profiles
*/

-- Create scout_profiles table
CREATE TABLE IF NOT EXISTS scout_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  organization text,
  specialization text,
  years_experience integer DEFAULT 0,
  regions jsonb DEFAULT '[]'::jsonb,
  bio text,
  certifications jsonb DEFAULT '[]'::jsonb,
  verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_scout_profiles_user ON scout_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_scout_profiles_specialization ON scout_profiles(specialization);
CREATE INDEX IF NOT EXISTS idx_scout_profiles_verified ON scout_profiles(verified);

-- Enable Row Level Security
ALTER TABLE scout_profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies for scout_profiles table
CREATE POLICY "Scouts can view their own profile"
  ON scout_profiles FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Scouts can update their own profile"
  ON scout_profiles FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Scouts can insert their own profile"
  ON scout_profiles FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Anyone can view verified scout profiles"
  ON scout_profiles FOR SELECT
  TO authenticated
  USING (verified = true);