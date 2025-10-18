'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';

// Define types for our search data
type SearchResult = {
  id: number;
  type: 'user' | 'mood';
  name: string;
  username?: string;
  icon?: string;
};

export default function Search() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!loggedIn) {
      router.push('/');
    }
    setIsLoggedIn(loggedIn);
  }, [router]);

  // Sample data for search
  const searchData: SearchResult[] = [
    { id: 1, type: 'user', name: 'Alex Morgan', username: '@alexmorgan' },
    { id: 2, type: 'user', name: 'Sam Wilson', username: '@samwilson' },
    { id: 3, type: 'user', name: 'Taylor Swift', username: '@taylorswift' },
    { id: 4, type: 'user', name: 'Chris Evans', username: '@chrisevans' },
    { id: 5, type: 'user', name: 'Emma Watson', username: '@emmawatson' },
    { id: 6, type: 'mood', name: 'Movie', icon: '🎬' },
    { id: 7, type: 'mood', name: 'Cab', icon: '🚖' },
    { id: 8, type: 'mood', name: 'Park', icon: '🌳' },
    { id: 9, type: 'mood', name: 'Café', icon: '☕' },
    { id: 10, type: 'mood', name: 'Gaming', icon: '🎮' },
    { id: 11, type: 'mood', name: 'Dinner', icon: '🍽️' },
  ];

  // Filter data based on search query
  const filteredResults = useMemo(() => {
    if (!searchQuery) return [];
    
    return searchData.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.type === 'user' && item.username && item.username.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery]);

  const handleTrendingSearch = (item: SearchResult) => {
    if (item.type === 'user' && item.username) {
      // In a real app, this would navigate to the user's profile
      alert(`Viewing profile for ${item.name} (${item.username})`);
      // router.push(`/profile?user=${item.username}`);
    } else {
      // For mood items, navigate to create post page
      alert(`Creating a post for ${item.name}`);
      // router.push(`/create-post?mood=${item.name.toLowerCase()}`);
    }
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
          <h1 className="text-xl font-bold text-gray-900">Search</h1>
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
            {/* Search Input */}
            <div className="relative mb-8 fade-in">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search moods or users..."
                className="w-full pl-10 pr-4 py-3 bg-white/50 backdrop-blur-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-800/50 dark:border-gray-700 dark:text-gray-100"
              />
            </div>

            {/* Search Results */}
            {searchQuery ? (
              <div className="space-y-4 staggered-fade-in">
                {filteredResults.length > 0 ? (
                  filteredResults.map((item) => (
                    <motion.div
                      key={item.id}
                      whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
                      className="bg-white/50 backdrop-blur-lg rounded-2xl shadow-lg p-4 cursor-pointer dark:bg-gray-800/50"
                      onClick={() => {
                        if (item.type === 'user' && item.username) {
                          router.push(`/profile?user=${item.username}`);
                        } else {
                          router.push(`/create-post?mood=${item.name.toLowerCase()}`);
                        }
                      }}
                    >
                      <div className="flex items-center">
                        {item.type === 'user' ? (
                          <>
                            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-12 h-12" />
                            <div className="ml-4">
                              <h3 className="font-bold text-gray-900">{item.name}</h3>
                              <p className="text-gray-600 text-sm">{item.username}</p>
                            </div>
                          </>
                        ) : (
                          <>
                            <span className="text-2xl">{item.icon}</span>
                            <div className="ml-4">
                              <h3 className="font-bold text-gray-900">{item.name}</h3>
                              <p className="text-gray-600 text-sm">Create a post</p>
                            </div>
                          </>
                        )}
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12 fade-in">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="mt-4 text-lg font-medium text-gray-900">No results found</h3>
                    <p className="mt-1 text-gray-500">Try searching for something else</p>
                  </div>
                )}
              </div>
            ) : (
              // Trending Searches
              <div className="fade-in">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Trending Searches</h2>
                <div className="grid grid-cols-2 gap-4 staggered-fade-in">
                  {searchData.slice(0, 6).map((item) => (
                    <motion.div
                      key={item.id}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-white/5flex items-center p-4 bg-white rounded-2xl shadow-lg cursor-pointer hover:bg-gray-50 dark:bg-slate-800 dark:hover:bg-slate-7000 backdrop-blur-lg rounded-2xl shadow-lg p-4 cursor-pointer dark:bg-gray-800/50"
                      onClick={() => handleTrendingSearch(item)}
                    >
                      <div className="flex items-center">
                        {item.type === 'user' ? (
                          <>
                            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-10 h-10" />
                            <div className="ml-3">
                              <h3 className="font-bold text-gray-300">{item.name}</h3>
                              <p className="text-gray-600 text-xs">{item.username}</p>
                            </div>
                          </>
                        ) : (
                          <>
                            <span className="text-xl">{item.icon}</span>
                            <div className="ml-3">
                              <h3 className="font-bold text-gray-300">{item.name}</h3>
                            </div>
                          </>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </main>
      
      {/* Navigation */}
      <Navigation />
    </div>
  );
}