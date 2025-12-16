import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { UserRole } from '../lib/database.types';

interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar_url: string | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string, role: UserRole) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      (async () => {
        if (session?.user) {
          await loadUserProfile(session.user.id);
        }
        setLoading(false);
      })();
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      (async () => {
        if (session?.user) {
          await loadUserProfile(session.user.id);
        } else {
          setUser(null);
          setLoading(false);
        }
      })();
    });

    return () => subscription.unsubscribe();
  }, []);

  async function loadUserProfile(userId: string, retryCount = 0) {
    const MAX_RETRIES = 3;
    const RETRY_DELAY = 1000;

    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, email, name, role, avatar_url')
        .eq('id', userId)
        .maybeSingle();

      if (error) {
        console.error('Error loading user profile:', error);

        if (retryCount < MAX_RETRIES) {
          console.log(`Retrying profile load (attempt ${retryCount + 1}/${MAX_RETRIES})...`);
          await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
          return loadUserProfile(userId, retryCount + 1);
        }

        await supabase.auth.signOut();
        setUser(null);
        setLoading(false);
        return;
      }

      if (data) {
        setUser(data as User);
        setLoading(false);

        supabase
          .from('users')
          .update({ last_login: new Date().toISOString() })
          .eq('id', userId)
          .then(({ error }) => {
            if (error) console.error('Error updating last login:', error);
          });
      } else {
        if (retryCount < MAX_RETRIES) {
          console.log(`Profile not found, retrying (attempt ${retryCount + 1}/${MAX_RETRIES})...`);
          await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
          return loadUserProfile(userId, retryCount + 1);
        }

        console.error('User profile not found after retries for userId:', userId);
        await supabase.auth.signOut();
        setUser(null);
        setLoading(false);
      }
    } catch (err) {
      console.error('Unexpected error loading profile:', err);

      if (retryCount < MAX_RETRIES) {
        console.log(`Retrying after error (attempt ${retryCount + 1}/${MAX_RETRIES})...`);
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
        return loadUserProfile(userId, retryCount + 1);
      }

      await supabase.auth.signOut();
      setUser(null);
      setLoading(false);
    }
  }

  async function signIn(email: string, password: string) {
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) throw authError;

    // Profile will be loaded by onAuthStateChange listener
    // No need to load it explicitly here to avoid double loading
  }

  async function signUp(email: string, password: string, name: string, role: UserRole) {
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) throw authError;

    if (authData.user) {
      const hashedPassword = password;

      const { error: profileError } = await supabase
        .from('users')
        .insert({
          id: authData.user.id,
          email,
          password_hash: hashedPassword,
          name,
          role,
        });

      if (profileError) throw profileError;

      const { error: walletError } = await supabase
        .from('tokens_wallets')
        .insert({
          owner_id: authData.user.id,
          balance: 10.00,
        });

      if (walletError) console.error('Error creating wallet:', walletError);
    }
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(null);
  }

  async function updateProfile(updates: Partial<User>) {
    if (!user) throw new Error('No user logged in');

    const { error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', user.id);

    if (error) throw error;

    setUser({ ...user, ...updates });
  }

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
