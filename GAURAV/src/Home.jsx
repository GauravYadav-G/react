import React from 'react';
import './Home.css'; // Always separate CSS for modularity

// =========================================================
// INTERVIEW TIP: Component Composition
// React is all about breaking down your application into small, 
// reusable Lego blocks (Components). 
// Here, we've created a completely independent "Home" component 
// that we can just drop right into our App along with the Cards!
// By giving the section an `id="home"`, the Navbar <a href="#home"> 
// link will automatically scroll exactly to this component when clicked!
// =========================================================
export default function Home() {
  return (
    <section id="home" className="home-hero">
      <div className="bg-mountain-hero bg-cover bg-center home-content">
        <h1>Welcome to the Adventure.</h1>
        <p>Explore the world's most beautiful mountains safely and confidently. Join our interactive tours today!</p>

        {/* INTERVIEW TIP: Events! */}
        {/* `onClick={() => alert(...)}` is how we bind a Javascript click 
        event to our button directly in React. */}
        <h1>Hello welcome to nothing place</h1>

        <button
          className="primary-btn"
          onClick={() => alert("Ready to explore!")}
        >
          Start Exploring
        </button>
      </div>
    </section>
  );
}
