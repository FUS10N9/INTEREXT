'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';

// Simple in-memory storage for posts (in a real app, this would be a database)
const postsStorageKey = 'interext_posts';

export default function CreatePost() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [mood, setMood] = useState('');
  const [description, setDescription] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [participants, setParticipants] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Check if user is logged in
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!loggedIn) {
      router.push('/');
    }
    setIsLoggedIn(loggedIn);
    
    // Get mood from query params
    const moodParam = searchParams.get('mood');
    if (moodParam) {
      setMood(moodParam.charAt(0).toUpperCase() + moodParam.slice(1));
    }
  }, [router, searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!mood) {
      alert('Please select a mood');
      return;
    }
    
    if (!description.trim()) {
      alert('Please enter a description');
      return;
    }
    
    if (!time) {
      alert('Please select a time');
      return;
    }
    
    if (!location.trim()) {
      alert('Please enter a location');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Get current user name
      const userName = localStorage.getItem('userName') || 'Anonymous User';
      
      // Create new post object
      const newPost = {
        id: Date.now(), // Simple ID generation
        user: userName,
        mood,
        description: description.trim(),
        time,
        location: location.trim(),
        participantsNeeded: participants,
        participantsJoined: 0,
        createdAt: new Date().toISOString(),
        icon: getMoodIcon(mood)
      };
      
      // Get existing posts from localStorage
      const existingPosts = JSON.parse(localStorage.getItem(postsStorageKey) || '[]');
      
      // Add new post to the beginning of the array
      const updatedPosts = [newPost, ...existingPosts];
      
      // Save updated posts to localStorage
      localStorage.setItem(postsStorageKey, JSON.stringify(updatedPosts));
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show success message
      alert('Mood posted successfully!');
      
      // Redirect to home after posting
      router.push('/home');
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Failed to create post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getMoodIcon = (moodName: string): string => {
    const moodIcons: Record<string, string> = {
      'Movie': '🎬',
      'Cab': '🚖',
      'Park': '🌳',
      'Café': '☕',
      'Gaming': '🎮',
      'Dinner': '🍽️'
    };
    return moodIcons[moodName] || '💭';
  };

  const moodIcons: Record<string, string> = {
    'Movie': '🎬',
    'Cab': '🚖',
    'Park': '🌳',
    'Café': '☕',
    'Gaming': '🎮',
    'Dinner': '🍽️'
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-cyan-50 pb-20 dark:from-gray-400 dark:via-gray-100 dark:to-gray-900">
      {/* Header */}
      <header className="py-6 px-4 border-b border-gray-200 dark:border-orange-700">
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
          <h1 className="text-xl font-bold text-orange-500">Create Post</h1>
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
            className="glass rounded-2xl shadow-xl p-6 backdrop-blur-lg bg-white/70"
          >
            <div className="text-center mb-8 fade-in">
              <div className="text-4xl mb-2">{moodIcons[mood] || '💭'}</div>
              <h2 className="text-2xl font-bold text-gray-900">New {mood} Post</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6 staggered-fade-in">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Mood
                </label>
                <div className="relative">
                  <select
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 appearance-none bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
                    disabled={!!searchParams.get('mood')} // Disable if mood was preselected
                  >
                    <option value="">Select a mood</option>
                    <option value="Movie">🎬 Movie</option>
                    <option value="Cab">🚖 Cab</option>
                    <option value="Park">🌳 Park</option>
                    <option value="Café">☕ Café</option>
                    <option value="Gaming">🎮 Gaming</option>
                    <option value="Dinner">🍽️ Dinner</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
                  placeholder="What are you planning to do?"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">
                    Time
                  </label>
                  <input
                    id="time"
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
                  />
                </div>
                
                <div>
                  <label htmlFor="participants" className="block text-sm font-medium text-gray-700 mb-1">
                    Participants Needed
                  </label>
                  <select
                    id="participants"
                    value={participants}
                    onChange={(e) => setParticipants(parseInt(e.target.value))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
                  placeholder="Where are you going?"
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 bg-gradient-to-r from-red-700 via-orange-400 to-green-600 text-white font-medium rounded-xl hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 fade-in disabled:opacity-50"
              >
                {isSubmitting ? 'Posting...' : 'Post Mood'}
              </button>
            </form>
          </motion.div>
        </div>
      </main>
      
      {/* Navigation */}
      <Navigation />
    </div>
  );
}