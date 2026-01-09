// frontend/src/components/ProtectedRoute.tsx
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import authService from '../services/auth';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = () => {
      const authenticated = authService.isAuthenticated();
      setIsAuthenticated(authenticated);

      if (!authenticated) {
        // Redirect to login if not authenticated
        router.push('/login');
      } else {
        setIsCheckingAuth(false);
      }
    };

    // Wait for the component to mount before checking authentication
    checkAuth();
  }, [router]);

  // Show loading spinner while checking authentication status
  if (isCheckingAuth || !authService.isAuthenticated()) {
    return (
      <div className="layout-container flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner">
            <div className="spinner-circle">
              <span className="spinner-icon">⏳</span>
            </div>
          </div>
          <p className="mt-4 text-lg font-medium text-gray-700">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // If authenticated, render the protected content
  return <>{children}</>;
};

export default ProtectedRoute;