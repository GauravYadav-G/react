import React, { useState, useEffect } from 'react';
import '../InterviewPrep.css';

/**
 * INTERVIEW TIP: Debouncing
 * Debouncing is a technique to delay the execution of a function until 
 * after a certain period of inactivity. This is crucial for search bars
 * to avoid hitting the API on every single keystroke, which improves performance.
 */
export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [results, setResults] = useState([]);

  // Mock API call
  const searchAPI = (searchTerm) => {
    if (!searchTerm) return [];
    const items = ['React', 'JavaScript', 'Node.js', 'Vite', 'Tailwind', 'CSS', 'HTML'];
    return items.filter(item => item.toLowerCase().includes(searchTerm.toLowerCase()));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (debouncedQuery) {
      setResults(searchAPI(debouncedQuery));
    } else {
      setResults([]);
    }
  }, [debouncedQuery]);

  return (
    <div className="challenge-section">
      <h3>1. Debounced Search</h3>
      <input
        type="text"
        placeholder="Search (e.g. 'React')..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
      <p style={{ fontSize: '0.8rem', color: '#666' }}>
        Status: {query !== debouncedQuery ? 'Waiting for you to stop typing...' : 'Idle'}
      </p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {results.map((res, i) => (
          <li key={i} style={{ padding: '8px', borderBottom: '1px solid #f0f0f0' }}>{res}</li>
        ))}
        {debouncedQuery && results.length === 0 && <li>No results found.</li>}
      </ul>
    </div>
  );
}

