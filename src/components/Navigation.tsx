'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export default function Navigation() {
  const pathname = usePathname();
  
  const navItems = [
    { name: 'Home', path: '/home' },
    { name: 'Discover', path: '/discover' },
    { name: 'Create', path: '/create-post' },
    { name: 'Chat', path: '/chat/list' },
    { name: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 z-10 dark:bg-slate-800 dark:border-slate-700">
      <div className="max-w-4xl mx-auto flex justify-around">
        {navItems.map((item, index) => (
          <motion.div
            key={item.path}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Link
              href={item.path}
              className={`flex flex-col items-center p-2 rounded-lg ${
                pathname === item.path || (item.name === 'Chat' && pathname?.startsWith('/chat'))
                  ? 'text-sky-600 dark:text-sky-400'
                  : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
              }`}
            >
              <div className="text-xl mb-1">
                {item.name === 'Home' && '🏠'}
                {item.name === 'Discover' && '🔍'}
                {item.name === 'Create' && '➕'}
                {item.name === 'Chat' && '💬'}
                {item.name === 'Profile' && '👤'}
              </div>
              <span className="text-xs">{item.name}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </nav>
  );
}