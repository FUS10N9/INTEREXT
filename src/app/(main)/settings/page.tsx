'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import { useTheme } from '@/contexts/ThemeContext';

export default function Settings() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!loggedIn) {
      router.push('/');
      return;
    }
    setIsLoggedIn(loggedIn);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    router.push('/');
  };

  const handleChangePassword = () => {
    alert('Password change functionality would be implemented here');
    // In a real app, this would open a modal or navigate to a password change page
  };

  const handleUpdateEmail = () => {
    alert('Email update functionality would be implemented here');
    // In a real app, this would open a modal or navigate to an email update page
  };

  const handleProfileVisibilityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    alert(`Profile visibility changed to: ${e.target.value}`);
    // In a real app, this would update the user's privacy settings
  };

  const handleDeleteAccount = () => {
    setShowDeleteConfirmation(true);
  };

  const confirmDeleteAccount = () => {
    // In a real app, this would make an API call to delete the user's account
    alert('Account deleted successfully');
    handleLogout();
  };

  const cancelDeleteAccount = () => {
    setShowDeleteConfirmation(false);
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
            className="flex items-center text-gray-600 hover:text-gray-900 dark:text-black dark:hover:text-gray-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back
          </button>
          <h1 className="text-xl font-bold text-gray-900 dark:text-black-100">Settings</h1>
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
            {/* Appearance Settings */}
            <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-6 fade-in dark:bg-slate-800/50">
              <h2 className="text-lg font-bold text-gray-900 mb-4 dark:text-gray-100">Appearance</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-gray-100">Theme</h3>
                    <p className="text-sm text-gray-400 dark:text-gray-400">Choose light or dark mode</p>
                  </div>
                  <button 
                    onClick={toggleTheme}
                    className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 dark:bg-gray-100"
                    aria-label="Toggle theme"
                  >
                    <span className="sr-only">Toggle theme</span>
                    <span
                      className={`${
                        theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
                      } inline-block h-4 w-4 transform rounded-full bg-gray-700 transition-transform flex items-center justify-center`}
                    >
                      {theme === 'dark' ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-orange-400" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-orange-400" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                        </svg>
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </div>
            
            {/* Account Settings */}
            <div className="bg-white/50 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-6 fade-in dark:bg-slate-800/50">
              <h2 className="text-lg font-bold text-gray-900 mb-4 dark:text-gray-100">Account Settings</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-gray-100">Password</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-800">Change your password</p>
                  </div>
                  <button 
                    onClick={handleChangePassword}
                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-700"
                  >
                    Change
                  </button>
                </div>
                
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-gray-100">Email</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-800">Update your email address</p>
                  </div>
                  <button 
                    onClick={handleUpdateEmail}
                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-700"
                  >
                    Update
                  </button>
                </div>
              </div>
            </div>
            
            {/* Privacy Settings */}
            <div className="bg-white/50 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-6 fade-in dark:bg-slate-800/50">
              <h2 className="text-lg font-bold text-gray-900 mb-4 dark:text-gray-100">Privacy Settings</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-gray-100">Profile Visibility</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-800">Who can see your profile</p>
                  </div>
                  <select 
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
                    onChange={handleProfileVisibilityChange}
                  >
                    <option>Public</option>
                    <option>Friends Only</option>
                    <option>Private</option>
                  </select>
                </div>
              </div>
            </div>
            
            {/* Danger Zone */}
            <div className="bg-white/50 backdrop-blur-lg rounded-2xl shadow-lg p-6 fade-in dark:bg-slate-800/50">
              <h2 className="text-lg font-bold text-gray-900 mb-4 dark:text-gray-100">Danger Zone</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-red-600 dark:text-red-400">Delete Account</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Permanently delete your account</p>
                  </div>
                  <button 
                    onClick={handleDeleteAccount}
                    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors dark:bg-orange-700 dark:hover:bg-orange-800"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
            
            {/* Delete Confirmation Modal */}
            {showDeleteConfirmation && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl shadow-xl p-6 max-w-md w-full dark:bg-slate-800">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 dark:text-gray-100">Delete Account</h3>
                  <p className="text-gray-600 mb-6 dark:text-gray-300">
                    Are you sure you want to delete your account? This action cannot be undone.
                  </p>
                  <div className="flex space-x-3">
                    <button
                      onClick={cancelDeleteAccount}
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors dark:border-slate-600 dark:text-gray-100 dark:bg-slate-700 dark:hover:bg-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={confirmDeleteAccount}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors dark:bg-red-700 dark:hover:bg-red-800"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
            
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