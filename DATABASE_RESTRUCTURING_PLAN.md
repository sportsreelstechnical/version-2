# Database Restructuring Plan
## Sports Platform User Hierarchy System

## 1. Schema Changes Summary

### Changes to `users` table
- Remove `password_hash` field (handled by Supabase Auth)
- Change `role` enum values to: `'scout'`, `'club_admin'`, `'player'`, `'super_admin'`, `'moderator'`
- Add `created_by` uuid FK field to track who created the user
- Add constraint: players can only be created by club_admins

### Changes to `clubs` table
- Rename `admin_id` to `club_admin_id` for clarity
- Add UNIQUE constraint on `club_admin_id` (one admin = one club)
- Replace `teams` table references with `clubs`

### Changes to `players` table
- Rename `team_id` to `club_id`
- Make `user_id` NOT NULL (mandatory user account)
- Make `club_id` NOT NULL (mandatory club ownership)
- Add UNIQUE constraint on `user_id` (one user = one player profile)
- Add UNIQUE constraint on `(club_id, jersey_number)`
- Add CHECK constraint to ensure user.role = 'player'
- Add FK to clubs table

### Deprecate `teams` table
- Consolidate all functionality into `clubs` table
- Migrate existing data from `teams` to `clubs`
- Update all foreign key references

---

## 2. User Type Specifications

### 2.1 Scouts
**Registration:** Self-registration via public signup form
**Authentication:** Supabase Auth (email/password)
**Database Flow:**
1. Create auth.users record (Supabase)
2. Create users profile record with role='scout'
3. Create tokens_wallet record (10 tokens default)

**Capabilities:**
- Browse players and transfer listings
- Create shortlists
- Contact clubs via messaging
- View analytics and videos

---

### 2.2 Club Admins
**Registration:** Self-registration via public signup form
**Authentication:** Supabase Auth (email/password)
**Database Flow:**
1. Create auth.users record (Supabase)
2. Create users profile record with role='club_admin'
3. Create clubs record with admin_id reference
4. Create tokens_wallet record

**Capabilities:**
- Manage club profile
- **Create player accounts** (exclusive capability)
- Manage player roster
- Upload videos
- Create transfer listings
- Respond to scout inquiries

---

### 2.3 Players
**Registration:** CANNOT self-register
**Creation:** Only by their club admin
**Authentication:** Auto-generated credentials sent to player
**Database Flow:**
1. Club admin initiates player creation
2. System generates random secure password
3. Create auth.users record with generated credentials
4. Create users profile record with role='player', created_by=club_admin_id
5. Create players profile record with club_id and user_id
6. Send email with login credentials to player

**Capabilities:**
- View own dashboard
- View own performance stats
- View scout interest
- Update own bio and photo
- Cannot view other players' private data

---

## 3. SQL Migration Scripts

### Migration 1: Add created_by tracking

```sql
/*
  # Add User Creation Tracking

  1. Changes
    - Add `created_by` field to users table to track who created each user
    - This enables enforcement of "clubs create players" rule

  2. Security
    - Update RLS policies to check creator relationships
*/

-- Add created_by field to users table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'users' AND column_name = 'created_by'
  ) THEN
    ALTER TABLE users ADD COLUMN created_by uuid REFERENCES users(id) ON DELETE SET NULL;
  END IF;
END $$;

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_users_created_by ON users(created_by);

-- Add check constraint: players must be created by club_admins
ALTER TABLE users DROP CONSTRAINT IF EXISTS check_player_creator;
ALTER TABLE users ADD CONSTRAINT check_player_creator
  CHECK (
    role != 'player' OR
    (role = 'player' AND created_by IS NOT NULL)
  );
```

### Migration 2: Consolidate teams into clubs

