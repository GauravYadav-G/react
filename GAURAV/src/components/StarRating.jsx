import React, { useState } from 'react';

/**
 * INTERVIEW TIP: Reusable Ratings
 * We use index-based mapping to determine which star is active.
 * We also use 'onMouseEnter' and 'onMouseLeave' for visual feedback
 * before the actual value is set.
 */
export default function StarRating() {
  const [rating, setRating] = useState(0); // The "Final" rating set by user
  const [hover, setHover] = useState(0);   // The star currently hovered by user

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '12px', margin: '10px 0', background: '#fff' }}>
      <h3>2. Star Rating</h3>
      <div style={{ display: 'flex', gap: '8px' }}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((index) => {
          return (
            <button
              type="button"
              key={index}
              onClick={() => setRating(index)}
              onMouseEnter={() => setHover(index)}
              onMouseLeave={() => setHover(rating)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '2rem',
                outline: 'none',
                /* Ternary logic for color based on hover or selection */
                color: index <= (hover || rating) ? '#FFD700' : '#ccc',
                transition: 'color 0.2s ease',
              }}
            >
              <span>{index <= (hover || rating) ? '★' : '☆'}</span>
            </button>
          );
        })}
      </div>
      <p style={{ marginTop: '10px', fontSize: '0.9rem', color: '#555' }}>
        You {rating > 0 ? `rated this ${rating} stars!` : "haven't rated yet."}
      </p>
    </div>
  );
}
