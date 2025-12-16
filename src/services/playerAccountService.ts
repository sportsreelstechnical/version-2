import { supabase } from '../lib/supabase';
import { generateSecurePassword, PlayerAccountCreationResult, PasswordResetResult } from '../utils/passwordUtils';

export async function createPlayerAccount(
  email: string,
  firstName: string,
  lastName: string
): Promise<PlayerAccountCreationResult> {
  try {
    const { data: existingUser } = await supabase
      .from('users')
      .select('email')
      .eq('email', email)
      .maybeSingle();

    if (existingUser) {
      return {
        success: false,
        email,
        error: 'An account with this email already exists',
      };
    }

    const defaultPassword = generateSecurePassword();

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password: defaultPassword,
      options: {
        data: {
          name: `${firstName} ${lastName}`,
          role: 'player',
        },
      },
    });

    if (authError) throw authError;

    if (!authData.user) {
      return {
        success: false,
        email,
        error: 'Failed to create user account',
      };
    }

    const { error: userError } = await supabase.from('users').insert({
      id: authData.user.id,
      email,
      password_hash: defaultPassword,
      name: `${firstName} ${lastName}`,
      role: 'player',
    });

    if (userError) throw userError;

    const { error: walletError } = await supabase.from('tokens_wallets').insert({
      owner_id: authData.user.id,
      balance: 10.00,
    });

    if (walletError) {
      console.error('Error creating wallet:', walletError);
    }

    return {
      success: true,
      userId: authData.user.id,
      email,
      password: defaultPassword,
    };
  } catch (error: any) {
    console.error('Error creating player account:', error);
    return {
      success: false,
      email,
      error: error.message || 'An unexpected error occurred',
    };
  }
}

export async function resetPlayerPassword(
  userId: string,
  email: string
): Promise<PasswordResetResult> {
  try {
    const newPassword = generateSecurePassword();

    const { error: updateError } = await supabase.auth.admin.updateUserById(
      userId,
      {
        password: newPassword,
      }
    );

    if (updateError) throw updateError;

    const { error: userUpdateError } = await supabase.from('users').update({
      password_hash: newPassword,
    }).eq('id', userId);

    if (userUpdateError) throw userUpdateError;

    return {
      success: true,
      newPassword,
    };
  } catch (error: any) {
    console.error('Error resetting player password:', error);
    return {
      success: false,
      error: error.message || 'An unexpected error occurred',
    };
  }
}

export async function getPlayerByUserId(userId: string) {
  const { data, error } = await supabase
    .from('players')
    .select('*, users!inner(*)')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    console.error('Error fetching player:', error);
    return null;
  }

  return data;
}
