import React, { useState, useEffect } from 'react';
import '../InterviewPrep.css';

/**
 * INTERVIEW TIP: Timer management
 * In React, we use useEffect to instantiate intervals and set state
 * for updates. It's EXTREMELY IMPORTANT to return () => clearInterval(timer)
 * in the cleanup function so timers don't persist in memory!
 */
export default function Stopwatch() {
  const [time, setTime] = useState(0); // value in seconds
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timerID = null;

    if (isRunning) {
      timerID = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    } else {
      clearInterval(timerID);
    }

    return () => clearInterval(timerID);
  }, [isRunning]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="challenge-section">
      <h3>4. Stopwatch</h3>
      <div className="stopwatch-display-box">
        <h1 className="stopwatch-time">{formatTime(time)}</h1>
        <div className="stopwatch-controls">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="calc-btn"
            style={{
              padding: '10px 20px',
              background: isRunning ? '#ff4d4f' : '#389e0d',
            }}
          >
            {isRunning ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={() => { setTime(0); setIsRunning(false); }}
            className="calc-btn"
            style={{
              padding: '10px 20px',
              background: '#595959',
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

