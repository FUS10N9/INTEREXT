'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { ensureUserProfile } from '@/lib/profile';

export default function AuthHandler() {
  const router = useRouter();

  useEffect(() => {
    // Check if Supabase is properly configured
    if (!supabase) {
      console.warn('Supabase is not properly configured');
      return;
    }

    // Listen for auth state changes
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('Auth state changed:', event);
      
      if (event === 'SIGNED_IN' && session?.user) {
        // Ensure user profile exists
        try {
          await ensureUserProfile(session.user.id, {
            email: session.user.email || undefined,
            name: session.user.user_metadata?.name || undefined
          });
          
          // Update localStorage
          localStorage.setItem('isLoggedIn', 'true');
          if (session.user.user_metadata?.name) {
            localStorage.setItem('userName', session.user.user_metadata.name);
          } else if (session.user.email) {
            const firstName = session.user.email.split('@')[0];
            localStorage.setItem('userName', firstName);
          }
        } catch (error) {
          console.error('Error ensuring user profile:', error);
        }
      } else if (event === 'SIGNED_OUT') {
        // Clear localStorage on sign out
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userName');
      }
    });

    // Cleanup listener on unmount
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [router]);

  return null;
}