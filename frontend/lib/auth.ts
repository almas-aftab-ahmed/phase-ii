'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { parseJwt } from '@/lib/jwt';

// Custom hook to manage authentication state
export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [user, setUser] = useState<any>(null); // In a real app, define a proper User type
  const router = useRouter();

  // Check authentication status on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // Decode the JWT token to get user info
      const decodedToken = parseJwt(token);
      if (decodedToken) {
        setIsAuthenticated(true);
        setUser({
          email: decodedToken.email || decodedToken.sub, // 'sub' is often used as the subject (user ID)
          name: decodedToken.name,
          id: decodedToken.userId || decodedToken.sub,
        });
      } else {
        setIsAuthenticated(false);
      }
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      // Call your login API (this will proxy to the backend)
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.token);

        // Decode the JWT token to get user info
        const decodedToken = parseJwt(data.token);
        if (decodedToken) {
          setIsAuthenticated(true);
          setUser({
            email: decodedToken.email || decodedToken.sub, // 'sub' is often used as the subject (user ID)
            name: decodedToken.name,
            id: decodedToken.userId || decodedToken.sub,
          });
        }

        router.push('/dashboard');
        return { success: true };
      } else {
        const error = await response.json();
        return { success: false, error: error.message };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'An unexpected error occurred' };
    }
  };

  const logout = async () => {
    try {
      // Call the logout API to invalidate the token on the server
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
    } catch (error) {
      console.error('Logout API error:', error);
    } finally {
      // Remove the token from localStorage regardless of API response
      localStorage.removeItem('token');
      setIsAuthenticated(false);
      setUser(null);
      router.push('/');
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      // Call your registration API (this will proxy to the backend)
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.token);

        // Decode the JWT token to get user info
        const decodedToken = parseJwt(data.token);
        if (decodedToken) {
          setIsAuthenticated(true);
          setUser({
            email: decodedToken.email || decodedToken.sub, // 'sub' is often used as the subject (user ID)
            name: decodedToken.name,
            id: decodedToken.userId || decodedToken.sub,
          });
        }

        router.push('/dashboard');
        return { success: true };
      } else {
        const error = await response.json();
        return { success: false, error: error.message };
      }
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'An unexpected error occurred' };
    }
  };

  return {
    isAuthenticated,
    user,
    login,
    logout,
    register,
  };
};