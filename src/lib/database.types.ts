export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = 'super_admin' | 'team_manager' | 'scout' | 'player' | 'moderator';
export type PlayerStatus = 'active' | 'injured' | 'suspended' | 'transferred';
export type VideoType = 'match' | 'training' | 'highlight';
export type ProcessingStatus = 'uploaded' | 'processing' | 'completed' | 'failed';
export type TransferType = 'loan' | 'permanent';
export type ListingStatus = 'active' | 'pending' | 'completed' | 'cancelled';
export type ThreadStatus = 'active' | 'closed' | 'flagged';
export type TransactionType = 'purchase' | 'spend' | 'refund' | 'bonus';

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          password_hash: string;
          role: UserRole;
          name: string;
          created_at: string;
          last_login: string | null;
          avatar_url: string | null;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          email: string;
          password_hash: string;
          role?: UserRole;
          name: string;
          created_at?: string;
          last_login?: string | null;
          avatar_url?: string | null;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          email?: string;
          password_hash?: string;
          role?: UserRole;
          name?: string;
          created_at?: string;
          last_login?: string | null;
          avatar_url?: string | null;
          is_active?: boolean;
        };
      };
      teams: {
        Row: {
          id: string;
          manager_id: string | null;
          name: string;
          sport: string;
          country: string | null;
          founded_year: number | null;
          leagues: Json;
          verified: boolean;
          profile_completion: number;
          logo_url: string | null;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          manager_id?: string | null;
          name: string;
          sport: string;
          country?: string | null;
          founded_year?: number | null;
          leagues?: Json;
          verified?: boolean;
          profile_completion?: number;
          logo_url?: string | null;
          description?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          manager_id?: string | null;
          name?: string;
          sport?: string;
          country?: string | null;
          founded_year?: number | null;
          leagues?: Json;
          verified?: boolean;
          profile_completion?: number;
          logo_url?: string | null;
          description?: string | null;
          created_at?: string;
        };
      };
      players: {
        Row: {
          id: string;
          team_id: string | null;
          user_id: string | null;
          first_name: string;
          last_name: string;
          date_of_birth: string | null;
          nationality: string | null;
          position: string;
          jersey_number: number | null;
          height: number | null;
          weight: number | null;
          preferred_foot: string | null;
          status: PlayerStatus;
          contract_start: string | null;
          contract_end: string | null;
          market_value: number | null;
          bio: string | null;
          photo_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          team_id?: string | null;
          user_id?: string | null;
          first_name: string;
          last_name: string;
          date_of_birth?: string | null;
          nationality?: string | null;
          position: string;
          jersey_number?: number | null;
          height?: number | null;
          weight?: number | null;
          preferred_foot?: string | null;
          status?: PlayerStatus;
          contract_start?: string | null;
          contract_end?: string | null;
          market_value?: number | null;
          bio?: string | null;
          photo_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          team_id?: string | null;
          user_id?: string | null;
          first_name?: string;
          last_name?: string;
          date_of_birth?: string | null;
          nationality?: string | null;
          position?: string;
          jersey_number?: number | null;
          height?: number | null;
          weight?: number | null;
          preferred_foot?: string | null;
          status?: PlayerStatus;
          contract_start?: string | null;
          contract_end?: string | null;
          market_value?: number | null;
          bio?: string | null;
          photo_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      videos: {
        Row: {
          id: string;
          team_id: string | null;
          uploader_id: string | null;
          title: string;
          type: VideoType;
          file_url: string;
          thumbnail_url: string | null;
          duration: number | null;
          match_date: string | null;
          opponent: string | null;
          metadata: Json;
          processing_status: ProcessingStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          team_id?: string | null;
          uploader_id?: string | null;
          title: string;
          type?: VideoType;
          file_url: string;
          thumbnail_url?: string | null;
          duration?: number | null;
          match_date?: string | null;
          opponent?: string | null;
          metadata?: Json;
          processing_status?: ProcessingStatus;
          created_at?: string;
        };
        Update: {
          id?: string;
          team_id?: string | null;
          uploader_id?: string | null;
          title?: string;
          type?: VideoType;
          file_url?: string;
          thumbnail_url?: string | null;
          duration?: number | null;
          match_date?: string | null;
          opponent?: string | null;
          metadata?: Json;
          processing_status?: ProcessingStatus;
          created_at?: string;
        };
      };
      video_tags: {
        Row: {
          id: string;
          video_id: string | null;
          player_id: string | null;
          event_type: string | null;
          timestamp_start: number;
          timestamp_end: number | null;
          bbox_coordinates: Json | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          video_id?: string | null;
          player_id?: string | null;
          event_type?: string | null;
          timestamp_start: number;
          timestamp_end?: number | null;
          bbox_coordinates?: Json | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          video_id?: string | null;
          player_id?: string | null;
          event_type?: string | null;
          timestamp_start?: number;
          timestamp_end?: number | null;
          bbox_coordinates?: Json | null;
          notes?: string | null;
          created_at?: string;
        };
      };
      analyses: {
        Row: {
          id: string;
          video_id: string | null;
          player_id: string | null;
          metrics_json: Json;
          heatmap_url: string | null;
          ratings: Json;
          performance_score: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          video_id?: string | null;
          player_id?: string | null;
          metrics_json?: Json;
          heatmap_url?: string | null;
          ratings?: Json;
          performance_score?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          video_id?: string | null;
          player_id?: string | null;
          metrics_json?: Json;
          heatmap_url?: string | null;
          ratings?: Json;
          performance_score?: number | null;
          created_at?: string;
        };
      };
      transfer_listings: {
        Row: {
          id: string;
          player_id: string | null;
          team_id: string | null;
          price: number;
          transfer_type: TransferType;
          status: ListingStatus;
          prediction_score: number | null;
          prediction_tier: string | null;
          description: string | null;
          available_from: string;
          available_until: string | null;
          views_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          player_id?: string | null;
          team_id?: string | null;
          price: number;
          transfer_type?: TransferType;
          status?: ListingStatus;
          prediction_score?: number | null;
          prediction_tier?: string | null;
          description?: string | null;
          available_from?: string;
          available_until?: string | null;
          views_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          player_id?: string | null;
          team_id?: string | null;
          price?: number;
          transfer_type?: TransferType;
          status?: ListingStatus;
          prediction_score?: number | null;
          prediction_tier?: string | null;
          description?: string | null;
          available_from?: string;
          available_until?: string | null;
          views_count?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      message_threads: {
        Row: {
          id: string;
          listing_id: string | null;
          team_id: string | null;
          scout_id: string | null;
          subject: string | null;
          status: ThreadStatus;
          last_message_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          listing_id?: string | null;
          team_id?: string | null;
          scout_id?: string | null;
          subject?: string | null;
          status?: ThreadStatus;
          last_message_at?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          listing_id?: string | null;
          team_id?: string | null;
          scout_id?: string | null;
          subject?: string | null;
          status?: ThreadStatus;
          last_message_at?: string;
          created_at?: string;
        };
      };
      messages: {
        Row: {
          id: string;
          thread_id: string | null;
          sender_id: string | null;
          content: string;
          flagged: boolean;
          flagged_reason: string | null;
          reviewed_by: string | null;
          reviewed_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          thread_id?: string | null;
          sender_id?: string | null;
          content: string;
          flagged?: boolean;
          flagged_reason?: string | null;
          reviewed_by?: string | null;
          reviewed_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          thread_id?: string | null;
          sender_id?: string | null;
          content?: string;
          flagged?: boolean;
          flagged_reason?: string | null;
          reviewed_by?: string | null;
          reviewed_at?: string | null;
          created_at?: string;
        };
      };
      tokens_wallets: {
        Row: {
          id: string;
          owner_id: string;
          balance: number;
          total_purchased: number;
          total_spent: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          balance?: number;
          total_purchased?: number;
          total_spent?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          owner_id?: string;
          balance?: number;
          total_purchased?: number;
          total_spent?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      token_transactions: {
        Row: {
          id: string;
          wallet_id: string | null;
          type: TransactionType;
          amount: number;
          description: string | null;
          reference_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          wallet_id?: string | null;
          type: TransactionType;
          amount: number;
          description?: string | null;
          reference_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          wallet_id?: string | null;
          type?: TransactionType;
          amount?: number;
          description?: string | null;
          reference_id?: string | null;
          created_at?: string;
        };
      };
      shortlists: {
        Row: {
          id: string;
          scout_id: string | null;
          player_id: string | null;
          notes: string | null;
          rating: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          scout_id?: string | null;
          player_id?: string | null;
          notes?: string | null;
          rating?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          scout_id?: string | null;
          player_id?: string | null;
          notes?: string | null;
          rating?: number | null;
          created_at?: string;
        };
      };
      scout_profiles: {
        Row: {
          id: string;
          user_id: string | null;
          organization: string | null;
          specialization: string | null;
          years_experience: number;
          regions: Json;
          bio: string | null;
          certifications: Json;
          verified: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          organization?: string | null;
          specialization?: string | null;
          years_experience?: number;
          regions?: Json;
          bio?: string | null;
          certifications?: Json;
          verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          organization?: string | null;
          specialization?: string | null;
          years_experience?: number;
          regions?: Json;
          bio?: string | null;
          certifications?: Json;
          verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}
