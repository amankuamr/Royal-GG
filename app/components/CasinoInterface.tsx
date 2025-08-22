'use client';

import { useState } from 'react';
import TopBar from './TopBar';
import Sidebar from './Sidebar';
import ContentArea from './ContentArea';
import styles from './CasinoInterface.module.css';

export default function CasinoInterface() {
  const [activeGame, setActiveGame] = useState('Slots');

  return (
    <div className={styles.container}>
      <TopBar />
      <div className={styles.mainLayout}>
        <Sidebar activeGame={activeGame} setActiveGame={setActiveGame} />
        <ContentArea activeGame={activeGame} />
      </div>
    </div>
  );
}