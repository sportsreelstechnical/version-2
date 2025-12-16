/*
  # Fix Users Table RLS Circular Reference
  
  1. Problem
    - The "Super admins can view all users" policy creates a circular reference
    - It queries the users table from within a policy on the users table
    - This causes permission errors when loading user profiles after login
    
  2. Solution
    - Drop the problematic circular policy
    - Simplify the first policy to only allow users to view their own profile
    - Super admins will still be able to view their own profile
    - Future: Use a separate admin_roles table if super admin needs to view all users
    
  3. Security
    - Users can only read their own profile (auth.uid() = id)
    - Users can only update their own profile
    - Users can insert their own profile during signup
*/

-- Drop the problematic circular policy
DROP POLICY IF EXISTS "Super admins can view all users" ON users;

-- Drop and recreate the main SELECT policy with simplified logic
DROP POLICY IF EXISTS "Users can view their own profile" ON users;

CREATE POLICY "Users can view their own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);