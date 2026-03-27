import React, { useState } from 'react';
import '../InterviewPrep.css'; // Import the design!

/**
 * INTERVIEW TIP: Separating Logic & Styling 
 * For rookies, keeping the JSX clean and using separate CSS files 
 * makes the logic (Javascript) much easier to follow. 
 */
export default function Calculator() {
  const [current, setCurrent] = useState('');
  const [previous, setPrevious] = useState('');
  const [operator, setOperator] = useState(null);

  // 1. Handling Digits
  const appendNumber = (num) => {
    if (num === '.' && current.includes('.')) return;
    setCurrent(prev => prev + num);
  };

  // 2. Handling Operators
  const chooseOperator = (op) => {
    if (current === '') return;
    if (previous !== '') calculateResult();
    setOperator(op);
    setPrevious(current);
    setCurrent('');
  };

  // 3. Performing the Math
  const calculateResult = () => {
    let result;
    const prev = parseFloat(previous);
    const curr = parseFloat(current);

    if (isNaN(prev) || isNaN(curr)) return;

    switch (operator) {
      case '+': result = prev + curr; break;
      case '-': result = prev - curr; break;
      case '*': result = prev * curr; break;
      case '/': result = curr !== 0 ? prev / curr : 'Error'; break;
      default: return;
    }

    setCurrent(result.toString());
    setOperator(null);
    setPrevious('');
  };

  const clear = () => {
    setCurrent('');
    setPrevious('');
    setOperator(null);
  };

  return (
    <div className="challenge-section">
      <h3>5. Calculator Logic</h3>
      
      {/* Container for the Calculator box */}
      <div className="calculator-box">
        
        {/* Previous value and operator (Memory) */}
        <div className="calc-memory">
          {previous} {operator}
        </div>

        {/* The result screen */}
        <div className="calc-display">
          {current || '0'}
        </div>

        {/* Use a simple CSS Grid (defined in InterviewPrep.css) for buttons! */}
        <div className="calc-grid">
          <button className="calc-btn" style={{ background: '#ff4d4f' }} onClick={clear}>C</button>
          <button className="calc-btn" style={{ background: '#666' }} onClick={() => setCurrent(c => c.slice(0, -1))}>DEL</button>
          <button className="calc-btn" style={{ background: '#5B63B7' }} onClick={() => chooseOperator('/')}>÷</button>
          <button className="calc-btn" style={{ background: '#5B63B7' }} onClick={() => chooseOperator('*')}>×</button>

          {[7, 8, 9].map(n => (
            <button key={n} className="calc-btn" style={{ background: '#444' }} onClick={() => appendNumber(n.toString())}>
              {n}
            </button>
          ))}
          <button className="calc-btn" style={{ background: '#5B63B7' }} onClick={() => chooseOperator('-')}>-</button>

          {[4, 5, 6].map(n => (
            <button key={n} className="calc-btn" style={{ background: '#444' }} onClick={() => appendNumber(n.toString())}>
              {n}
            </button>
          ))}
          <button className="calc-btn" style={{ background: '#5B63B7' }} onClick={() => chooseOperator('+')}>+</button>

          {[1, 2, 3].map(n => (
            <button key={n} className="calc-btn" style={{ background: '#444' }} onClick={() => appendNumber(n.toString())}>
              {n}
            </button>
          ))}
          <button className="calc-btn" style={{ background: '#389e0d', gridHeight: 'span 2' }} onClick={calculateResult}>=</button>

          <button className="calc-btn" style={{ background: '#444', gridColumn: 'span 2' }} onClick={() => appendNumber('0')}>0</button>
          <button className="calc-btn" style={{ background: '#444' }} onClick={() => appendNumber('.')}>.</button>
        </div>
      </div>
    </div>
  );
}

