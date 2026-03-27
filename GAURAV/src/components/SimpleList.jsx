import React from 'react';
import '../InterviewPrep.css';

/**
 * INTERVIEW TIP: The map() method
 * This is the most fundamental way to render a list in React.
 * Remember to ALWAYS provide a unique 'key' prop to each item!
 */
export default function SimpleList() {
  const users = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];

  return (
    <div className="challenge-section">
      <h3>7. Simple List (The 'map' Basics)</h3>
      <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '12px' }}>
        <ul>
          {users.map((user, index) => (
            <li key={index} style={{ padding: '5px 0', color: '#1a1a1a' }}>
              👤 {user}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