```sql
/*
  # Consolidate Teams into Clubs

  1. Changes
    - Migrate data from teams table to clubs table
    - Update all foreign key references
    - Drop teams table

  2. Data Migration
    - Copy team data to clubs with proper field mapping
    - Update players.team_id to players.club_id
*/

-- Add club_id to players table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'players' AND column_name = 'club_id'
  ) THEN
    ALTER TABLE players ADD COLUMN club_id uuid REFERENCES clubs(id) ON DELETE CASCADE;
  END IF;
END $$;

-- Migrate data from teams to clubs (if teams table has data)
INSERT INTO clubs (id, admin_id, name, sport_type, country, year_founded, league, logo_url, description, is_active, created_at)
SELECT
  t.id,
  t.manager_id,
  t.name,
  t.sport,
  t.country,
  COALESCE(t.founded_year, 2000),
  COALESCE((t.leagues->>0), 'Unknown League'),
  t.logo_url,
  t.description,
  true,
  t.created_at
FROM teams t
WHERE NOT EXISTS (SELECT 1 FROM clubs c WHERE c.id = t.id)
ON CONFLICT (id) DO NOTHING;

-- Update players to reference clubs instead of teams
UPDATE players
SET club_id = team_id
WHERE club_id IS NULL AND team_id IS NOT NULL;

-- Make club_id NOT NULL after migration
ALTER TABLE players ALTER COLUMN club_id SET NOT NULL;

-- Create index
CREATE INDEX IF NOT EXISTS idx_players_club ON players(club_id);

-- Update videos table to reference clubs
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'videos' AND column_name = 'team_id'
  ) THEN
    ALTER TABLE videos RENAME COLUMN team_id TO club_id;
  END IF;
END $$;

-- Update transfer_listings table
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'transfer_listings' AND column_name = 'team_id'
  ) THEN
    ALTER TABLE transfer_listings RENAME COLUMN team_id TO club_id;
  END IF;
END $$;

-- Update message_threads table
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'message_threads' AND column_name = 'team_id'
  ) THEN
    ALTER TABLE message_threads RENAME COLUMN team_id TO club_id;
  END IF;
END $$;
```

### Migration 3: Enforce player-user relationship

```sql
/*
  # Enforce Player-User Mandatory Relationship

  1. Changes
    - Make players.user_id NOT NULL
    - Add unique constraint on players.user_id
    - Add check constraint to ensure user.role = 'player'
    - Add unique constraint on (club_id, jersey_number)

  2. Data Integrity
    - Ensure every player has a user account
    - Prevent duplicate player profiles for same user
*/

-- First, create user accounts for any players without them (data cleanup)
INSERT INTO users (id, email, name, role, is_active, created_at)
SELECT
  gen_random_uuid(),
  'player_' || p.id || '@temp.example.com',
  p.first_name || ' ' || p.last_name,
  'player',
  true,
  now()
FROM players p
WHERE p.user_id IS NULL
ON CONFLICT (email) DO NOTHING
RETURNING id;

-- Update players to have user_id (this is a one-time migration fix)
UPDATE players p
SET user_id = u.id
FROM users u
WHERE p.user_id IS NULL
  AND u.email = 'player_' || p.id || '@temp.example.com';

-- Now make user_id NOT NULL
ALTER TABLE players ALTER COLUMN user_id SET NOT NULL;

-- Add unique constraint on user_id (one user = one player profile)
ALTER TABLE players DROP CONSTRAINT IF EXISTS unique_player_user;
ALTER TABLE players ADD CONSTRAINT unique_player_user UNIQUE (user_id);

-- Add unique constraint on club_id + jersey_number
ALTER TABLE players DROP CONSTRAINT IF EXISTS unique_club_jersey;
ALTER TABLE players ADD CONSTRAINT unique_club_jersey UNIQUE (club_id, jersey_number);

-- Add check constraint to ensure linked user has 'player' role
ALTER TABLE players DROP CONSTRAINT IF EXISTS check_user_is_player;
ALTER TABLE players ADD CONSTRAINT check_user_is_player
  CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = players.user_id
      AND users.role = 'player'
    )
  );
```

### Migration 4: Update RLS policies for hierarchy

