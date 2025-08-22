'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './ContentArea.module.css';

interface ContentAreaProps {
  activeGame: string;
}

const gameDescriptions: { [key: string]: string } = {
  'Slots': 'Experience the thrill of our premium slot machines with stunning graphics and massive jackpots.',
  'Roulette': 'Place your bets on the classic casino game with European and American variants.',
  'Crash': 'Watch the multiplier rise and cash out before it crashes in this exciting game.',
  'Jackpot': 'Compete for the ultimate prize in our progressive jackpot games.',
  'Coinflip': 'Simple yet exciting - call heads or tails and double your money.',
  'Dice': 'Roll the dice and predict the outcome in this classic probability game.',
  'Cases': 'Open mystery cases to reveal valuable prizes and rare items.',
  'Minesweeper': 'Navigate the minefield carefully to multiply your winnings.',
  'Tower': 'Climb the tower of fortune, but beware of the risks at each level.'
};

export default function ContentArea({ activeGame }: ContentAreaProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [gameStats, setGameStats] = useState({
    playersOnline: 0,
    gamesToday: 0,
    biggestWin: 0
  });
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Simulate loading when game changes
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [activeGame]);

  useEffect(() => {
    // Generate random stats only on client side after mounting
    if (mounted) {
      setGameStats({
        playersOnline: Math.floor(Math.random() * 1000) + 100,
        gamesToday: Math.floor(Math.random() * 10000) + 5000,
        biggestWin: Math.floor(Math.random() * 50000) + 10000
      });
    }
  }, [activeGame, mounted]);

  const handlePlayNow = () => {
    if (activeGame === 'Minesweeper') {
      router.push('/minesweeper');
    } else {
      // Handle other games
      console.log(`Playing ${activeGame} - Coming Soon!`);
    }
  };

  const handleDemoMode = () => {
    if (activeGame === 'Minesweeper') {
      router.push('/minesweeper');
    } else {
      // Handle other games demo mode
      console.log(`Demo mode for ${activeGame} - Coming Soon!`);
    }
  };

  return (
    <div className={styles.content}>
      <div className={styles.contentBackground}></div>
      
      {isLoading ? (
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner}></div>
          <h2 className={styles.loadingText}>Loading {activeGame}...</h2>
        </div>
      ) : (
        <div className={styles.contentPlaceholder}>
          <div className={styles.gameIcon}>
            {getGameIcon(activeGame)}
          </div>
          <h2 className={styles.gameTitle}>{activeGame}</h2>
          <p className={styles.gameDescription}>
            {gameDescriptions[activeGame] || 'Select a game from the sidebar to start your premium gaming experience.'}
          </p>
          <div className={styles.actionButtons}>
            <button className={styles.playButton} onClick={handlePlayNow}>
              🎮 Play Now
            </button>
            <button className={styles.demoButton} onClick={handleDemoMode}>
              👁️ Demo Mode
            </button>
          </div>
          <div className={styles.gameStats}>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>Players Online</span>
              <span className={styles.statValue}>{gameStats.playersOnline}</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>Games Today</span>
              <span className={styles.statValue}>{gameStats.gamesToday}</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>Biggest Win</span>
              <span className={styles.statValue}>${gameStats.biggestWin}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function getGameIcon(gameName: string): string {
  const icons: { [key: string]: string } = {
    'Slots': '🎰',
    'Roulette': '🎯',
    'Crash': '💥',
    'Jackpot': '👑',
    'Coinflip': '🪙',
    'Dice': '🎲',
    'Cases': '📦',
    'Minesweeper': '💣',
    'Tower': '🗼'
  };
  return icons[gameName] || '🎮';
}