'use client';

import styles from './LoadingScreen.module.css';

export default function LoadingScreen() {
  return (
    <div className={styles.container}>
      <div className={styles.backgroundEffects}>
        <div className={styles.glowOrb1}></div>
        <div className={styles.glowOrb2}></div>
        <div className={styles.glowOrb3}></div>
      </div>
      
      <div className={styles.loadingContent}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>R</div>
          <span className={styles.logoText}>Royal GG</span>
        </div>
        
        <div className={styles.spinner}></div>
        
        <p className={styles.loadingText}>Loading your gaming experience...</p>
      </div>
    </div>
  );
}