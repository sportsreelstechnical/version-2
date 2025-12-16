/*
  # Sports Reels Platform - Marketplace, Analytics, and Messaging Schema

  1. New Tables
    - `analyses`
      - `id` (uuid, primary key)
      - `video_id` (uuid, foreign key to videos)
      - `player_id` (uuid, foreign key to players)
      - `metrics_json` (jsonb) - distance, speed, passes, shots, etc.
      - `heatmap_url` (text)
      - `ratings` (jsonb) - overall rating and sub-ratings
      - `performance_score` (decimal)
      - `created_at` (timestamptz)
    
    - `transfer_listings`
      - `id` (uuid, primary key)
      - `player_id` (uuid, foreign key to players)
      - `team_id` (uuid, foreign key to teams)
      - `price` (decimal, not null)
      - `transfer_type` (text) - loan, permanent
      - `status` (text) - active, pending, completed, cancelled
      - `prediction_score` (decimal) - 0-15 scale
      - `prediction_tier` (text) - A, B, C, D
      - `description` (text)
      - `available_from` (date)
      - `available_until` (date)
      - `views_count` (integer)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `message_threads`
      - `id` (uuid, primary key)
      - `listing_id` (uuid, foreign key to transfer_listings)
      - `team_id` (uuid, foreign key to teams)
      - `scout_id` (uuid, foreign key to users)
      - `subject` (text)
      - `status` (text) - active, closed, flagged
      - `last_message_at` (timestamptz)
      - `created_at` (timestamptz)
    
    - `messages`
      - `id` (uuid, primary key)
      - `thread_id` (uuid, foreign key to message_threads)
      - `sender_id` (uuid, foreign key to users)
      - `content` (text, not null)
      - `flagged` (boolean)
      - `flagged_reason` (text)
      - `reviewed_by` (uuid, foreign key to users)
      - `reviewed_at` (timestamptz)
      - `created_at` (timestamptz)
    
    - `tokens_wallets`
      - `id` (uuid, primary key)
      - `owner_id` (uuid, foreign key to users, unique)
      - `balance` (decimal, not null)
      - `total_purchased` (decimal)
      - `total_spent` (decimal)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `token_transactions`
      - `id` (uuid, primary key)
      - `wallet_id` (uuid, foreign key to tokens_wallets)
      - `type` (text) - purchase, spend, refund, bonus
      - `amount` (decimal, not null)
      - `description` (text)
      - `reference_id` (uuid) - reference to related entity
      - `created_at` (timestamptz)
    
    - `shortlists`
      - `id` (uuid, primary key)
      - `scout_id` (uuid, foreign key to users)
      - `player_id` (uuid, foreign key to players)
      - `notes` (text)
      - `rating` (integer) - 1-5 stars
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for role-based access control
*/

-- Create enum types
DO $$ BEGIN
  CREATE TYPE transfer_type AS ENUM ('loan', 'permanent');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE listing_status AS ENUM ('active', 'pending', 'completed', 'cancelled');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE thread_status AS ENUM ('active', 'closed', 'flagged');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE transaction_type AS ENUM ('purchase', 'spend', 'refund', 'bonus');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Analyses table
CREATE TABLE IF NOT EXISTS analyses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid REFERENCES videos(id) ON DELETE CASCADE,
  player_id uuid REFERENCES players(id) ON DELETE CASCADE,
  metrics_json jsonb DEFAULT '{}'::jsonb,
  heatmap_url text,
  ratings jsonb DEFAULT '{}'::jsonb,
  performance_score decimal(5,2),
  created_at timestamptz DEFAULT now()
);

-- Transfer listings table
CREATE TABLE IF NOT EXISTS transfer_listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id uuid REFERENCES players(id) ON DELETE CASCADE,
  team_id uuid REFERENCES teams(id) ON DELETE CASCADE,
  price decimal(12,2) NOT NULL,
  transfer_type transfer_type DEFAULT 'permanent',
  status listing_status DEFAULT 'active',
  prediction_score decimal(4,2),
  prediction_tier text,
  description text,
  available_from date DEFAULT CURRENT_DATE,
  available_until date,
  views_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Message threads table
CREATE TABLE IF NOT EXISTS message_threads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id uuid REFERENCES transfer_listings(id) ON DELETE SET NULL,
  team_id uuid REFERENCES teams(id) ON DELETE CASCADE,
  scout_id uuid REFERENCES users(id) ON DELETE CASCADE,
  subject text,
  status thread_status DEFAULT 'active',
  last_message_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Messages table
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  thread_id uuid REFERENCES message_threads(id) ON DELETE CASCADE,
  sender_id uuid REFERENCES users(id) ON DELETE CASCADE,
  content text NOT NULL,
  flagged boolean DEFAULT false,
  flagged_reason text,
  reviewed_by uuid REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Token wallets table
CREATE TABLE IF NOT EXISTS tokens_wallets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  balance decimal(12,2) NOT NULL DEFAULT 10.00,
  total_purchased decimal(12,2) DEFAULT 0.00,
  total_spent decimal(12,2) DEFAULT 0.00,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Token transactions table
CREATE TABLE IF NOT EXISTS token_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wallet_id uuid REFERENCES tokens_wallets(id) ON DELETE CASCADE,
  type transaction_type NOT NULL,
  amount decimal(12,2) NOT NULL,
  description text,
  reference_id uuid,
  created_at timestamptz DEFAULT now()
);

