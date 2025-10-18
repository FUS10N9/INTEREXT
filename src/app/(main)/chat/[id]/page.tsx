'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';

export default function Chat({ params }: { params: { id: string } }) {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [contact, setContact] = useState({ name: 'Alex Morgan', username: '@alex_m', online: true });
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Alex Morgan', content: 'Hey! Are you still up for the movie tonight?', time: '10:30 AM', isOwn: false },
    { id: 2, sender: 'You', content: 'Yes, I am! Looking forward to it', time: '10:32 AM', isOwn: true },
    { id: 3, sender: 'Alex Morgan', content: 'Great! Meet me at the entrance at 6 PM', time: '10:33 AM', isOwn: false },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const router = useRouter();
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  useEffect(() => {
    // Check if user is logged in
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!loggedIn) {
      router.push('/');
    }
    setIsLoggedIn(loggedIn);
    
    // In a real app, you would fetch the contact and messages based on the ID
    // For now, we'll use sample data
    if (params.id) {
      // Simulate fetching different contacts based on ID
      const contacts = [
        { id: '1', name: 'Alex Morgan', username: '@alex_m', online: true },
        { id: '2', name: 'Sam Wilson', username: '@sam_w', online: false },
        { id: '3', name: 'Taylor Swift', username: '@tswift', online: false },
        { id: '4', name: 'Chris Evans', username: '@chris_e', online: true },
        { id: '5', name: 'Emma Watson', username: '@emma_w', online: false },
      ];
      
      const foundContact = contacts.find(c => c.id === params.id);
      if (foundContact) {
        setContact(foundContact);
        
        // Simulate different conversation based on contact
        if (params.id === '2') {
          setMessages([
            { id: 1, sender: 'Sam Wilson', content: 'Hey! Want to grab coffee tomorrow?', time: '9:15 AM', isOwn: false },
            { id: 2, sender: 'You', content: 'Sure, what time works for you?', time: '9:20 AM', isOwn: true },
            { id: 3, sender: 'Sam Wilson', content: 'How about 10 AM at Starbucks downtown?', time: '9:22 AM', isOwn: false },
          ]);
        } else if (params.id === '3') {
          setMessages([
            { id: 1, sender: 'Taylor Swift', content: 'Did you watch the concert last night?', time: 'Yesterday', isOwn: false },
            { id: 2, sender: 'You', content: 'Yes! It was absolutely amazing!', time: 'Yesterday', isOwn: true },
          ]);
        } else if (params.id === '4') {
          setMessages([
            { id: 1, sender: 'Chris Evans', content: 'Have you seen the latest Marvel movie?', time: '11:30 AM', isOwn: false },
            { id: 2, sender: 'You', content: 'Not yet, but I heard it\'s great!', time: '11:35 AM', isOwn: true },
          ]);
        } else if (params.id === '5') {
          setMessages([
            { id: 1, sender: 'Emma Watson', content: 'What book are you reading currently?', time: '2:15 PM', isOwn: false },
            { id: 2, sender: 'You', content: 'I\'m reading a sci-fi novel. Really interesting!', time: '2:20 PM', isOwn: true },
          ]);
        }
      }
    }
  }, [router, params.id]);

  useEffect(() => {
    // Scroll to bottom of messages
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;
    
    const message = {
      id: messages.length + 1,
      sender: 'You',
      content: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwn: true
    };
    
    setMessages([...messages, message]);
    setNewMessage('');
    
    // Simulate reply after a delay
    setTimeout(() => {
      const replies = [
        "Sounds good!",
        "Can't wait!",
        "See you there!",
        "Looking forward to it!",
        "That works for me!",
        "Got it!",
        "Thanks for letting me know!",
        "I'll be there!",
        "Count me in!",
        "Awesome!"
      ];
      
      const reply = {
        id: messages.length + 2,
        sender: contact.name,
        content: replies[Math.floor(Math.random() * replies.length)],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOwn: false
      };
      
      setMessages(prev => [...prev, reply]);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="py-4 px-4 border-b border-gray-200 bg-white/80 backdrop-blur-lg">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <button 
              onClick={() => router.push('/chat/list')}
              className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
            </button>
            <div className="flex items-center">
              <div className="bg-gray-200 border-2 border-dashed rounded-full w-10 h-10" />
              <div className="ml-3">
                <h1 className="font-bold text-gray-900">{contact.name}</h1>
                <p className="text-xs text-gray-600">{contact.online ? 'Online' : 'Offline'}</p>
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <button className="p-2 rounded-full hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Messages */}
      <main className="pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4 py-6 staggered-fade-in">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-xs md:max-w-md px-4 py-2 rounded-2xl ${
                  message.isOwn 
                    ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-br-none' 
                    : 'bg-white text-gray-800 rounded-bl-none dark:bg-gray-800 dark:text-gray-100'
                }`}>
                  <p>{message.content}</p>
                  <p className={`text-xs mt-1 ${message.isOwn ? 'text-orange-100' : 'text-gray-500 dark:text-gray-400'}`}>
                    {message.time}
                  </p>
                </div>
              </motion.div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </main>

      {/* Message Input */}
      <footer className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-end bg-gray-100 rounded-2xl p-2 fade-in">
            <button className="p-2 text-gray-600 hover:text-gray-900">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="flex-1 bg-transparent border-0 focus:ring-0 resize-none max-h-32 py-2 px-2"
              rows={1}
            />
            <button 
              onClick={handleSendMessage}
              disabled={newMessage.trim() === ''}
              className={`p-2 rounded-full ${newMessage.trim() === '' ? 'text-gray-400' : 'text-orange-600 hover:text-orange-800'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </footer>
      
      {/* Navigation */}
      <Navigation />
    </div>
  );
}