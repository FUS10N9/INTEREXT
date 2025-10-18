'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Logo from '@/components/Logo';
import Image from 'next/image';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // For demo purposes, we'll simulate login state
  useEffect(() => {
    // In a real app, this would check actual auth state
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

  // Mood options for the dashboard
  const moodOptions = [
    { id: 1, name: 'Movie', icon: '🎬', color: 'from-red-400 to-orange-500' },
    { id: 2, name: 'Cab', icon: '🚖', color: 'from-blue-400 to-indigo-500' },
    { id: 3, name: 'Park', icon: '🌳', color: 'from-green-400 to-emerald-500' },
    { id: 4, name: 'Café', icon: '☕', color: 'from-amber-400 to-yellow-500' },
    { id: 5, name: 'Gaming', icon: '🎮', color: 'from-purple-400 to-fuchsia-500' },
    { id: 6, name: 'Dinner', icon: '🍽️', color: 'from-rose-400 to-pink-500' },
  ];

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md w-full"
        >
          <div className="flex justify-center mb-6">
           <Image src="/logo.svg" alt="Interext Logo" width={65} height={65} />
          </div>
          <h1 className="text-4xl font-bold text-black mb-2" color='#000'>Interext</h1>
          <p className="text-gray-600 mb-8">
            Discover, Connect, and Vibe Nearby
          </p>
          
          <div className="space-y-4">
            <Link 
              href="/sign-in"
              className="block w-full py-3 px-4 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Sign In
            </Link>
            
            <Link 
              href="/sign-up"
              className="block w-full py-3 px-4 bg-white text-white font-medium rounded-xl border border-indigo-200 hover:bg-indigo-50 transition-colors"
            >
              Create Account
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="py-6 px-4 border-b border-gray-200">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
           <Image src="/logo.svg" alt="Interext Logo" width={50} height={50} />
            <h1 className="text-2xl font-bold text-gray-900">Interext</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome, </h2>
            <p className="text-gray-600 mb-8">What are you up to today?</p>
            
            {/* Mood Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {moodOptions.map((mood) => (
                <motion.div
                  key={mood.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className={`bg-gradient-to-r ${mood.color} rounded-2xl shadow-lg p-6 cursor-pointer`}
                >
                  <div className="text-3xl mb-2">{mood.icon}</div>
                  <h3 className="text-xl font-semibold text-white">{mood.name}</h3>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}