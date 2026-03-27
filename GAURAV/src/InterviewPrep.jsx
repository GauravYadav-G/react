import React from 'react';
import SearchBar from './components/SearchBar.jsx';
import StarRating from './components/StarRating.jsx';
import InfiniteScroll from './components/InfiniteScroll.jsx';
import Stopwatch from './components/Stopwatch.jsx';
import Calculator from './components/Calculator.jsx';
import NestedList from './components/NestedList.jsx';
import SimpleList from './components/SimpleList.jsx';
import TodoList from './components/TodoList.jsx';
import './InterviewPrep.css'; // Design is separated now!

export default function InterviewPrep() {
  return (
    <div className="interview-page-container">
      <h1 className="interview-title">
        Interview Coding Challenges
      </h1>
      <p className="interview-subtitle">
        Practice these common "Lego block" components before your interview!
      </p>

      {/* Grid of components */}
      <div className="interview-grid">
        <section>
          <h2>Search Bar (Debouncing)</h2>
          <SearchBar />
        </section>

        <section>
          <h2>Star Rating Component</h2>
          <StarRating />
        </section>

        <section>
          <h2>Infinite Scroll Feed</h2>
          <InfiniteScroll />
        </section>

        <section>
          <h2>Stopwatch / Timer</h2>
          <Stopwatch />
        </section>

        <section>
          <h2>Basic Calculator Logic</h2>
          <Calculator />
        </section>

        <section>
          <h2>Nested List (List within List)</h2>
          <NestedList />
        </section>

        <section>
          <h2>Simple List (map Basics)</h2>
          <SimpleList />
        </section>

        <section>
          <h2>To-Do List (Full CRUD)</h2>
          <TodoList />
        </section>
      </div>



      <div className="tip-banner">
        <h4 style={{ color: '#92400e', marginBottom: '8px' }}>💡 Pro Interview Tip:</h4>
        <p style={{ color: '#b45309', fontSize: '0.9rem' }}>
          Always mention **Cleanup** (`useEffect` return functions) for timers and observers. 
          It shows you understand memory management and modern React performance!
        </p>
      </div>
    </div>
  );
}

