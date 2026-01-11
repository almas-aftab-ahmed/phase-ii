'use client';

import { useAuthContext } from '@/components/AuthProvider';
import Link from 'next/link';

interface NavbarProps {
  user?: {
    name?: string;
  };
}

export default function Navbar({ user }: NavbarProps) {
  const { logout, isAuthenticated } = useAuthContext();

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 py-4 px-6 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="h-10 w-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">FT</span>
          </div>
          <Link href="/">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              FlowTask
            </h1>
          </Link>
        </div>
        
        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            <>
              <span className="text-gray-700 hidden md:block">
                Hi, {user?.name || 'User'}!
              </span>
              <Link 
                href="/dashboard" 
                className="hidden md:block text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              >
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="text-gray-600 hover:text-indigo-600 transition-colors font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex space-x-4">
              <Link 
                href="/login" 
                className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              >
                Login
              </Link>
              <Link 
                href="/signup" 
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-full hover:opacity-90 transition-all duration-300 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 text-sm font-medium"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}