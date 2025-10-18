'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import { supabase } from '@/lib/supabaseClient';
import { getUserProfile, upsertUserProfile, ensureUserProfile, uploadUserAvatar, isUsernameTaken, generateUsernameSuggestions } from '@/lib/profile';

export default function Profile() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState('user');
  const [fullName, setFullName] = useState('User');
  const [bio, setBio] = useState('Exploring the world one vibe at a time ✨');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const initializeProfile = async () => {
      // Check if user is logged in
      const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
      if (!loggedIn) {
        router.push('/');
        return;
      }
      setIsLoggedIn(loggedIn);

      // Check if Supabase is properly configured
      if (!supabase) {
        // Fallback to localStorage
        const name = localStorage.getItem('userName') || 'User';
        setFullName(name);
        setUsername(name.toLowerCase().replace(/\s+/g, ''));
        return;
      }

      try {
        // Get user from Supabase
        const { data: { user }, error } = await supabase.auth.getUser();
        
        if (error) {
          throw error;
        }
        
        if (user) {
          setUserId(user.id);
          setFullName(user.user_metadata?.name || user.email?.split('@')[0] || 'User');
          
          // Ensure a profile exists for the user
          const profile = await ensureUserProfile(user.id, {
            email: user.email || undefined,
            name: user.user_metadata?.name || undefined
          });
          
          if (profile) {
            setUsername(profile.username);
            setBio(profile.bio || 'Exploring the world one vibe at a time ✨');
            setAvatarUrl(profile.avatar_url);
          } else {
            // Fallback if profile creation failed
            const defaultUsername = user.email?.split('@')[0] || 'user';
            setUsername(defaultUsername);
            setBio('Exploring the world one vibe at a time ✨');
          }
        }
      } catch (error) {
        console.error('Error initializing profile:', error);
        // Fallback to localStorage
        const name = localStorage.getItem('userName') || 'User';
        setFullName(name);
        setUsername(name.toLowerCase().replace(/\s+/g, ''));
      }
    };

    initializeProfile();
  }, [router]);

  const handleSave = async () => {
    if (!userId) {
      alert('User ID not found. Please try logging in again.');
      return;
    }
    
    // Check if Supabase is properly configured
    if (!supabase) {
      alert('Supabase is not properly configured. Cannot save profile.');
      return;
    }
    
    setSaveStatus('saving');
    
    try {
      // Validate required fields
      const trimmedUsername = username.trim();
      const trimmedFullName = fullName.trim();
      
      if (!trimmedUsername) {
        setSaveStatus('error');
        alert('Username is required');
        setTimeout(() => setSaveStatus('idle'), 3000);
        return;
      }
      
      // Check username length constraint (minimum 3 characters)
      if (trimmedUsername.length < 3) {
        setSaveStatus('error');
        alert('Username must be at least 3 characters long');
        setTimeout(() => setSaveStatus('idle'), 3000);
        return;
      }
      
      if (!trimmedFullName) {
        setSaveStatus('error');
        alert('Full name is required');
        setTimeout(() => setSaveStatus('idle'), 3000);
        return;
      }
      
      // Check if username is already taken by another user
      console.log('Checking if username is taken:', trimmedUsername, 'for user ID:', userId);
      const usernameTaken = await isUsernameTaken(trimmedUsername, userId);
      console.log('Username taken result:', usernameTaken);
      
      if (usernameTaken) {
        setSaveStatus('error');
        // Generate suggestions
        const suggestions = await generateUsernameSuggestions(trimmedUsername, userId, 3);
        let message = `Username "${trimmedUsername}" is already taken. Please choose a different username.`;
        
        if (suggestions.length > 0) {
          message += "\n\nHere are some suggestions:\n" + suggestions.map(s => `• ${s}`).join('\n');
        }
        
        alert(message);
        setTimeout(() => setSaveStatus('idle'), 3000);
        return;
      }
      
      // Save profile to Supabase
      const profileData = {
        id: userId,
        username: trimmedUsername,
        full_name: trimmedFullName,
        bio,
        avatar_url: avatarUrl,
        updated_at: new Date().toISOString()
      };
      
      console.log('Saving profile data:', profileData);
      
      const result = await upsertUserProfile(profileData);
      
      if (result) {
        setSaveStatus('success');
        // Also update localStorage
        localStorage.setItem('userName', trimmedFullName);
        // Stay in edit mode for a moment to show success, then exit
        setTimeout(() => {
          setIsEditing(false);
          setSaveStatus('idle');
        }, 1000);
      } else {
        setSaveStatus('error');
        alert('Failed to save profile. Please try again.');
        setTimeout(() => setSaveStatus('idle'), 3000);
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      setSaveStatus('error');
      alert('An error occurred while saving your profile. Please try again.');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  };

  const handleLogout = async () => {
    // Check if Supabase is properly configured
    if (supabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem('isLoggedIn');
    router.push('/');
  };

  const handleAvatarClick = () => {
    if (isEditing && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || event.target.files.length === 0) return;
    
    const file = event.target.files[0];
    setUploading(true);
    
    try {
      if (!userId) {
        throw new Error('User not logged in');
      }
      
      // Upload file using the profile library function
      const url = await uploadUserAvatar(userId, file);
      
      if (url) {
        setAvatarUrl(url);
      } else {
        throw new Error('Failed to upload avatar');
      }
    } catch (error) {
      console.error('Error uploading avatar:', error);
      alert('Error uploading avatar. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleViewAllPosts = () => {
    // In a real app, this would navigate to the user's posts page
    alert('View all posts functionality would be implemented here');
    // router.push(`/user/${username}/posts`);
  };

  const handleStatClick = (statType: string) => {
    // In a real app, this would navigate to the appropriate page
    alert(`Viewing ${statType} would be implemented here`);
    // router.push(`/profile/${statType}`);
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="py-6 px-4 border-b border-gray-200">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <button 
            onClick={() => router.back()}
            className="flex items-center text-gray-600 hover:text-gray-900 dark:text-black dark:hover:text-gray-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back
          </button>
          <h1 className="text-xl font-bold text-gray-900">Profile</h1>
          <div className="w-10"></div> {/* Spacer for alignment */}
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Profile Header */}
            <div className="text-center mb-8 fade-in">
              <div className="relative inline-block">
                <div 
                  className="bg-gray-200 border-2 border-dashed rounded-full w-24 h-24 mx-auto cursor-pointer overflow-hidden"
                  onClick={handleAvatarClick}
                >
                  {avatarUrl ? (
                    <img 
                      src={avatarUrl} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                      {uploading ? (
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>
                      ) : (
                        <span className="text-3xl">👤</span>
                      )}
                    </div>
                  )}
                </div>
                {isEditing && (
                  <button 
                    className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md"
                    onClick={handleAvatarClick}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileUpload}
                />
              </div>
              
              {isEditing ? (
                <div className="mt-4 fade-in">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="text-2xl font-bold text-center bg-white/50 backdrop-blur-lg border border-gray-300 rounded-lg px-3 py-1 w-full max-w-xs"
                    placeholder="Username"
                  />
                </div>
              ) : (
                <h2 className="text-2xl font-bold text-gray-900 mt-4 fade-in">@{username}</h2>
              )}
              
              {isEditing ? (
                <div className="mt-2 fade-in">
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="text-gray-900 text-center bg-white/50 backdrop-blur-lg border border-gray-300 rounded-lg px-3 py-1 w-full max-w-xs"
                    placeholder="Full Name"
                  />
                </div>
              ) : (
                <p className="text-gray-900 mt-1 fade-in">{fullName}</p>
              )}
              
              {isEditing ? (
                <div className="mt-2 fade-in">
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="text-gray-600 text-center bg-white/50 backdrop-blur-lg border border-gray-300 rounded-lg px-3 py-1 w-full max-w-md"
                    rows={2}
                    placeholder="Bio"
                  />
                </div>
              ) : (
                <p className="text-gray-600 mt-2 fade-in">{bio}</p>
              )}
            </div>
            
            {/* Profile Actions */}
            <div className="bg-white/50 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-6 fade-in">
              {isEditing ? (
                <div className="flex justify-center space-x-4">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    disabled={saveStatus === 'saving'}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 dark:bg-orange-700 dark:hover:bg-orange-800"
                    disabled={saveStatus === 'saving'}
                  >
                    {saveStatus === 'saving' ? 'Saving...' : 
                     saveStatus === 'success' ? 'Saved!' : 
                     saveStatus === 'error' ? 'Error!' : 'Save'}
                  </button>
                </div>
              ) : (
                <div className="flex justify-center">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-700"
                  >
                    Edit Profile
                  </button>
                </div>
              )}
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6 staggered-fade-in">
              <div 
                onClick={() => handleStatClick('posts')}
                className="bg-white/50 backdrop-blur-lg rounded-2xl shadow-lg p-4 text-center cursor-pointer hover:bg-white/70 transition-colors"
              >
                <div className="text-2xl font-bold text-gray-900">24</div>
                <div className="text-gray-600">Posts</div>
              </div>
              <div 
                onClick={() => handleStatClick('connections')}
                className="bg-white/50 backdrop-blur-lg rounded-2xl shadow-lg p-4 text-center cursor-pointer hover:bg-white/70 transition-colors"
              >
                <div className="text-2xl font-bold text-gray-900">142</div>
                <div className="text-gray-600">Connections</div>
              </div>
              <div 
                onClick={() => handleStatClick('vibes')}
                className="bg-white/50 backdrop-blur-lg rounded-2xl shadow-lg p-4 text-center cursor-pointer hover:bg-white/70 transition-colors"
              >
                <div className="text-2xl font-bold text-gray-900">8</div>
                <div className="text-gray-600">Vibes</div>
              </div>
            </div>
            
            {/* Recent Posts */}
            <div className="bg-white/50 backdrop-blur-lg rounded-2xl shadow-lg p-6 fade-in">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Posts</h3>
              
              <div className="space-y-4 staggered-fade-in">
                <div className="flex items-center p-3 rounded-lg">
                  <span className="text-2xl mr-3">🎬</span>
                  <div>
                    <p className="font-medium text-gray-900">Movie night at PVR</p>
                    <p className="text-sm text-gray-600">2 days ago</p>
                  </div>
                </div>
                
                <div className="flex items-center p-3 rounded-lg">
                  <span className="text-2xl mr-3">☕</span>
                  <div>
                    <p className="font-medium text-gray-900">Coffee with friends</p>
                    <p className="text-sm text-gray-600">1 week ago</p>
                  </div>
                </div>
                
                <div className="flex items-center p-3 rounded-lg">
                  <span className="text-2xl mr-3">🌳</span>
                  <div>
                    <p className="font-medium text-gray-900">Park walk</p>
                    <p className="text-sm text-gray-600">2 weeks ago</p>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={handleViewAllPosts}
                className="w-full mt-4 py-2 text-orange-600 hover:text-orange-800 font-medium dark:text-orange-400 dark:hover:text-orange-300"
              >
                View all posts
              </button>
            </div>
            
            {/* Logout Button */}
            <div className="mt-6 fade-in">
              <button
                onClick={handleLogout}
                className="w-full py-3 px-4 bg-white border border-gray-300 text-red-700 font-medium rounded-xl hover:bg-gray-50 transition-colors dark:bg-gray-800 dark:border-gray-700 dark:text-red-400 dark:hover:bg-gray-700"
              >
                Log Out
              </button>
            </div>
          </motion.div>
        </div>
      </main>
      
      {/* Navigation */}
      <Navigation />
    </div>
  );
}