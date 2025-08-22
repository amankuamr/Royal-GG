'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../contexts/AuthContext';
import styles from './signup.module.css';

export default function SignUpPage() {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    subscribeNewsletter: false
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

  const validateForm = () => {
    if (!formData.username.trim()) {
      setError('Username is required');
      return false;
    }
    if (!formData.email.trim()) {
      setError('Email is required');
      return false;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    if (!formData.agreeToTerms) {
      setError('You must agree to the Terms of Service');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Use the auth context login function
      login({ 
        username: formData.username,
        email: formData.email 
      });
    } catch (err) {
      setError('Registration failed. Please try again.');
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
            <h1 className={styles.welcomeTitle}>Join the Elite Gaming Community</h1>
            <p className={styles.welcomeSubtitle}>
              Create your account and unlock access to premium casino games, 
              exclusive tournaments, and incredible rewards.
            </p>
            <div className={styles.benefits}>
              <div className={styles.benefit}>
                <span className={styles.benefitIcon}>🎁</span>
                <div>
                  <h3>Welcome Bonus</h3>
                  <p>Get 100% bonus on first deposit</p>
                </div>
              </div>
              <div className={styles.benefit}>
                <span className={styles.benefitIcon}>🏅</span>
                <div>
                  <h3>VIP Program</h3>
                  <p>Exclusive perks and rewards</p>
                </div>
              </div>
              <div className={styles.benefit}>
                <span className={styles.benefitIcon}>🔒</span>
                <div>
                  <h3>Secure Gaming</h3>
                  <p>Safe and fair gameplay</p>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.gamingElements}>
            <div className={styles.floatingChip}>🎰</div>
            <div className={styles.floatingCard}>💎</div>
            <div className={styles.floatingDice}>🎲</div>
            <div className={styles.floatingCoin}>🪙</div>
            <div className={styles.floatingTrophy}>🏆</div>
          </div>
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className={styles.rightSide}>
        <div className={styles.formContainer}>
          <div className={styles.formHeader}>
            <h2 className={styles.formTitle}>Join the Game</h2>
            <p className={styles.formSubtitle}>Create your gaming account</p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            {error && (
              <div className={styles.errorMessage}>
                <span className={styles.errorIcon}>⚠️</span>
                {error}
              </div>
            )}

            <div className={styles.inputRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="username" className={styles.label}>Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Choose a username"
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="email" className={styles.label}>Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className={styles.inputRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="password" className={styles.label}>Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Create a password"
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="confirmPassword" className={styles.label}>Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Confirm your password"
                  required
                />
              </div>
            </div>

            <div className={styles.checkboxGroup}>
              <input
                type="checkbox"
                id="agreeToTerms"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleInputChange}
                className={styles.checkbox}
                required
              />
              <label htmlFor="agreeToTerms" className={styles.checkboxLabel}>
                I agree to the{' '}
                <Link href="/terms" className={styles.link}>
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className={styles.link}>
                  Privacy Policy
                </Link>
              </label>
            </div>

            <div className={styles.checkboxGroup}>
              <input
                type="checkbox"
                id="subscribeNewsletter"
                name="subscribeNewsletter"
                checked={formData.subscribeNewsletter}
                onChange={handleInputChange}
                className={styles.checkbox}
              />
              <label htmlFor="subscribeNewsletter" className={styles.checkboxLabel}>
                Subscribe to newsletter for updates and promotions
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
                  Creating Account...
                </>
              ) : (
                <>
                  🎮 Create Account
                </>
              )}
            </button>
          </form>

          <div className={styles.divider}>
            <span>or</span>
          </div>

          <div className={styles.socialButtons}>
            <button className={styles.socialButton}>
              <span className={styles.socialIcon}>🔗</span>
              Sign up with Google
            </button>
            <button className={styles.socialButton}>
              <span className={styles.socialIcon}>📱</span>
              Sign up with Discord
            </button>
          </div>

          <div className={styles.footer}>
            <p>
              Already have an account?{' '}
              <Link href="/signin" className={styles.link}>
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}