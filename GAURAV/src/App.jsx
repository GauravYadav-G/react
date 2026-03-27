import React from 'react';
import Navbar from './Navbar.jsx';

// Import our individual "Pages"
import Home from './Home.jsx';
import Tours from './Tours.jsx';
// Notice we import it with a Capital "S" so React knows it's a Custom Component!
import Support from './support.jsx';
import Special_Support from './Special_Support.jsx';
import InterviewPrep from './InterviewPrep.jsx';

// =========================================================
// INTERVIEW TIP: React Router `Routes` and `Route`
// A `<Route>` tells React: "If the URL in the browser matches `path=...`, 
// then render this `element`".
// We put multiple `<Route>`s inside a `<Routes>` block so React knows 
// to ONLY pick the one that matches the current URL!
// =========================================================
import { Routes, Route } from 'react-router-dom';

/* --- OLD WAY: Hash Routing & Component Composition ---
// In the old way, we rendered the Home component and the Cards component
// simultaneously directly inside the App.jsx file!
// 
// import Card from './card.jsx';
// 
// export default function App() {
//   const screens = [
//     {
//       id: 1,
//       title: "Trips",
//       ...
//     }
//   ];
// 
//   return (
//     <>
//       <Navbar />
//       <Home />
//       <main id="tours" className="welcome-container">
//         {screens.map((screen) => (
//           <Card key={screen.id} title={screen.title} ... />
//         ))}
//       </main>
//     </>
//   );
// }
-------------------------------------------------------- */

// --- NEW WAY: React Router DOM ---
export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* If the user is at "yourwebsite.com/", show the Home Hero component */}
        <Route path="/" element={<Home />} />

        {/* If the user is at "yourwebsite.com/tours", show the Cards */}
        <Route path="/tours" element={<Tours />} />

        {/* 
          Notice we are using <Support /> here, NOT <Contact />! 
          We want to load the component we just imported from support.jsx! 
        */}
        <Route path="/support" element={<Support />} />
        <Route path="/Special_Support" element={<Special_Support />} />

        {/* --- NEW INTERVIEW PAGE --- */}
        <Route path="/interview-prep" element={<InterviewPrep />} />

        {/* We can even add a "Catch All" (404 page) if the URL is typed wrong */}
        <Route path="*" element={<h1 style={{ textAlign: 'center', padding: '50px' }}>404 - Page Not Found!</h1>} />
      </Routes>
    </>
  );
}