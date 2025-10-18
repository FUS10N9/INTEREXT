import { supabase } from '@/lib/supabaseClient';
import { SupabaseClient } from '@supabase/supabase-js';

export interface UserProfile {
  id: string;
  username: string;
  full_name: string;
  bio: string | null;
  avatar_url: string | null;
  updated_at: string;
}

/**
 * Get user profile by user ID
 * @param userId - The user's ID
 * @returns UserProfile or null if not found
 */
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  // Check if Supabase is properly configured
  const supabaseClient = supabase;
  if (!supabaseClient) {
    console.error('Supabase is not properly configured');
    return null;
  }

  try {
    const { data, error } = await (supabaseClient as SupabaseClient)
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Error fetching user profile:', error);
      console.error('Error details:', {
        code: error.code,
        details: error.details,
        hint: error.hint,
        message: error.message
      });
      // Return null but don't throw an error so the app can continue
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in getUserProfile:', error);
    // More detailed error logging
    if (error instanceof Error) {
      console.error('Error name:', error.name);
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    return null;
  }
}

/**
 * Create a default profile for a user if one doesn't exist
 * @param userId - The user's ID
 * @param userData - Optional user data to populate the profile
 * @returns UserProfile or null if failed
 */
export async function ensureUserProfile(
  userId: string, 
  userData?: { email?: string; name?: string }
): Promise<UserProfile | null> {
  // Check if Supabase is properly configured
  const supabaseClient = supabase;
  if (!supabaseClient) {
    console.error('Supabase is not properly configured');
    return null;
  }

  try {
    // First, try to get the existing profile
    const existingProfile = await getUserProfile(userId);
    if (existingProfile) {
      return existingProfile;
    }

    // If no profile exists, create one
    const defaultUsername = userData?.email ? userData.email.split('@')[0] : `user_${userId.substring(0, 8)}`;
    const fullName = userData?.name || userData?.email?.split('@')[0] || 'User';
    
    const profileData = {
      id: userId,
      username: defaultUsername,
      full_name: fullName,
      bio: 'Exploring the world one vibe at a time ✨',
      avatar_url: null,
      updated_at: new Date().toISOString()
    };

    const { data, error } = await (supabaseClient as SupabaseClient)
      .from('profiles')
      .insert(profileData)
      .select()
      .single();

    if (error) {
      console.error('Error creating user profile:', error);
      console.error('Error details:', {
        code: error.code,
        details: error.details,
        hint: error.hint,
        message: error.message
      });
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in ensureUserProfile:', error);
    if (error instanceof Error) {
      console.error('Error name:', error.name);
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    return null;
  }
}

/**
 * Check if a username is already taken by another user
 * @param username - The username to check
 * @param userId - The current user's ID (to exclude from check)
 * @returns boolean - true if username is taken, false if available
 */
export async function isUsernameTaken(username: string, userId: string): Promise<boolean> {
  // Check if Supabase is properly configured
  const supabaseClient = supabase;
  if (!supabaseClient) {
    console.error('Supabase is not properly configured');
    return true; // Assume taken if we can't check
  }

  try {
    // First, let's get the current user to ensure proper authentication context
    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    
    if (authError) {
      console.error('Authentication error:', authError);
      return true; // Assume taken if we can't verify auth
    }
    
    if (!user) {
      console.error('No authenticated user found');
      return true; // Assume taken if we can't verify auth
    }
    
    // Make sure we're comparing with the correct user ID
    const currentUserId = user.id;
    const targetUserId = userId || currentUserId;
    
    console.log('Checking username:', username, 'for user ID:', targetUserId);
    
    const { data, error } = await (supabaseClient as SupabaseClient)
      .from('profiles')
      .select('id')
      .eq('username', username)
      .neq('id', targetUserId) // Exclude the current user from the check
      .maybeSingle();

    if (error) {
      console.error('Error checking username:', error);
      return true; // Assume taken if we can't check
    }

    // If data exists, username is taken by another user
    const isTaken = !!data;
    console.log('Username taken status:', isTaken);
    return isTaken;
  } catch (error) {
    console.error('Error in isUsernameTaken:', error);
    return true; // Assume taken if we can't check
  }
}

/**
 * Create or update user profile
 * @param profileData - The profile data to upsert
 * @returns Updated UserProfile or null if failed
 */
export async function upsertUserProfile(profileData: Partial<UserProfile> & { id: string }): Promise<UserProfile | null> {
  // Check if Supabase is properly configured
  const supabaseClient = supabase;
  if (!supabaseClient) {
    console.error('Supabase is not properly configured');
    return null;
  }

  try {
    // Log the data we're trying to upsert for debugging
    console.log('Upserting profile data:', profileData);
    
    // First, let's try to get the current user to ensure we have proper auth
    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    
    if (authError) {
      console.error('Authentication error:', authError);
      return null;
    }
    
    if (!user) {
      console.error('No authenticated user found');
      return null;
    }
    
    // Check if the profileData ID matches the current user ID
    if (profileData.id !== user.id) {
      console.error('Profile ID does not match authenticated user ID');
      return null;
    }
    
    const { data, error } = await (supabaseClient as SupabaseClient)
      .from('profiles')
      .upsert(profileData)
      .select()
      .single();

    if (error) {
      console.error('Error upserting user profile:', error);
      console.error('Error details:', {
        code: error.code,
        details: error.details,
        hint: error.hint,
        message: error.message
      });
      return null;
    }

    console.log('Profile upserted successfully:', data);
    return data;
  } catch (error) {
    console.error('Error in upsertUserProfile:', error);
    // More detailed error logging
    if (error instanceof Error) {
      console.error('Error name:', error.name);
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    return null;
  }
}

/**
 * Update user profile
 * @param userId - The user's ID
 * @param profileData - The profile data to update
 * @returns Updated UserProfile or null if failed
 */
export async function updateUserProfile(userId: string, profileData: Partial<UserProfile>): Promise<UserProfile | null> {
  // Check if Supabase is properly configured
  const supabaseClient = supabase;
  if (!supabaseClient) {
    console.error('Supabase is not properly configured');
    return null;
  }

  try {
    const { data, error } = await (supabaseClient as SupabaseClient)
      .from('profiles')
      .update(profileData)
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      console.error('Error updating user profile:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in updateUserProfile:', error);
    return null;
  }
}

/**
 * Upload user avatar
 * @param userId - The user's ID
 * @param file - The image file to upload
 * @returns URL of the uploaded avatar or null if failed
 */
export async function uploadUserAvatar(userId: string, file: File): Promise<string | null> {
  // Check if Supabase is properly configured
  const supabaseClient = supabase;
  if (!supabaseClient) {
    console.error('Supabase is not properly configured');
    return null;
  }

  try {
    // Upload file to Supabase Storage
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}/avatar.${fileExt}`;
    
    const { error: uploadError } = await supabaseClient.storage
      .from('avatars')
      .upload(fileName, file, {
        upsert: true
      });
    
    if (uploadError) {
      console.error('Error uploading avatar:', uploadError);
      return null;
    }
    
    // Get public URL for the uploaded file
    const { data } = supabaseClient.storage
      .from('avatars')
      .getPublicUrl(fileName);
    
    return data.publicUrl;
  } catch (error) {
    console.error('Error in uploadUserAvatar:', error);
    return null;
  }
}

/**
 * Generate suggestions for available usernames
 * @param baseUsername - The base username to generate suggestions from
 * @param userId - The current user's ID (to exclude from check)
 * @param count - Number of suggestions to generate (default: 3)
 * @returns Array of available usernames
 */
export async function generateUsernameSuggestions(baseUsername: string, userId: string, count: number = 3): Promise<string[]> {
  // Check if Supabase is properly configured
  const supabaseClient = supabase;
  if (!supabaseClient) {
    console.error('Supabase is not properly configured');
    return [];
  }

  const suggestions: string[] = [];
  const variations = [
    `${baseUsername}_${Math.floor(Math.random() * 1000)}`,
    `${baseUsername}${Math.floor(Math.random() * 100)}`,
    `${baseUsername}_${Math.floor(Math.random() * 100)}`,
    `${baseUsername}${Math.floor(Math.random() * 1000)}`,
    `${baseUsername}_${Math.floor(Math.random() * 10000)}`,
  ];

  try {
    for (const variation of variations) {
      if (suggestions.length >= count) break;
      
      const { data, error } = await (supabaseClient as SupabaseClient)
        .from('profiles')
        .select('id')
        .eq('username', variation)
        .neq('id', userId)
        .maybeSingle();

      if (error) {
        console.error('Error checking username variation:', error);
        continue;
      }

      // If no data exists, username is available
      if (!data) {
        suggestions.push(variation);
      }
    }

    return suggestions;
  } catch (error) {
    console.error('Error in generateUsernameSuggestions:', error);
    return [];
  }
}
