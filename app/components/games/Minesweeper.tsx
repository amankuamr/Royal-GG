'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './Minesweeper.module.css';

const BOARD_SIZE = 25;
const BOARD_DIM = 5; // 5x5

function generateMines(mineCount: number, boardSize = BOARD_SIZE) {
  const all = Array.from({ length: boardSize }, (_, i) => i);
  const mines = [];
  while (mines.length < mineCount) {
    const idx = Math.floor(Math.random() * all.length);
    mines.push(all[idx]);
    all.splice(idx, 1);
  }
  return mines;
}

function getBaseMultiplier(mineCount: number) {
  // This is a simplified in-house formula; real sites may use provable fairness
  // The more mines, the higher the base multiplier per click
  return 1 + (mineCount / BOARD_DIM + mineCount / (2 * BOARD_SIZE));
}

export default function Minesweeper() {
  const router = useRouter();
  const [betAmount, setBetAmount] = useState(10);
  const [mineCount, setMineCount] = useState(3);

  // Game state
  const [mineIndexes, setMineIndexes] = useState<number[]>([]);
  const [revealedCells, setRevealedCells] = useState<boolean[]>(Array(BOARD_SIZE).fill(false));
  const [gameState, setGameState] = useState<'ready'|'playing'|'won'|'lost'>('ready');
  const [clickedMineIndex, setClickedMineIndex] = useState<number|null>(null);
  const [gemsFound, setGemsFound] = useState(0);
  const [totalWinnings, setTotalWinnings] = useState(0);
  
  // Each safe click increases multiplier exponentially (classic minesweeper casino logic)
  const baseMultiplier = getBaseMultiplier(mineCount);
  const currentMultiplier = parseFloat((Math.pow(baseMultiplier, gemsFound)).toFixed(3));
  const potentialWin = parseFloat((betAmount * currentMultiplier).toFixed(2));

  function startGame() {
    setGameState('playing');
    setMineIndexes(generateMines(mineCount));
    setRevealedCells(Array(BOARD_SIZE).fill(false));
    setGemsFound(0);
    setTotalWinnings(0);
    setClickedMineIndex(null);
  }

  function handleCellClick(idx: number) {
    if (gameState !== 'playing' || revealedCells[idx]) return;
    if (mineIndexes.includes(idx)) {
      // Hit a mine
      const newRevealed = [...revealedCells];
      newRevealed[idx] = true;
      setRevealedCells(newRevealed);
      setGameState('lost');
      setClickedMineIndex(idx);
      return;
    }
    // Safe cell: gem found
    const newRevealed = [...revealedCells];
    newRevealed[idx] = true;
    setRevealedCells(newRevealed);
    setGemsFound(prev => prev + 1);
    // Optionally: auto win if all safe cells found
    if (gemsFound + 1 === BOARD_SIZE - mineCount) {
      cashOut(gemsFound + 1);
    }
  }

  function cashOut(gemsOverride?: number) {
    // Only allow if in playing
    if (gameState !== 'playing') return;
    const gems = gemsOverride ?? gemsFound;
    const win = parseFloat((betAmount * Math.pow(baseMultiplier, gems)).toFixed(2));
    setTotalWinnings(win);
    setGameState('won');
  }

  function resetGame() {
    setGameState('ready');
    setMineIndexes([]);
    setRevealedCells(Array(BOARD_SIZE).fill(false));
    setGemsFound(0);
    setClickedMineIndex(null);
    setTotalWinnings(0);
  }

  function goBack() {
    router.push('/');
  }

  // Prevent changing bet/mines during play
  const settingsDisabled = gameState === 'playing';

  // Show mines and gems if finished
  const revealAll = gameState === 'won' || gameState === 'lost';

  return (
    <div className={styles.minesweeperContainer}>
      {/* Back Button */}
      <div className={styles.backButtonContainer}>
        <button className={styles.backButton} onClick={goBack}>
          ← Back to Casino
        </button>
      </div>
      {/* Game Header */}
      <div className={styles.gameHeader}>
        <div className={styles.gameTitle}>
          <div className={styles.gameIcon}>💣</div>
          <h1>Minesweeper</h1>
          <div className={styles.gameSubtitle}>Find gems, avoid mines</div>
        </div>
        <div className={styles.gameStats}>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Current Multiplier</div>
            <div className={styles.statValue}>{currentMultiplier.toFixed(2)}x</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Gems Found</div>
            <div className={styles.statValue}>{gemsFound}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Potential Win</div>
            <div className={styles.statValue}>${potentialWin}</div>
          </div>
        </div>
      </div>
      <div className={styles.gameContent}>
        {/* Game Controls */}
        <div className={styles.gameControls}>
          <div className={styles.controlSection}>
            <h3>Game Settings</h3>
            <div className={styles.controlGroup}>
              <label>Bet Amount</label>
              <div className={styles.betControls}>
                <button
                  className={styles.betButton}
                  onClick={() => setBetAmount(Math.max(1, betAmount - 1))}
                  disabled={settingsDisabled || betAmount <= 1}
                >
                  -
                </button>
                <input
                  type="number"
                  value={betAmount}
                  min={1}
                  onChange={e => setBetAmount(Math.max(1, Number(e.target.value)))}
                  className={styles.betInput}
                  disabled={settingsDisabled}
                />
                <button
                  className={styles.betButton}
                  onClick={() => setBetAmount(betAmount + 1)}
                  disabled={settingsDisabled}
                >
                  +
                </button>
              </div>
            </div>
            <div className={styles.controlGroup}>
              <label>Number of Mines</label>
              <div className={styles.mineSelector}>
                {[1, 3, 5, 10, 15].map(count => (
                  <button
                    key={count}
                    className={`${styles.mineButton} ${mineCount === count ? styles.active : ''}`}
                    onClick={() => setMineCount(count)}
                    disabled={settingsDisabled}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.actionButtons}>
              {gameState === 'ready' && (
                <button className={styles.startButton} onClick={startGame}>
                  🎮 Start Game
                </button>
              )}
              {gameState === 'playing' && (
                <>
                  <button className={styles.cashOutButton} onClick={() => cashOut()}>
                    💰 Cash Out ${potentialWin}
                  </button>
                  <button className={styles.resetButton} onClick={resetGame}>
                    🔄 Reset
                  </button>
                </>
              )}
              {(gameState === 'won' || gameState === 'lost') && (
                <button className={styles.playAgainButton} onClick={resetGame}>
                  🎯 Play Again
                </button>
              )}
            </div>
          </div>
          {/* Game Result */}
          {gameState === 'won' && (
            <div className={styles.gameResult}>
              <div className={styles.winMessage}>
                <div className={styles.resultIcon}>🎉</div>
                <div className={styles.resultTitle}>Congratulations!</div>
                <div className={styles.resultAmount}>You won ${totalWinnings.toFixed(2)}</div>
              </div>
            </div>
          )}
          {gameState === 'lost' && (
            <div className={styles.gameResult}>
              <div className={styles.loseMessage}>
                <div className={styles.resultIcon}>💥</div>
                <div className={styles.resultTitle}>Game Over!</div>
                <div className={styles.resultAmount}>You hit a mine!</div>
              </div>
            </div>
          )}
        </div>
        {/* Game Board */}
        <div className={styles.gameBoard}>
          <div className={styles.boardHeader}>
            <div className={styles.boardTitle}>Game Board</div>
            <div className={styles.boardInfo}>
              {gameState === 'ready' && 'Click Start Game to begin'}
              {gameState === 'playing' && 'Click cells to reveal gems'}
              {gameState === 'won' && 'Game completed successfully!'}
              {gameState === 'lost' && 'Better luck next time!'}
            </div>
          </div>
          <div className={styles.mineGrid}>
            {Array.from({ length: BOARD_SIZE }, (_, index) => {
              const isMine = mineIndexes.includes(index);
              const revealed = revealedCells[index] || (revealAll && isMine);
              // Style for revealed mine highlight after game ends
              const cellStyle = (revealAll && isMine)
                ? { boxShadow: '0 0 0 2px #ff4444, 0 0 18px #ff444477' }
                : {};
              return (
                <div
                  key={index}
                  className={`${styles.mineCell} ${
                    revealed ? styles.revealed : ''
                  } ${gameState !== 'playing' ? styles.disabled : ''}`}
                  onClick={() => handleCellClick(index)}
                  style={cellStyle}
                >
                  {/* If revealed: show mine or gem */}
                  {revealed && (
                    <div className={styles.cellContent}>
                      {isMine
                        ? (index === clickedMineIndex ? '💥' : '💣')
                        : '💎'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* Game Instructions */}
      <div className={styles.gameInstructions}>
        <h3>How to Play</h3>
        <div className={styles.instructionsList}>
          <div className={styles.instruction}>
            <span className={styles.instructionIcon}>🎯</span>
            <span>Set your bet amount and choose the number of mines</span>
          </div>
          <div className={styles.instruction}>
            <span className={styles.instructionIcon}>💎</span>
            <span>Click cells to reveal gems and increase your multiplier</span>
          </div>
          <div className={styles.instruction}>
            <span className={styles.instructionIcon}>💰</span>
            <span>Cash out anytime to secure your winnings</span>
          </div>
          <div className={styles.instruction}>
            <span className={styles.instructionIcon}>💣</span>
            <span>Avoid mines or lose your bet!</span>
          </div>
        </div>
      </div>
    </div>
  );
}
