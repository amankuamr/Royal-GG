'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../contexts/AuthContext';
import styles from './signin.module.css';

export default function SignInPage() {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Check for specific credentials
      if (formData.email === 'amankumar' && formData.password === 'amankumar') {
        // Use the auth context login function
        login({ email: formData.email, username: 'amankumar' });
      } else if (!formData.email || !formData.password) {
        setError('Please fill in all fields');
      } else {
        setError('Invalid credentials. Use "amankumar" for both email and password.');
      }
    } catch (err) {
      setError('Sign in failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* Left Side - Casino Gaming Visual */}
      <div className={styles.leftSide}>
        <div className={styles.casinoVisual}>
          <div className={styles.visualOverlay}>
            <div className={styles.logo}>
              <div className={styles.logoIcon}>R</div>
              <span className={styles.logoText}>Royal GG</span>
            </div>
            <h1 className={styles.welcomeTitle}>Welcome to the Ultimate Gaming Experience</h1>
            <p className={styles.welcomeSubtitle}>
              Join thousands of players in the most exciting casino games. 
              Win big, play smart, and experience the thrill of victory.
            </p>
            <div className={styles.features}>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>🎰</span>
                <span>Premium Slots</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>💎</span>
                <span>Exclusive Games</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>🏆</span>
                <span>Big Jackpots</span>
              </div>
            </div>
          </div>
          <div className={styles.gamingElements}>
            <div className={styles.floatingCard}>♠️</div>
            <div className={styles.floatingCard}>♥️</div>
            <div className={styles.floatingCard}>♦️</div>
            <div className={styles.floatingCard}>♣️</div>
            <div className={styles.floatingChip}>💰</div>
            <div className={styles.floatingDice}>🎲</div>
          </div>
        </div>
      </div>

      {/* Right Side - Sign In Form */}
      <div className={styles.rightSide}>
        <div className={styles.formContainer}>
          <div className={styles.formHeader}>
            <h2 className={styles.formTitle}>Welcome Back</h2>
            <p className={styles.formSubtitle}>Sign in to your gaming account</p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            {error && (
              <div className={styles.errorMessage}>
                <span className={styles.errorIcon}>⚠️</span>
                {error}
              </div>
            )}

            <div className={styles.inputGroup}>
              <label htmlFor="email" className={styles.label}>Email Address</label>
              <input
                type="text"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={styles.input}
                placeholder="Enter amankumar"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password" className={styles.label}>Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={styles.input}
                placeholder="Enter amankumar"
                required
              />
            </div>

            <div className={styles.checkboxGroup}>
              <input
                type="checkbox"
                id="rememberMe"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleInputChange}
                className={styles.checkbox}
              />
              <label htmlFor="rememberMe" className={styles.checkboxLabel}>
                Remember me
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`${styles.submitButton} ${isLoading ? styles.loading : ''}`}
            >
              {isLoading ? (
                <>
                  <div className={styles.spinner}></div>
                  Signing In...
                </>
              ) : (
                <>
                  🎮 Sign In
                </>
              )}
            </button>

            <div className={styles.forgotPassword}>
              <Link href="/forgot-password" className={styles.link}>
                Forgot your password?
              </Link>
            </div>
          </form>

          <div className={styles.divider}>
            <span>or</span>
          </div>

          <div className={styles.socialButtons}>
            <button className={styles.socialButton}>
              <span className={styles.socialIcon}>🔗</span>
              Continue with Google
            </button>
            <button className={styles.socialButton}>
              <span className={styles.socialIcon}>📱</span>
              Continue with Discord
            </button>
          </div>

          <div className={styles.footer}>
            <p>
              Don't have an account?{' '}
              <Link href="/signup" className={styles.link}>
                Sign up here
              </Link>
            </p>
            <div className={styles.demoCredentials}>
              <small>Demo: Use "amankumar" for both email and password</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}