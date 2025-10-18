'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import MapTilerMap from '@/components/MapTilerMap';
import { samplePosts } from "./sample-posts";

export default function Discover() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [nearbyPosts, setNearbyPosts] = useState<any[]>([]);
  const [userLocation, setUserLocation] = useState<[number, number]>([0, 0]);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!loggedIn) {
      router.push('/');
    }
    setIsLoggedIn(loggedIn);
    
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.longitude, position.coords.latitude]);
        },
        (error) => {
          console.error('Error getting location:', error);
          // Default to a sample location if geolocation fails
          setUserLocation([-73.935242, 40.730610]); // New York City
        }
      );
    } else {
      // Default to a sample location if geolocation is not supported
      setUserLocation([-73.935242, 40.730610]); // New York City
    }
    
    // Load posts from localStorage
    const loadPosts = () => {
      try {
        const postsData = localStorage.getItem('interext_posts');
        if (postsData) {
          const parsedPosts = JSON.parse(postsData);
          if (Array.isArray(parsedPosts)) {
            setNearbyPosts(parsedPosts);
          } else {
            console.warn('Stored posts data is not an array, resetting to empty array');
            setNearbyPosts([]);
          }
        } else {
          // Initialize with sample posts if no data exists
          setNearbyPosts(samplePosts);
        }
      } catch (error) {
        console.error('Error parsing posts from localStorage:', error);
        // Initialize with sample posts if parsing fails
        setNearbyPosts(samplePosts);
      }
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

  const handleMarkerClick = (postId: number) => {
    // Scroll to the corresponding post when a marker is clicked
    const element = document.getElementById(`post-${postId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Add a temporary highlight effect
      element.classList.add('ring-2', 'ring-orange-500');
      setTimeout(() => {
        element.classList.remove('ring-2', 'ring-orange-500');
      }, 2000);
    }
  };

  if (!isLoggedIn) {
    return null;
  }

  // Prepare markers for the map
  const mapMarkers = nearbyPosts.map(post => ({
    id: post.id,
    position: [post.longitude || userLocation[0] + (Math.random() - 0.5) * 0.01, 
              post.latitude || userLocation[1] + (Math.random() - 0.5) * 0.01] as [number, number],
    mood: post.mood,
    icon: post.icon,
    color: post.mood === 'Movie' ? 'bg-red-500' : 
           post.mood === 'Café' ? 'bg-amber-500' : 
           post.mood === 'Park' ? 'bg-green-500' : 
           post.mood === 'Dinner' ? 'bg-purple-500' : 
           post.mood === 'Gaming' ? 'bg-blue-500' : 'bg-gray-500'
  }));

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="py-6 px-4 border-b border-orange-500">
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
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-900">Discover</h1>
          <div className="w-10"></div> {/* Spacer for alignment */}
        </div>
      </header>

      {/* MapTiler Map */}
      <div className="px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-4 mb-6 fade-in dark:bg-slate-800">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Nearby Map</h2>
              <span className="text-sm text-gray-500 dark:text-gray-400">Live</span>
            </div>
            
            <MapTilerMap 
              center={userLocation}
              zoom={13}
              markers={mapMarkers}
              onMarkerClick={handleMarkerClick}
            />
            
            {/* Map Legend */}
            <div className="mt-3 flex flex-wrap gap-2">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-600 rounded-full mr-1"></div>
                <span className="text-xs text-gray-600 dark:text-gray-300">You</span>
              </div>
              {Array.from(new Set(nearbyPosts.map(post => post.mood))).map((mood, index) => {
                const color = mood === 'Movie' ? 'bg-red-500' : 
                             mood === 'Café' ? 'bg-amber-500' : 
                             mood === 'Park' ? 'bg-green-500' : 
                             mood === 'Dinner' ? 'bg-purple-500' : 
                             mood === 'Gaming' ? 'bg-blue-500' : 'bg-gray-500';
                const icon = mood === 'Movie' ? '🎬' : 
                            mood === 'Café' ? '☕' : 
                            mood === 'Park' ? '🌳' : 
                            mood === 'Dinner' ? '🍽️' : 
                            mood === 'Gaming' ? '🎮' : '📍';
                
                return (
                  <div key={index} className="flex items-center">
                    <div className={`w-3 h-3 ${color} rounded-full mr-1`}></div>
                    <span className="text-xs text-gray-600 dark:text-gray-300">{mood}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 fade-in dark:text-gray-900">Nearby Vibes</h2>
            
            <div className="space-y-4 staggered-fade-in">
              {nearbyPosts.length > 0 ? (
                nearbyPosts.map((post) => (
                  <motion.div
                    key={post.id}
                    id={`post-${post.id}`}
                    whileHover={{ y: -5 }}
                    className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-6 fade-in dark:bg-slate-900/0"
                  >
                    <div className="flex items-start">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                      <div className="ml-4 flex-1">
                        <div className="flex justify-between">
                          <h3 className="font-bold text-gray-900 dark:text-gray-100">{post.user}</h3>
                          <span className="text-sm text-gray-900 dark:text-gray-700">{new Date(post.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <div className="flex items-center mt-1">
                          <span className="text-lg mr-2">{post.icon}</span>
                          <span className="font-medium text-orange-600 dark:text-orange-500">{post.mood}</span>
                        </div>
                        <p className="text-gray-600 mt-2 dark:text-gray-800">{post.description}</p>
                        <div className="flex items-center mt-3 text-sm text-gray-400 dark:text-gray-800">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span>{post.location}</span>
                        </div>
                        <div className="mt-3">
                          <span className="text-sm text-gray-500 dark:text-gray-800">
                            {post.participantsJoined}/{post.participantsNeeded} people joined
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <button 
                        onClick={() => handleJoinVibe(post.id)}
                        className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors dark:bg-orange-700 dark:hover:bg-orange-800"
                      >
                        I&apos;m In
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                // Sample nearby posts (fallback when no posts exist)
                [
                  {
                    id: 1,
                    user: 'Alex Morgan',
                    mood: 'Movie',
                    icon: '🎬',
                    description: 'Watching Dune 2 at PVR City Center around 6 PM — looking for 2 people to join!',
                    time: '6:00 PM',
                    location: 'PVR City Center',
                    distance: '0.3 km',
                    participantsNeeded: 2,
                    participantsJoined: 0,
                  },
                  {
                    id: 2,
                    user: 'Sam Wilson',
                    mood: 'Café',
                    icon: '☕',
                    description: 'Grabbing coffee at Starbucks downtown — anyone nearby want to join?',
                    time: '3:30 PM',
                    location: 'Starbucks Downtown',
                    distance: '0.7 km',
                    participantsNeeded: 3,
                    participantsJoined: 1,
                  },
                  {
                    id: 3,
                    user: 'Taylor Swift',
                    mood: 'Park',
                    icon: '🌳',
                    description: 'Going for a walk in Central Park — perfect weather for it!',
                    time: '5:00 PM',
                    location: 'Central Park',
                    distance: '1.2 km',
                    participantsNeeded: 5,
                    participantsJoined: 2,
                  },
                  {
                    id: 4,
                    user: 'Chris Evans',
                    mood: 'Dinner',
                    icon: '🍽️',
                    description: 'Looking for someone to share a pizza at Giorno\'s — 50% off today!',
                    time: '8:00 PM',
                    location: 'Giorno\'s Pizza',
                    distance: '0.5 km',
                    participantsNeeded: 1,
                    participantsJoined: 0,
                  },
                  {
                    id: 5,
                    user: 'Emma Watson',
                    mood: 'Gaming',
                    icon: '🎮',
                    description: 'Playing Valorant online — looking for teammates!',
                    time: '9:00 PM',
                    location: 'Online',
                    distance: 'Remote',
                    participantsNeeded: 3,
                    participantsJoined: 1,
                  },
                ].map((post) => (
                  <motion.div
                    key={post.id}
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-2xl shadow-lg p-6 dark:bg-slate-800"
                  >
                    <div className="flex items-start">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                      <div className="ml-4 flex-1">
                        <div className="flex justify-between">
                          <h3 className="font-bold text-gray-900 dark:text-gray-100">{post.user}</h3>
                          <span className="text-sm text-gray-500 dark:text-gray-400">{post.time}</span>
                        </div>
                        <div className="flex items-center mt-1">
                          <span className="text-lg mr-2">{post.icon}</span>
                          <span className="font-medium text-orange-600 dark:text-green-300">{post.mood}</span>
                        </div>
                        <p className="text-gray-600 mt-2 dark:text-gray-400">{post.description}</p>
                        <div className="flex items-center mt-3 text-sm text-gray-500 dark:text-gray-400">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span>{post.location} • {post.distance} away</span>
                        </div>
                        <div className="mt-3">
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {post.participantsJoined}/{post.participantsNeeded} people joined
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <button 
                        onClick={() => handleJoinVibe(post.id)}
                        className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                      >
                        I&apos;m In
                      </button>
                    </div>
                  </motion.div>
                ))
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