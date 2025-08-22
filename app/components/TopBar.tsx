'use client';

import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import styles from './TopBar.module.css';

export default function TopBar() {
  const { logout, user } = useAuth();
  const [balance, setBalance] = useState('32k');
  const [winnings, setWinnings] = useState('1,250');
  const [wallet, setWallet] = useState('5,680');
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleBalanceClick = () => {
    // Simulate balance update
    const newBalance = Math.floor(Math.random() * 100) + 'k';
    setBalance(newBalance);
  };

  const handleLogoClick = () => {
    // Add logo animation effect
    const logoIcon = document.querySelector(`.${styles.logoIcon}`);
    if (logoIcon) {
      logoIcon.classList.add(styles.logoSpin);
      setTimeout(() => {
        logoIcon.classList.remove(styles.logoSpin);
      }, 500);
    }
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleLogout = () => {
    logout();
    setIsProfileDropdownOpen(false);
  };

  const profileMenuItems = [
    { icon: '👤', label: 'My Profile', action: () => console.log('Profile clicked') },
    { icon: '⚙️', label: 'Settings', action: () => console.log('Settings clicked') },
    { icon: '🎯', label: 'Game History', action: () => console.log('Game History clicked') },
    { icon: '💰', label: 'Transactions', action: () => console.log('Transactions clicked') },
    { icon: '🎁', label: 'Bonuses', action: () => console.log('Bonuses clicked') },
    { icon: '🔒', label: 'Security', action: () => console.log('Security clicked') },
    { icon: '📊', label: 'Statistics', action: () => console.log('Statistics clicked') },
    { icon: '🚪', label: 'Logout', action: handleLogout },
  ];

  // Get display name from user data
  const displayName = user?.username || user?.email?.split('@')[0] || 'Player';
  const avatarLetter = displayName.charAt(0).toUpperCase();

  return (
    <div className={styles.topBar}>
      <div className={styles.topLeft}>
        <div className={styles.logo} onClick={handleLogoClick}>
          <div className={styles.logoIcon}>R</div>
          <span className={styles.logoText}>Royal GG</span>
        </div>
        <nav className={styles.topNav}>
          <a href="#">Referrals</a>
          <a href="#">Rewards</a>
        </nav>
      </div>

      <div className={styles.navButtons}>
        <div className={styles.winningsDisplay}>
          <span className={styles.winningsLabel}>Winnings</span>
          <span className={styles.winningsValue}>${winnings}</span>
        </div>
        <div className={styles.walletDisplay}>
          <span className={styles.walletLabel}>Wallet</span>
          <span className={styles.walletValue}>${wallet}</span>
          <div className={styles.walletPlusIcon}>+</div>
        </div>
      </div>

      <div className={styles.userSection}>
        <div className={styles.userStatus}>
          <div className={styles.statusDot}></div>
          <span>2 online</span>
        </div>
        <div className={styles.profileSection}>
          <div className={styles.profileBlock} onClick={toggleProfileDropdown}>
            <div className={styles.profileAvatar}>{avatarLetter}</div>
            <span className={styles.username}>{displayName}</span>
            <span className={`${styles.profileArrow} ${isProfileDropdownOpen ? styles.profileArrowOpen : ''}`}>▼</span>
          </div>
          
          {isProfileDropdownOpen && (
            <div className={styles.profileDropdown}>
              {profileMenuItems.map((item, index) => (
                <div
                  key={index}
                  className={styles.profileMenuItem}
                  onClick={() => {
                    item.action();
                    if (item.label !== 'Logout') {
                      setIsProfileDropdownOpen(false);
                    }
                  }}
                >
                  <span className={styles.profileMenuIcon}>{item.icon}</span>
                  <span className={styles.profileMenuLabel}>{item.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}