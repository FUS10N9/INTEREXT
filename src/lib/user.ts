import { supabase } from '@/lib/supabaseClient'

export interface User {
  id: string
  name: string
  email: string
  username: string
  created_at: string
}

/**
 * Get user data by ID
 * @param userId - The user's ID
 * @returns User data or null if not found
 */
export async function getUserById(userId: string): Promise<User | null> {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) {
      console.error('Error fetching user:', error)
      return null
    }

    return data
  } catch (error) {
    console.error('Error in getUserById:', error)
    return null
  }
}

/**
 * Create a new user
 * @param userData - The user data to create
 * @returns Created user or null if failed
 */
export async function createUser(userData: Partial<User>): Promise<User | null> {
  try {
    const { data, error } = await supabase
      .from('users')
      .insert(userData)
      .select()
      .single()

    if (error) {
      console.error('Error creating user:', error)
      return null
    }

    return data
  } catch (error) {
    console.error('Error in createUser:', error)
    return null
  }
}

/**
 * Update user data
 * @param userId - The user's ID
 * @param userData - The user data to update
 * @returns Updated user or null if failed
 */
export async function updateUser(userId: string, userData: Partial<User>): Promise<User | null> {
  try {
    const { data, error } = await supabase
      .from('users')
      .update(userData)
      .eq('id', userId)
      .select()
      .single()

    if (error) {
      console.error('Error updating user:', error)
      return null
    }

    return data
  } catch (error) {
    console.error('Error in updateUser:', error)
    return null
  }
}