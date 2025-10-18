'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';

// Define types for notifications
type Notification = {
  id: number;
  user: string;
  action: string;
  time: string;
  read: boolean;
  icon: string;
  postId?: number;
};

export default function Notifications() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!loggedIn) {
      router.push('/');
    }
    setIsLoggedIn(loggedIn);

    // Load sample notifications
    const sampleNotifications: Notification[] = [
      {
        id: 1,
        user: 'Alex Morgan',
        action: 'joined your movie night',
        time: '2 min ago',
        read: false,
        icon: '🎬',
        postId: 101
      },
      {
        id: 2,
        user: 'Sam Wilson',
        action: 'commented on your post',
        time: '15 min ago',
        read: true,
        icon: '💬',
        postId: 102
      },
      {
        id: 3,
        user: 'Taylor Swift',
        action: 'started following you',
        time: '1 hour ago',
        read: false,
        icon: '👤'
      },
      {
        id: 4,
        user: 'Chris Evans',
        action: 'liked your photo',
        time: '3 hours ago',
        read: true,
        icon: '❤️'
      },
      {
        id: 5,
        user: 'Emma Watson',
        action: 'mentioned you in a comment',
        time: '5 hours ago',
        read: false,
        icon: '💬',
        postId: 103
      },
      {
        id: 6,
        user: 'John Doe',
        action: 'shared your post',
        time: '1 day ago',
        read: true,
        icon: '🔄'
      },
      {
        id: 7,
        user: 'Jane Smith',
        action: 'sent you a message',
        time: '2 days ago',
        read: false,
        icon: '✉️'
      }
    ];
    
    setNotifications(sampleNotifications);
  }, [router]);

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
  };

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    
    // Navigate based on notification type
    if (notification.postId) {
      // In a real app, this would navigate to the specific post
      alert(`Navigating to post ${notification.postId}`);
      // router.push(`/post/${notification.postId}`);
    } else {
      // For other notifications, maybe navigate to user profile
      alert(`Viewing ${notification.user}'s profile`);
      // router.push(`/profile?user=${encodeURIComponent(notification.user)}`);
    }
  };

  if (!isLoggedIn) {
    return null;
  }

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="py-6 px-4 border-b border-gray-200">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <button 
            onClick={() => router.back()}
            className="flex items-center text-gray-600 hover:text-gray-900 dark:text-gray-900 dark:hover:text-gray-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back
          </button>
          <h1 className="text-xl font-bold text-gray-900">Notifications</h1>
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
            {/* Header with mark all as read */}
            <div className="flex justify-between items-center mb-6 fade-in">
              <h2 className="text-lg font-bold text-gray-900">
                Notifications {unreadCount > 0 && (
                  <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full ml-2">
                    {unreadCount} unread
                  </span>
                )}
              </h2>
              {unreadCount > 0 && (
                <button 
                  onClick={markAllAsRead}
                  className="text-sm text-indigo-600 hover:text-indigo-800"
                >
                  Mark all as read
                </button>
              )}
            </div>

            {/* Notifications List */}
            <div className="space-y-4 staggered-fade-in">
              {notifications.length > 0 ? (
                notifications.map((notification) => (
                  <motion.div
                    key={notification.id}
                    whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
                    className={`bg-white/50 backdrop-blur-lg rounded-2xl shadow-lg p-4 cursor-pointer dark:bg-gray-800/50 ${
                      !notification.read ? 'border-l-4 border-indigo-500' : ''
                    }`}
                    onClick={() => handleNotificationClick(notification)}
                  >
                    <div className="flex items-start">
                      <span className="text-2xl mr-4 mt-1">{notification.icon}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          <span className="font-bold">{notification.user}</span> {notification.action}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                      </div>
                      {!notification.read && (
                        <span className="ml-2 inline-block w-3 h-3 bg-indigo-600 rounded-full mt-2"></span>
                      )}
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-12 fade-in">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">No notifications</h3>
                  <p className="mt-1 text-gray-500">You&apos;re all caught up!</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>
      
      {/* Navigation */}
      <Navigation />
    </div>
  );
}