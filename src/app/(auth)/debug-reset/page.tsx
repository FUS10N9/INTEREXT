/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Logo from '@/components/Logo';

export default function DebugReset() {
  const [urlInfo, setUrlInfo] = useState<any>({});
  const router = useRouter();

  useEffect(() => {
    setUrlInfo({
      href: window.location.href,
      origin: window.location.origin,
      pathname: window.location.pathname,
      search: window.location.search,
      hash: window.location.hash,
      searchParams: Object.fromEntries(new URLSearchParams(window.location.search)),
      hashParams: window.location.hash.includes('#') 
        ? Object.fromEntries(new URLSearchParams(window.location.hash.substring(1)))
        : {}
    });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Logo size="lg" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reset Link Debugger</h1>
          <p className="text-gray-600">Debugging information for password reset links</p>
        </div>
        
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">URL Information</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <pre className="text-sm text-gray-700 overflow-x-auto">
                {JSON.stringify(urlInfo, null, 2)}
              </pre>
            </div>
          </div>
          
          <div className="flex gap-4 mt-6">
            <button
              onClick={() => router.push('/sign-in')}
              className="flex-1 py-3 px-4 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Back to Sign In
            </button>
            <button
              onClick={() => router.push('/reset-password')}
              className="flex-1 py-3 px-4 bg-gray-600 text-white font-medium rounded-xl hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Reset Password Page
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}