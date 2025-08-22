'use client';

import { useState } from 'react';
import styles from './Sidebar.module.css';

interface SidebarProps {
  activeGame: string;
  setActiveGame: (game: string) => void;
}

interface GameItem {
  name: string;
  icon: string;
  iconClass: string;
}

interface GameSection {
  title: string;
  items: GameItem[];
}

const gameSections: GameSection[] = [
  {
    title: 'Casino',
    items: [
      { name: 'Slots', icon: '🎰', iconClass: 'iconRoulette' }
    ]
  },
  {
    title: 'House Games',
    items: [
      { name: 'Roulette', icon: '🎯', iconClass: 'iconRoulette' },
      { name: 'Crash', icon: '💥', iconClass: 'iconCrash' },
      { name: 'Jackpot', icon: '👑', iconClass: 'iconJackpot' },
      { name: 'Coinflip', icon: '🪙', iconClass: 'iconCoinflip' },
      { name: 'Dice', icon: '🎲', iconClass: 'iconDice' },
      { name: 'Cases', icon: '📦', iconClass: 'iconCases' },
      { name: 'Minesweeper', icon: '💣', iconClass: 'iconMinesweeper' },
      { name: 'Tower', icon: '🗼', iconClass: 'iconTower' }
    ]
  }
];

export default function Sidebar({ activeGame, setActiveGame }: SidebarProps) {
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    'Casino': true,
    'House Games': true
  });

  const toggleSection = (sectionTitle: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionTitle]: !prev[sectionTitle]
    }));
  };

  const handleGameClick = (gameName: string) => {
    setActiveGame(gameName);
    
    // Add glow effect
    const gameElement = document.querySelector(`[data-game="${gameName}"]`);
    if (gameElement) {
      gameElement.classList.add(styles.glowEffect);
      setTimeout(() => {
        gameElement.classList.remove(styles.glowEffect);
      }, 2000);
    }
  };

  return (
    <div className={styles.sidebar}>
      {gameSections.map((section) => (
        <div key={section.title} className={styles.sidebarSection}>
          <div 
            className={styles.sectionHeader}
            onClick={() => toggleSection(section.title)}
          >
            <span>{section.title}</span>
            <span 
              className={`${styles.dropdownArrow} ${
                expandedSections[section.title] ? styles.expanded : styles.collapsed
              }`}
            >
              {expandedSections[section.title] ? '▼' : '▶'}
            </span>
          </div>
          
          <div 
            className={`${styles.sectionItems} ${
              expandedSections[section.title] ? styles.visible : styles.hidden
            }`}
          >
            {section.items.map((item) => (
              <div
                key={item.name}
                data-game={item.name}
                className={`${styles.sidebarItem} ${
                  activeGame === item.name ? styles.active : ''
                }`}
                onClick={() => handleGameClick(item.name)}
              >
                <div className={`${styles.itemIcon} ${styles[item.iconClass]}`}>
                  {item.icon}
                </div>
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}