-- Shortlists table
CREATE TABLE IF NOT EXISTS shortlists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  scout_id uuid REFERENCES users(id) ON DELETE CASCADE,
  player_id uuid REFERENCES players(id) ON DELETE CASCADE,
  notes text,
  rating integer CHECK (rating >= 1 AND rating <= 5),
  created_at timestamptz DEFAULT now(),
  UNIQUE(scout_id, player_id)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_analyses_video ON analyses(video_id);
CREATE INDEX IF NOT EXISTS idx_analyses_player ON analyses(player_id);
CREATE INDEX IF NOT EXISTS idx_transfer_listings_player ON transfer_listings(player_id);
CREATE INDEX IF NOT EXISTS idx_transfer_listings_team ON transfer_listings(team_id);
CREATE INDEX IF NOT EXISTS idx_transfer_listings_status ON transfer_listings(status);
CREATE INDEX IF NOT EXISTS idx_message_threads_listing ON message_threads(listing_id);
CREATE INDEX IF NOT EXISTS idx_message_threads_team ON message_threads(team_id);
CREATE INDEX IF NOT EXISTS idx_message_threads_scout ON message_threads(scout_id);
CREATE INDEX IF NOT EXISTS idx_messages_thread ON messages(thread_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_tokens_wallets_owner ON tokens_wallets(owner_id);
CREATE INDEX IF NOT EXISTS idx_token_transactions_wallet ON token_transactions(wallet_id);
CREATE INDEX IF NOT EXISTS idx_shortlists_scout ON shortlists(scout_id);
CREATE INDEX IF NOT EXISTS idx_shortlists_player ON shortlists(player_id);

-- Enable Row Level Security
ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE transfer_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE message_threads ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE tokens_wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE token_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE shortlists ENABLE ROW LEVEL SECURITY;

-- RLS Policies for analyses
CREATE POLICY "Authenticated users can view analyses"
  ON analyses FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Team managers can create analyses for their videos"
  ON analyses FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM videos v
      JOIN teams t ON t.id = v.team_id
      WHERE v.id = analyses.video_id AND t.manager_id = auth.uid()
    )
  );

-- RLS Policies for transfer_listings
CREATE POLICY "Authenticated users can view active listings"
  ON transfer_listings FOR SELECT
  TO authenticated
  USING (status = 'active' OR team_id IN (
    SELECT id FROM teams WHERE manager_id = auth.uid()
  ));

CREATE POLICY "Team managers can create listings"
  ON transfer_listings FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM teams
      WHERE teams.id = transfer_listings.team_id AND teams.manager_id = auth.uid()
    )
  );

CREATE POLICY "Team managers can update their listings"
  ON transfer_listings FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM teams
      WHERE teams.id = transfer_listings.team_id AND teams.manager_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM teams
      WHERE teams.id = transfer_listings.team_id AND teams.manager_id = auth.uid()
    )
  );

-- RLS Policies for message_threads
CREATE POLICY "Users can view their message threads"
  ON message_threads FOR SELECT
  TO authenticated
  USING (
    scout_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM teams
      WHERE teams.id = message_threads.team_id AND teams.manager_id = auth.uid()
    )
  );

CREATE POLICY "Scouts can create message threads"
  ON message_threads FOR INSERT
  TO authenticated
  WITH CHECK (
    scout_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role = 'scout'
    )
  );

-- RLS Policies for messages
CREATE POLICY "Users can view messages in their threads"
  ON messages FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM message_threads mt
      WHERE mt.id = messages.thread_id AND (
        mt.scout_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM teams t
          WHERE t.id = mt.team_id AND t.manager_id = auth.uid()
        )
      )
    )
  );

CREATE POLICY "Users can send messages in their threads"
  ON messages FOR INSERT
  TO authenticated
  WITH CHECK (
    sender_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM message_threads mt
      WHERE mt.id = messages.thread_id AND (
        mt.scout_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM teams t
          WHERE t.id = mt.team_id AND t.manager_id = auth.uid()
        )
      )
    )
  );

CREATE POLICY "Moderators can view all messages"
  ON messages FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role IN ('moderator', 'super_admin')
    )
  );

-- RLS Policies for tokens_wallets
CREATE POLICY "Users can view their own wallet"
  ON tokens_wallets FOR SELECT
  TO authenticated
  USING (owner_id = auth.uid());

CREATE POLICY "Users can update their own wallet"
  ON tokens_wallets FOR UPDATE
  TO authenticated
  USING (owner_id = auth.uid())
  WITH CHECK (owner_id = auth.uid());

CREATE POLICY "System can create wallets"
  ON tokens_wallets FOR INSERT
  TO authenticated
  WITH CHECK (owner_id = auth.uid());

-- RLS Policies for token_transactions
CREATE POLICY "Users can view their own transactions"
  ON token_transactions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM tokens_wallets
      WHERE tokens_wallets.id = token_transactions.wallet_id
      AND tokens_wallets.owner_id = auth.uid()
    )
  );

CREATE POLICY "System can create transactions"
  ON token_transactions FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM tokens_wallets
      WHERE tokens_wallets.id = token_transactions.wallet_id
      AND tokens_wallets.owner_id = auth.uid()
    )
  );

-- RLS Policies for shortlists
CREATE POLICY "Scouts can view their own shortlists"
  ON shortlists FOR SELECT
  TO authenticated
  USING (scout_id = auth.uid());

CREATE POLICY "Scouts can manage their shortlists"
  ON shortlists FOR ALL
  TO authenticated
  USING (scout_id = auth.uid())
  WITH CHECK (scout_id = auth.uid());