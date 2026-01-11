'use client';

import Link from 'next/link';
import { useAuthContext } from '@/components/AuthProvider';

export default function Home() {
  const { isAuthenticated } = useAuthContext();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 py-4 px-6 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="h-10 w-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">T</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Taskify
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <Link 
                href="/dashboard" 
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full hover:opacity-90 transition-all duration-300 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30"
              >
                Dashboard
              </Link>
            ) : (
              <div className="flex space-x-4">
                <Link 
                  href="/auth/login"
                  className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
                >
                  Login
                </Link>
                <Link 
                  href="/auth/signup"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full hover:opacity-90 transition-all duration-300 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 leading-tight">
            Organize your life. <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">One task at a time.</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Taskify helps you manage your tasks efficiently with a clean, intuitive interface that keeps you productive without the stress.
          </p>
          
          {!isAuthenticated && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/signup"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/40"
              >
                Get Started
              </Link>
              <Link
                href="/auth/login"
                className="bg-white/70 text-gray-800 px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100/90 transition-all duration-300 border border-gray-200/50 shadow-sm"
              >
                Login
              </Link>
            </div>
          )}
        </div>

        {/* Features Section */}
        <div className="mt-24 bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl p-8 max-w-5xl w-full border border-gray-200/50">
          <h2 className="text-3xl font-semibold text-gray-800 mb-10 text-center">Designed for Modern Productivity</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Simple & Clean",
                description: "Focus on your tasks without distractions",
                icon: "✨"
              },
              {
                title: "Smart Organization",
                description: "Intuitive tools to keep everything in place",
                icon: "🧠"
              },
              {
                title: "Cross-Device Sync",
                description: "Access your tasks anywhere, anytime",
                icon: "🔄"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group border border-gray-200/50 rounded-xl p-6 bg-white/50 hover:bg-white/80 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-lg text-indigo-600 mb-2 group-hover:text-purple-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800/80 backdrop-blur-sm text-white py-8 px-6 mt-16">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-300">© {new Date().getFullYear()} Taskify. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}