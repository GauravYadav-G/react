import React, { useState } from 'react';
import '../InterviewPrep.css';

/**
 * INTERVIEW TIP: CRUD Operations
 * A To-Do list demonstrates your ability to:
 * 1. Create (Add new task)
 * 2. Read (Render the list)
 * 3. Update (Toggle completed)
 * 4. Delete (Remove task)
 */
export default function TodoList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Master React Hooks', completed: false },
    { id: 2, text: 'Ace Technical Interview', completed: true },
  ]);
  const [inputValue, setInputValue] = useState('');

  // 1. ADD: Create new task object and append to previous state array
  const addTask = () => {
    if (inputValue.trim() === '') return;
    const newTask = {
      id: Date.now(), // Unique ID
      text: inputValue,
      completed: false
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
    setInputValue(''); // Clear input box
  };

  // 2. TOGGLE: Flip 'completed' boolean for a specific ID
  const toggleComplete = (id) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // 3. DELETE: Filter out a specific ID
  const deleteTask = (id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  return (
    <div className="challenge-section">
      <h3>8. To-Do List (Full CRUD Logic)</h3>
      
      {/* Input Section */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="New task..."
          className="search-input" // Reusing styles from search bar!
        />
        <button onClick={addTask} className="calc-btn" style={{ background: '#389e0d', padding: '0 20px' }}>
          Add
        </button>
      </div>

      {/* List Section */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map(task => (
          <li 
            key={task.id} 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '12px', 
              marginBottom: '8px',
              background: task.completed ? '#f0fdf4' : '#f9fafb',
              borderRadius: '8px',
              borderLeft: `4px solid ${task.completed ? '#389e0d' : '#8c8c8c'}`
            }}
          >
            <span 
              onClick={() => toggleComplete(task.id)}
              style={{ 
                cursor: 'pointer',
                textDecoration: task.completed ? 'line-through' : 'none',
                color: task.completed ? '#52c41a' : '#111827',
                fontWeight: '500'
              }}
            >
              {task.text}
            </span>
            <button 
              onClick={() => deleteTask(task.id)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ff4d4f', fontSize: '1.2rem' }}
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && <p style={{ textAlign: 'center', color: '#8c8c8c' }}>Your to-do list is empty!</p>}
    </div>
  );
}