```sql
/*
  # Update RLS Policies for User Hierarchy

  1. Security Changes
    - Club admins can create players
    - Players can only be created with created_by = club_admin
    - Players can only view their own data
    - Club admins can view/edit their club's players

  2. Policy Updates
    - Update users table policies
    - Update players table policies
    - Update clubs table policies
*/

-- Drop existing policies that conflict
DROP POLICY IF EXISTS "Users can insert their own profile during signup" ON users;
DROP POLICY IF EXISTS "Team managers can manage their players" ON players;
DROP POLICY IF EXISTS "Authenticated users can view players" ON players;

-- Users table policies
CREATE POLICY "Scouts and club_admins can create their own profiles"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = id AND
    role IN ('scout', 'club_admin')
  );

CREATE POLICY "Club admins can create player accounts"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (
    role = 'player' AND
    created_by = auth.uid() AND
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role = 'club_admin'
    )
  );

CREATE POLICY "Users can view their own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Club admins can view their created players"
  ON users FOR SELECT
  TO authenticated
  USING (
    created_by = auth.uid() OR
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role IN ('super_admin', 'moderator')
    )
  );

-- Players table policies
CREATE POLICY "Players can view their own player profile"
  ON players FOR SELECT
  TO authenticated
  USING (
    user_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM clubs c
      JOIN users u ON u.id = c.admin_id
      WHERE c.id = players.club_id AND u.id = auth.uid()
    )
  );

CREATE POLICY "Club admins can create players for their club"
  ON players FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM clubs c
      JOIN users u ON u.id = c.admin_id
      WHERE c.id = players.club_id AND u.id = auth.uid()
    )
  );

CREATE POLICY "Club admins can update their club's players"
  ON players FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM clubs c
      JOIN users u ON u.id = c.admin_id
      WHERE c.id = players.club_id AND u.id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM clubs c
      JOIN users u ON u.id = c.admin_id
      WHERE c.id = players.club_id AND u.id = auth.uid()
    )
  );

CREATE POLICY "Club admins can delete their club's players"
  ON players FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM clubs c
      JOIN users u ON u.id = c.admin_id
      WHERE c.id = players.club_id AND u.id = auth.uid()
    )
  );

CREATE POLICY "Scouts can view all active players"
  ON players FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role = 'scout'
    )
  );

-- Clubs table policy update
DROP POLICY IF EXISTS "Club admins can view their own clubs" ON clubs;
DROP POLICY IF EXISTS "Anyone can view active clubs" ON clubs;

CREATE POLICY "Club admins can view their own club"
  ON clubs FOR SELECT
  TO authenticated
  USING (
    admin_id = auth.uid() OR
    is_active = true
  );
```

---

## 4. Authentication Flows

### 4.1 Scout Self-Registration Flow

```typescript
// Frontend: Scout signup
async function signUpScout(email: string, password: string, name: string, phone: string) {
  // Step 1: Create Supabase Auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) throw authError;

  // Step 2: Create user profile
  const { error: profileError } = await supabase
    .from('users')
    .insert({
      id: authData.user!.id,
      email,
      name,
      phone,
      role: 'scout',
      created_by: null, // Self-registered
      is_active: true,
    });

  if (profileError) throw profileError;

  // Step 3: Create token wallet
  const { error: walletError } = await supabase
    .from('tokens_wallets')
    .insert({
      owner_id: authData.user!.id,
      balance: 10.00,
    });

  if (walletError) throw walletError;

  return authData.user;
}
```

### 4.2 Club Admin Self-Registration Flow

```typescript
// Frontend: Club admin signup
async function signUpClubAdmin(
  email: string,
  password: string,
  name: string,
  phone: string,
  clubDetails: {
    name: string;
    sportType: string;
    yearFounded: number;
    league: string;
    country: string;
    division?: string;
  }
) {
  // Step 1: Create Supabase Auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) throw authError;

  // Step 2: Create user profile
  const { error: profileError } = await supabase
    .from('users')
    .insert({
      id: authData.user!.id,
      email,
      name,
      phone,
      role: 'club_admin',
      created_by: null, // Self-registered
      is_active: true,
    });

  if (profileError) throw profileError;

  // Step 3: Create club
  const { error: clubError } = await supabase
    .from('clubs')
    .insert({
      admin_id: authData.user!.id,
      name: clubDetails.name,
      sport_type: clubDetails.sportType,
      year_founded: clubDetails.yearFounded,
      league: clubDetails.league,
      division: clubDetails.division,
      country: clubDetails.country,
      is_active: true,
    });

  if (clubError) throw clubError;

  return authData.user;
}
```

### 4.3 Player Creation by Club Admin Flow

