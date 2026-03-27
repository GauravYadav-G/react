import React from 'react';
import Card from './card.jsx';

// =========================================================
// INTERVIEW TIP: Page Components
// When using React Router, it's best practice to separate each 
// "Page" or "View" into its own separate component file. 
// This `Tours.jsx` file represents the /tours page!
// =========================================================
export default function Tours() {
  const screens = [
    {
      id: 1,
      title: "Trips",
      subtitle: "Mountains",
      description: "Mountain hikes give you an incredible sense of freedom along with endurance test.",
      imageUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=600&auto=format&fit=crop",
      step: 1
    },
    {
      id: 2,
      title: "Climb",
      subtitle: "Mountains",
      description: "Experience the thrill of sky-high peaks with your family and friends",
      imageUrl: "https://images.unsplash.com/photo-1522163182402-834f871fd851?q=80&w=600&auto=format&fit=crop",
      step: 2
    },
    {
      id: 3,
      title: "Live",
      subtitle: "Mountains",
      description: "There is no match to beauty of snow-clad mountains.",
      imageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=600&auto=format&fit=crop",
      step: 3
    },
    {
      id: 4,
      title: "Live",
      subtitle: "Mountains",
      description: "There is no match to beauty of snow-clad mountains.",
      imageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=600&auto=format&fit=crop",
      step: 4
    }
  ];

  return (
    // We kept the exact same CSS classes so it looks identical!
    <main className="welcome-container">
      {screens.map((screen) => (
        <Card
          key={screen.id}
          title={screen.title}
          subtitle={screen.subtitle}
          description={screen.description}
          imageUrl={screen.imageUrl}
          step={screen.step}
        />
      ))}
    </main>
  );
}
