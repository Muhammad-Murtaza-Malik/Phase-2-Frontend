// frontend/src/components/Layout.tsx
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import authService from '../services/auth';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title = 'Todo App' }) => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = React.useState(true);

  React.useEffect(() => {
    setIsAuthenticated(authService.isAuthenticated());
    setIsCheckingAuth(false);
  }, []);

  const handleLogout = () => {
    authService.logout();
    if (typeof window !== 'undefined') {
      router.push('/login');
    }
  };

  if (isCheckingAuth) {
    return (
      <div className="layout-container flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner">
            <div className="spinner-circle">
              <span className="spinner-icon">⏳</span>
            </div>
          </div>
          <p className="mt-4 text-lg font-medium text-gray-700">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="layout-container">
      <Head>
        <title>{title}</title>
        <meta name="description" content="Todo application" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className="header">
        <div className="header-content">
          <Link href="/" className="logo">
            <span className="logo-icon">✅</span>
            TodoZen
          </Link>
          <nav>
            {isAuthenticated ? (
              <div className="nav-links">
                <Link href="/" className="nav-link">
                  <span className="nav-link-icon">🏠</span> Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="nav-link"
                >
                  <span className="nav-link-icon">🚪</span> Logout
                </button>
              </div>
            ) : (
              <div className="nav-links">
                <Link href="/login" className="nav-link">
                  <span className="nav-link-icon">🔐</span> Login
                </Link>
                <Link href="/register" className="nav-link">
                  <span className="nav-link-icon">📝</span> Register
                </Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      <main className="main-content">
        {children}
      </main>

      <footer className="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">© {new Date().getFullYear()} TodoZen. Stay organized, stay zen! 🧘‍♂️</p>
          <p className="text-xs mt-2 opacity-80">Made with ❤️ and ☕</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;