```typescript
// Frontend: Club admin creates player
async function createPlayer(
  clubAdminId: string,
  clubId: string,
  playerData: {
    firstName: string;
    lastName: string;
    email: string;
    dateOfBirth: string;
    position: string;
    jerseyNumber: number;
    nationality: string;
    // ... other player fields
  }
) {
  // Step 1: Generate secure random password
  const generatedPassword = generateSecurePassword(); // e.g., 16 char random string

  // Step 2: Create Supabase Auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: playerData.email,
    password: generatedPassword,
    options: {
      emailRedirectTo: `${window.location.origin}/player/first-login`,
    }
  });

  if (authError) throw authError;

  // Step 3: Create user profile
  const { error: profileError } = await supabase
    .from('users')
    .insert({
      id: authData.user!.id,
      email: playerData.email,
      name: `${playerData.firstName} ${playerData.lastName}`,
      role: 'player',
      created_by: clubAdminId,
      is_active: true,
    });

  if (profileError) throw profileError;

  // Step 4: Create player profile
  const { data: playerProfile, error: playerError } = await supabase
    .from('players')
    .insert({
      club_id: clubId,
      user_id: authData.user!.id,
      first_name: playerData.firstName,
      last_name: playerData.lastName,
      date_of_birth: playerData.dateOfBirth,
      position: playerData.position,
      jersey_number: playerData.jerseyNumber,
      nationality: playerData.nationality,
      status: 'active',
    })
    .select()
    .single();

  if (playerError) throw playerError;

  // Step 5: Send email with credentials via Edge Function
  await supabase.functions.invoke('send-player-credentials', {
    body: {
      email: playerData.email,
      password: generatedPassword,
      playerName: `${playerData.firstName} ${playerData.lastName}`,
      clubName: 'Your Club Name',
    }
  });

  return playerProfile;
}

// Utility function for secure password generation
function generateSecurePassword(): string {
  const length = 16;
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
  let password = '';
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);

  for (let i = 0; i < length; i++) {
    password += charset[array[i] % charset.length];
  }

  return password;
}
```

---

## 5. Access Control Specifications

### 5.1 Dashboard Access Matrix

| User Role    | Can Access | Can View | Can Create | Can Edit | Can Delete |
|-------------|-----------|----------|------------|----------|------------|
| **Scout** | Scout Dashboard | All players, Transfer listings, Own shortlists | Shortlists, Messages | Own profile, Own shortlists | Own shortlists |
| **Club Admin** | Club Dashboard | Own club, Own players, Own videos, Own listings | Players, Videos, Listings | Own club, Own players, Own videos | Own players, Own videos, Own listings |
| **Player** | Player Dashboard | Own profile, Own stats, Own videos, Scout interest | Nothing | Own profile (limited fields) | Nothing |
| **Super Admin** | Admin Dashboard | Everything | Everything | Everything | Everything |
| **Moderator** | Moderator Dashboard | All messages, All users | Moderation actions | User status, Message flags | Flagged content |

### 5.2 Player Dashboard Restrictions

```sql
-- Player can only view their own data
CREATE POLICY "Players can view own dashboard data"
  ON players FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Player can update limited fields only
CREATE POLICY "Players can update own bio and photo"
  ON players FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (
    user_id = auth.uid() AND
    -- Only allow updates to these specific fields
    (bio IS DISTINCT FROM OLD.bio OR
     photo_url IS DISTINCT FROM OLD.photo_url)
  );

-- Players cannot view other players' private data
CREATE FUNCTION check_player_visibility(player_id uuid, viewer_id uuid)
RETURNS boolean AS $$
BEGIN
  RETURN (
    player_id = viewer_id OR
    EXISTS (SELECT 1 FROM users WHERE id = viewer_id AND role IN ('scout', 'club_admin', 'super_admin'))
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

### 5.3 Club Admin Player Management

```typescript
// Club admin can only manage players from their club
async function getClubPlayers(clubAdminId: string) {
  const { data, error } = await supabase
    .from('players')
    .select(`
      *,
      user:users!players_user_id_fkey (
        id,
        email,
        name,
        is_active
      )
    `)
    .eq('club_id', clubAdminId);

  return data;
}

// Club admin can edit player details
async function updatePlayer(clubAdminId: string, playerId: string, updates: Partial<Player>) {
  // RLS will automatically verify club ownership
  const { data, error } = await supabase
    .from('players')
    .update(updates)
    .eq('id', playerId)
    .select()
    .single();

  return data;
}
```

---

## 6. Data Integrity Constraints & Indexes

### 6.1 Database Constraints

```sql
-- Ensure one club admin = one club
ALTER TABLE clubs ADD CONSTRAINT unique_club_admin UNIQUE (admin_id);

