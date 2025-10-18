'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';

export default function ChatList() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!loggedIn) {
      router.push('/');
    }
    setIsLoggedIn(loggedIn);
  }, [router]);

  // Sample contacts data - in a real app, this would come from your database
  const contacts = [
    { id: 1, name: 'Alex Morgan', username: '@alex_m', lastMessage: 'See you tonight!', time: '10:33 AM', unread: 0, online: true },
    { id: 2, name: 'Sam Wilson', username: '@sam_w', lastMessage: 'Coffee tomorrow?', time: '9:15 AM', unread: 2, online: false },
    { id: 3, name: 'Taylor Swift', username: '@tswift', lastMessage: 'Concert was amazing!', time: 'Yesterday', unread: 0, online: false },
    { id: 4, name: 'Chris Evans', username: '@chris_e', lastMessage: 'Avengers forever!', time: 'Yesterday', unread: 1, online: true },
    { id: 5, name: 'Emma Watson', username: '@emma_w', lastMessage: 'Book recommendation?', time: 'Wed', unread: 0, online: false },
  ];

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="py-6 px-4 border-b border-orange-500">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-900">Chats</h1>
          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600 dark:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </header>

      {/* Search */}
      <div className="px-4 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search chats..."
              className="w-full px-4 py-3 pl-10 bg-white/50 backdrop-blur-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-800/50 dark:border-gray-700 dark:text-gray-100"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 absolute left-3 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Contacts List */}
      <main className="px-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-2 fade-in">
            {contacts.map((contact, index) => (
              <motion.div
                key={contact.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push(`/chat/${contact.id}`)}
                className="flex items-center p-4 bg-white rounded-2xl shadow-lg cursor-pointer hover:bg-gray-50 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                <div className="relative">
                  <div className="bg-gray-200 border-2 border-dashed rounded-full w-12 h-12 dark:bg-slate-700" />
                  {contact.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-800"></div>
                  )}
                </div>
                <div className="ml-4 flex-1">
                  <div className="flex justify-between">
                    <h3 className="font-bold text-gray-900 dark:text-gray-100">{contact.name}</h3>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{contact.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <p className="text-gray-600 text-sm truncate max-w-[70%] dark:text-gray-300">{contact.lastMessage}</p>
                    {contact.unread > 0 && (
                      <span className="bg-orange-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center dark:bg-orange-700">
                        {contact.unread}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* Navigation */}
      <Navigation />
    </div>
  );
}