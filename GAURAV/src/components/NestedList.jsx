import React from 'react';
import '../InterviewPrep.css';

/**
 * INTERVIEW TIP: Rendering Nested Data
 * Interviewers love to see how you handle complex JSON. 
 * The key is "Nested Maps". You map through the main categories, 
 * and inside that map, you run a second map for the sub-items!
 */
export default function NestedList() {
  // Mock nested data
  const menuData = [
    {
      id: 1,
      category: '🍉 Fruits',
      items: ['Apple', 'Banana', 'Cherry']
    },
    {
      id: 2,
      category: '🥦 Vegetables',
      items: ['Carrot', 'Broccoli', 'Spinach', 'Kale']
    },
    {
      id: 3,
      category: '🥐 Bakery',
      items: ['Croissant', 'Sourdough', 'Bagel']
    }
  ];

  return (
    <div className="challenge-section">
      <h3>6. Nested Lists (Map in Map)</h3>
      
      <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '12px' }}>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {/* --- FIRST MAP: Categories --- */}
          {menuData.map((group) => (
            <li key={group.id} style={{ marginBottom: '20px' }}>
              <h4 style={{ color: '#5B63B7', borderBottom: '2px solid #eee', paddingBottom: '5px' }}>
                {group.category}
              </h4>

              {/* --- SECOND (NESTED) MAP: Items inside category --- */}
              <ul style={{ listStyle: 'square', paddingLeft: '20px', marginTop: '10px' }}>
                {group.items.map((item, index) => (
                  <li key={index} style={{ margin: '5px 0', color: '#4b5563' }}>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <div style={{ marginTop: '20px', padding: '10px', background: '#e0f2fe', borderRadius: '8px', fontSize: '0.85rem' }}>
        <strong>💡 Rookie Hint:</strong>
        <p>Always remember to provide a unique `key` for both maps. React uses these keys to keep track of which specific item changed!</p>
      </div>
    </div>
  );
}