-- Ensure one user = one player profile
ALTER TABLE players ADD CONSTRAINT unique_player_user UNIQUE (user_id);

-- Ensure unique jersey numbers per club
ALTER TABLE players ADD CONSTRAINT unique_club_jersey UNIQUE (club_id, jersey_number);

-- Ensure players are created by club admins
ALTER TABLE users ADD CONSTRAINT check_player_creator
  CHECK (
    role != 'player' OR
    (role = 'player' AND created_by IS NOT NULL AND
     EXISTS (SELECT 1 FROM users WHERE id = created_by AND role = 'club_admin'))
  );

-- Ensure player's user account has 'player' role
ALTER TABLE players ADD CONSTRAINT check_user_is_player
  CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = players.user_id
      AND users.role = 'player'
    )
  );

-- Ensure valid jersey numbers
ALTER TABLE players ADD CONSTRAINT check_jersey_number
  CHECK (jersey_number >= 1 AND jersey_number <= 99);

-- Ensure valid dates
ALTER TABLE players ADD CONSTRAINT check_contract_dates
  CHECK (contract_end IS NULL OR contract_end >= contract_start);

-- Ensure valid status transitions
CREATE OR REPLACE FUNCTION validate_player_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF OLD.status = 'transferred' AND NEW.status != 'transferred' THEN
    RAISE EXCEPTION 'Cannot change status of transferred player';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER check_player_status
  BEFORE UPDATE ON players
  FOR EACH ROW
  EXECUTE FUNCTION validate_player_status_change();
```

### 6.2 Performance Indexes

```sql
-- User lookups
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_created_by ON users(created_by);
CREATE INDEX idx_users_is_active ON users(is_active) WHERE is_active = true;

-- Club lookups
CREATE INDEX idx_clubs_admin ON clubs(admin_id);
CREATE INDEX idx_clubs_sport_type ON clubs(sport_type);
CREATE INDEX idx_clubs_league ON clubs(league);
CREATE INDEX idx_clubs_active ON clubs(is_active) WHERE is_active = true;

-- Player lookups
CREATE INDEX idx_players_club ON players(club_id);
CREATE INDEX idx_players_user ON players(user_id);
CREATE INDEX idx_players_position ON players(position);
CREATE INDEX idx_players_status ON players(status);
CREATE INDEX idx_players_nationality ON players(nationality);
CREATE INDEX idx_players_composite ON players(club_id, status, position);

-- Transfer listings
CREATE INDEX idx_transfer_listings_player ON transfer_listings(player_id);
CREATE INDEX idx_transfer_listings_club ON transfer_listings(club_id);
CREATE INDEX idx_transfer_listings_status ON transfer_listings(status) WHERE status = 'active';
CREATE INDEX idx_transfer_listings_dates ON transfer_listings(available_from, available_until);

-- Messaging
CREATE INDEX idx_message_threads_club ON message_threads(club_id);
CREATE INDEX idx_message_threads_scout ON message_threads(scout_id);
CREATE INDEX idx_message_threads_status ON message_threads(status);
CREATE INDEX idx_messages_thread ON messages(thread_id);
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_flagged ON messages(flagged) WHERE flagged = true;
```

---

## 7. Security Considerations

### 7.1 Password Security
- Use Supabase Auth's built-in bcrypt hashing
- Generate 16-character random passwords for players
- Enforce password change on first login
- Implement password reset flow

### 7.2 Credential Delivery
- Send credentials via secure email through Edge Function
- Use one-time login links for extra security
- Force password change after first login
- Log credential generation events

```typescript
// Edge Function: send-player-credentials
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

