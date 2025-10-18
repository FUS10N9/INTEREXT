'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import FadeIn from '@/components/FadeIn';
import StaggeredFadeIn from '@/components/StaggeredFadeIn';
import SettingsDropdown from '@/components/SettingsDropdown';
import NotificationsDropdown from '@/components/NotificationsDropdown';
import { supabase } from '@/lib/supabaseClient';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [userName, setUserName] = useState('User');
  const [nearbyPosts, setNearbyPosts] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchUserName = async () => {
      // Check if user is logged in
      const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
      if (!loggedIn) {
        router.push('/');
        return;
      }
      setIsLoggedIn(loggedIn);
      
      // Check if Supabase is properly configured
      if (!supabase) {
        // Fallback to localStorage or email prefix
        const name = localStorage.getItem('userName');
        if (name) {
          const firstName = name.split(' ')[0];
          setUserName(firstName);
        } else {
          setUserName('User');
        }
        return;
      }
      
      try {
        // Get user's name from Supabase
        const { data: { user }, error } = await supabase.auth.getUser();
        
        if (error) {
          throw error;
        }
        
        if (user?.user_metadata?.name) {
          // Extract first name from full name
          const firstName = user.user_metadata.name.split(' ')[0];
          setUserName(firstName);
        } else {
          // Fallback to localStorage or email prefix
          const name = localStorage.getItem('userName');
          if (name) {
            const firstName = name.split(' ')[0];
            setUserName(firstName);
          } else if (user?.email) {
            const firstName = user.email.split('@')[0];
            setUserName(firstName);
          }
        }
      } catch (error) {
        console.error('Error fetching user data from Supabase:', error);
        // Fallback to localStorage or email prefix
        const name = localStorage.getItem('userName');
        if (name) {
          const firstName = name.split(' ')[0];
          setUserName(firstName);
        } else {
          setUserName('User');
        }
      }
    };

    fetchUserName();
    
    // Load posts from localStorage
    const loadPosts = () => {
      const posts = JSON.parse(localStorage.getItem('interext_posts') || '[]');
      setNearbyPosts(posts.slice(0, 2)); // Show only first 2 posts on home page
    };
    
    loadPosts();
    
    // Set up interval to refresh posts
    const interval = setInterval(loadPosts, 30000); // Refresh every 30 seconds
    
    return () => clearInterval(interval);
  }, [router]);

  const handleJoinVibe = (postId: number) => {
    // In a real app, this would make an API call to join the vibe
    alert(`You've joined this vibe! (Post ID: ${postId})`);
    // Here you would typically update the UI to show the user has joined
    // and possibly update the participant count
  };

  // Mood options for the dashboard
  const moodOptions = [
    { id: 1, name: 'Movie', icon: '🎬', color: 'from-orange-500 to-red-500' },
    { id: 2, name: 'Cab', icon: '🚖', color: 'from-orange-500 to-amber-500' },
    { id: 3, name: 'Park', icon: '🌳', color: 'from-green-500 to-emerald-500' },
    { id: 4, name: 'Café', icon: '☕', color: 'from-amber-500 to-yellow-500' },
    { id: 5, name: 'Gaming', icon: '🎮', color: 'from-purple-500 to-fuchsia-500' },
    { id: 6, name: 'Dinner', icon: '🍽️', color: 'from-rose-500 to-pink-500' },
  ];

  if (!isLoggedIn) {
    return null; // or a loading spinner
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="py-6 px-4 border-b border-orange-600">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-black">Interext</h1>
          <div className="flex items-center space-x-4">
            <Link href="/search" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-700 dark:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </Link>
            <NotificationsDropdown />
            <SettingsDropdown />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8 px-4">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-gray-900 mb-2 dark:text-black">Welcome, {userName}!</h2>
            <p className="text-gray-600 mb-8 dark:text-gray-600">What are you up to today?</p>
          </FadeIn>
          
          {/* Mood Grid */}
          <div className="max-w-2xl mx-auto">
            <StaggeredFadeIn className="grid grid-cols-2 sm:grid-cols-3 gap-3" staggerDelay={0.1}>
              {moodOptions.map((mood) => (
                <Link 
                  key={mood.id} 
                  href={`/create-post?mood=${mood.name.toLowerCase()}`}
                >
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className={`bg-gradient-to-r ${mood.color} rounded-xl shadow-md p-4 cursor-pointer`}
                  >
                    <div className="text-2xl mb-1">{mood.icon}</div>
                    <h3 className="text-base font-semibold text-white">{mood.name}</h3>
                  </motion.div>
                </Link>
              ))}
            </StaggeredFadeIn>
          </div>
          
          {/* Nearby Posts Section */}
          <FadeIn delay={0.3}>
            <div className="mt-12 max-w-2xl mx-auto">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-black">Nearby Vibes</h3>
                <Link href="/discover" className="text-orange-600 hover:text-orange-800 font-medium dark:text-orange-400 dark:hover:text-orange-300">
                  View all
                </Link>
              </div>
              
              <StaggeredFadeIn className="space-y-4" staggerDelay={0.1}>
                {nearbyPosts.length > 0 ? (
                  nearbyPosts.map((post) => (
                    <div key={post.id} className="bg-white rounded-2xl shadow-lg p-4 dark:bg-slate-800">
                     
                      <div className="flex items-start">
                        <div className="bg-gray-200 border-2 border-dashed rounded-xl w-12 h-12 dark:bg-slate-700" />
                        <div className="ml-3 flex-1">
                          <div className="flex justify-between">
                            <h4 className="font-bold text-gray-900 text-sm dark:text-white">{post.user}</h4>
                            <span className="text-xs text-gray-500 dark:text-gray-400">{new Date(post.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <div className="flex items-center mt-1">
                            <span className="text-lg mr-2">{post.icon}</span>
                            <span className="font-medium text-orange-600 dark:text-orange-400">{post.mood}</span>
                          </div>
                          <p className="text-gray-600 mt-1 text-sm dark:text-gray-300">{post.description}</p>
                          <div className="flex items-center mt-2 text-xs text-gray-500 dark:text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>{post.location}</span>
                          </div>
                          <div className="mt-2">
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {post.participantsJoined}/{post.participantsNeeded} people joined
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 flex justify-end">
                        <button 
                          onClick={() => handleJoinVibe(post.id)}
                          className="px-3 py-1 bg-orange-600 text-white text-sm rounded-lg hover:bg-orange-700 transition-colors dark:bg-orange-700 dark:hover:bg-orange-800"
                        >
                          I&apos;m In
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  // Sample nearby posts (fallback when no posts exist)
                  <>
                    <div className="bg-white rounded-2xl shadow-lg p-4 dark:bg-slate-800">
                      <div className="flex items-start">
                        <div className="bg-gray-200 border-2 border-dashed rounded-xl w-12 h-12 dark:bg-slate-700" />
                        <div className="ml-3 flex-1">
                          <div className="flex justify-between">
                            <h4 className="font-bold text-gray-900 text-sm dark:text-white">Alex Morgan</h4>
                            <span className="text-xs text-gray-500 dark:text-gray-400">2 min ago</span>
                          </div>
                          <p className="text-gray-600 mt-1 text-sm dark:text-gray-300">🎬 Watching Dune 2 at PVR City Center around 6 PM — looking for 2 people to join!</p>
                          <div className="flex items-center mt-2 text-xs text-gray-500 dark:text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>0.3 km away</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 flex justify-end">
                        <button 
                          onClick={() => handleJoinVibe(1)}
                          className="px-3 py-1 bg-orange-600 text-white text-sm rounded-lg hover:bg-orange-700 transition-colors dark:bg-orange-700 dark:hover:bg-orange-800"
                        >
                          I&apos;m In
                        </button>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-lg p-4 dark:bg-slate-800">
                      <div className="flex items-start">
                        <div className="bg-gray-200 border-2 border-dashed rounded-xl w-12 h-12 dark:bg-slate-700" />
                        <div className="ml-3 flex-1">
                          <div className="flex justify-between">
                            <h4 className="font-bold text-gray-900 text-sm dark:text-white">Sam Wilson</h4>
                            <span className="text-xs text-gray-500 dark:text-gray-400">15 min ago</span>
                          </div>
                          <p className="text-gray-600 mt-1 text-sm dark:text-gray-300">☕ Grabbing coffee at Starbucks downtown — anyone nearby want to join?</p>
                          <div className="flex items-center mt-2 text-xs text-gray-500 dark:text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>0.7 km away</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 flex justify-end">
                        <button 
                          onClick={() => handleJoinVibe(2)}
                          className="px-3 py-1 bg-orange-600 text-white text-sm rounded-lg hover:bg-orange-700 transition-colors dark:bg-orange-700 dark:hover:bg-orange-800"
                        >
                          I&apos;m In
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </StaggeredFadeIn>
            </div>
          </FadeIn>
        </div>
      </main>
      
      {/* Navigation */}
      <Navigation />
    </div>
  );
}