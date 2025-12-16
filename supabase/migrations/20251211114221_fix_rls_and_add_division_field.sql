/*
  # Fix RLS Policy and Add Division Field

  1. Changes
    - Add `division` field to `clubs` table
    - Add INSERT policy to `users` table to allow user creation during signup
    
  2. Security
    - Add policy allowing authenticated users to insert their own records in users table
    - This fixes the "new row violates row-level security policy" error during signup

  ## Root Cause of RLS Error
  
  The users table had SELECT and UPDATE policies but no INSERT policy. When Supabase Auth 
  creates a new user via signUp(), it authenticates the user, but then our application code 
  couldn't insert into the custom users table because there was no policy allowing inserts.
  
  ## Solution
  
  Add an INSERT policy that allows authenticated users to create their own user record,
  where the record's ID matches their auth.uid().
*/

-- Add division field to clubs table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'clubs' AND column_name = 'division'
  ) THEN
    ALTER TABLE clubs ADD COLUMN division text;
  END IF;
END $$;

-- Add INSERT policy for users table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' 
    AND tablename = 'users' 
    AND policyname = 'Users can insert their own profile during signup'
  ) THEN
    CREATE POLICY "Users can insert their own profile during signup"
      ON users FOR INSERT
      TO authenticated
      WITH CHECK (auth.uid() = id);
  END IF;
END $$;