serve(async (req) => {
  const { email, password, playerName, clubName } = await req.json()

  // Send email via email service
  const emailResponse = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${Deno.env.get('SENDGRID_API_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      personalizations: [{
        to: [{ email }],
      }],
      from: { email: 'noreply@sportsplatform.com' },
      subject: `Welcome to ${clubName} - Your Login Credentials`,
      content: [{
        type: 'text/html',
        value: `
          <h2>Welcome ${playerName}!</h2>
          <p>Your club admin has created an account for you on the Sports Platform.</p>
          <p><strong>Login Credentials:</strong></p>
          <p>Email: ${email}</p>
          <p>Temporary Password: ${password}</p>
          <p><strong>IMPORTANT:</strong> You must change your password on first login.</p>
          <p><a href="https://platform.example.com/login">Login Now</a></p>
        `,
      }],
    }),
  })

  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' },
  })
})
```

### 7.3 Row Level Security Best Practices
- Always use `auth.uid()` instead of `current_user`
- Separate policies for SELECT, INSERT, UPDATE, DELETE
- Use EXISTS subqueries for relationship checks
- Test policies with different user roles
- Never use `USING (true)` in production

---

## 8. Implementation Checklist

### Phase 1: Schema Migration (Weeks 1-2)
- [ ] Run Migration 1: Add created_by tracking
- [ ] Run Migration 2: Consolidate teams into clubs
- [ ] Run Migration 3: Enforce player-user relationship
- [ ] Run Migration 4: Update RLS policies
- [ ] Test all migrations in staging environment
- [ ] Verify data integrity after migrations
- [ ] Update database indexes
- [ ] Generate TypeScript types from new schema

### Phase 2: Backend Implementation (Weeks 3-4)
- [ ] Create Edge Function for sending credentials
- [ ] Implement password generation utility
- [ ] Create API endpoints for player creation
- [ ] Update authentication flows
- [ ] Implement first-login password change flow
- [ ] Add audit logging for user creation
- [ ] Write integration tests

### Phase 3: Frontend Implementation (Weeks 5-6)
- [ ] Update signup forms for scouts and club admins
- [ ] Create player creation form for club admins
- [ ] Implement player dashboard with restricted access
- [ ] Update club admin dashboard with player management
- [ ] Add credential sending confirmation UI
- [ ] Implement first-login flow for players
- [ ] Update role-based routing

### Phase 4: Testing & Validation (Week 7)
- [ ] Test scout self-registration end-to-end
- [ ] Test club admin self-registration end-to-end
- [ ] Test player creation by club admin
- [ ] Verify RLS policies prevent unauthorized access
- [ ] Test credential delivery system
- [ ] Load test with multiple concurrent users
- [ ] Security audit

### Phase 5: Deployment (Week 8)
- [ ] Deploy migrations to production
- [ ] Deploy Edge Functions
- [ ] Deploy frontend updates
- [ ] Monitor for errors
- [ ] Verify all user flows work in production
- [ ] Create user documentation
- [ ] Train support team on new flows

---

## 9. Rollback Plan

If issues arise during migration:

```sql
-- Rollback Migration 4
DROP POLICY IF EXISTS "Scouts and club_admins can create their own profiles" ON users;
DROP POLICY IF EXISTS "Club admins can create player accounts" ON users;
-- ... (drop other new policies)

-- Rollback Migration 3
ALTER TABLE players DROP CONSTRAINT IF EXISTS unique_player_user;
ALTER TABLE players DROP CONSTRAINT IF EXISTS unique_club_jersey;
ALTER TABLE players DROP CONSTRAINT IF EXISTS check_user_is_player;
ALTER TABLE players ALTER COLUMN user_id DROP NOT NULL;

-- Rollback Migration 2
ALTER TABLE players RENAME COLUMN club_id TO team_id;
-- ... (restore original structure)

-- Rollback Migration 1
ALTER TABLE users DROP COLUMN IF EXISTS created_by;
DROP INDEX IF EXISTS idx_users_created_by;
```

---

## 10. Monitoring & Metrics

Track these metrics post-implementation:

- **User Creation Metrics**
  - Scout registrations per day
  - Club admin registrations per day
  - Player accounts created per club admin
  - Failed credential deliveries

- **System Health**
  - Authentication success rate
  - RLS policy query performance
  - Database query response times
  - Edge Function success rate

- **Security Metrics**
  - Failed login attempts
  - Unauthorized access attempts (blocked by RLS)
  - First-login completion rate
  - Password reset requests

---

## 11. Future Enhancements

- Multi-club player transfers (update club_id)
- Player import via CSV
- Bulk credential regeneration
- Two-factor authentication for sensitive operations
- Player consent management for data sharing
- Parent/guardian accounts for underage players
- Club ownership transfer mechanism
- Historical player club associations
