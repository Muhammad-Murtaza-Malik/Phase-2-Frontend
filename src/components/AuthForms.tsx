import React, { useState } from 'react';
import { useRouter } from 'next/router';
import api from '@/services/api';
import authService from '@/services/auth';

interface AuthFormProps {
  type: 'login' | 'register';
}

const AuthForms: React.FC<AuthFormProps> = ({ type }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (type === 'register' && password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      if (type === 'login') {
        // Use the API service for login
        const data = await api.login(email, password);
        // Store the token in localStorage
        localStorage.setItem('access_token', data.access_token);

        // Redirect to dashboard
        router.push('/');
      } else if (type === 'register') {
        // Use the API service for registration
        await api.register(email, password);

        // After successful registration, redirect to login page
        router.push('/login');
      }
    } catch (err: any) {
      if (err.response?.status === 409) {
        setError('A user with this email already exists. Please try logging in instead.');
      } else if (err.response?.status === 401) {
        setError('Invalid credentials. Please check your email and password.');
      } else {
        setError('An error occurred during authentication. Please try again.');
      }
      console.error(err);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon-container">
            <span className="auth-icon">
              {type === 'login' ? '🔐' : '📝'}
            </span>
          </div>
          <h2 className="auth-title">
            {type === 'login' ? 'Welcome Back!' : 'Join Us Today!'}
          </h2>
          <p className="auth-subtitle">
            {type === 'login'
              ? 'Sign in to get things done'
              : 'Create an account to start organizing'}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <div className="error-message">
              <div className="flex">
                <div className="flex-shrink-0">
                  <span>⚠️</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}
          <input type="hidden" name="remember" value="true" />
          <div className="space-y-4">
            <div className="input-group">
              <label htmlFor="email-address" className="input-label">
                Email Address
              </label>
              <div className="input-wrapper">
                <span className="input-icon">📧</span>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="auth-input"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="password" className="input-label">
                Password
              </label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="auth-input"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {type === 'register' && (
              <div className="input-group">
                <label htmlFor="confirm-password" className="input-label">
                  Confirm Password
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">🔒</span>
                  <input
                    id="confirm-password"
                    name="confirm-password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="auth-input"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            )}
          </div>

          <div>
            <button
              type="submit"
              className="submit-button"
            >
              <span className="submit-button-icon">🔑</span>
              {type === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </div>

          <div className="switch-form-link">
            <p className="text-sm text-gray-600">
              {type === 'login'
                ? "Don't have an account? "
                : "Already have an account? "}
              <a
                href={type === 'login' ? '/register' : '/login'}
              >
                {type === 'login' ? 'Sign up' : 'Sign in'}
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthForms;