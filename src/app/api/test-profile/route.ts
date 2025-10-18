import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';
import { ensureUserProfile } from '@/lib/profile';

export async function GET(request: Request) {
  // This is a test route to verify profile creation functionality
  try {
    if (!supabase) {
      return NextResponse.json({ error: 'Supabase not configured' }, { status: 500 });
    }

    // For testing purposes, we'll create a test profile
    // In a real scenario, this would be handled by the auth system
    const testUserId = 'test-user-id-' + Date.now();
    
    const profile = await ensureUserProfile(testUserId, {
      email: 'test@example.com',
      name: 'Test User'
    });
    
    return NextResponse.json({ 
      message: 'Profile creation test completed',
      profile 
    });
  } catch (error) {
    console.error('Test profile creation error:', error);
    return NextResponse.json({ error: 'Failed to create test profile' }, { status: 500 });
  }
}