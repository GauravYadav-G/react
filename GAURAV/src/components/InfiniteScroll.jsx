import React, { useState, useEffect, useRef } from 'react';

/**
 * INTERVIEW TIP: IntersectionObserver API
 * This modern browser API is way more efficient than window scroll listeners!
 * It lets us detect when a specific "marker" div enters the bottom of the 
 * screen, signaling that it's time to fetch more content.
 */
export default function InfiniteScroll() {
  const [items, setItems] = useState(['Post #1', 'Post #2', 'Post #3', 'Post #4', 'Post #5']);
  const [loading, setLoading] = useState(false);
  const observerTarget = useRef(null);

  const fetchMoreData = () => {
    if (loading) return;
    setLoading(true);

    // Simulated 1s "API call" latency
    setTimeout(() => {
      const moreItems = Array.from(
        { length: 5 },
        (_, i) => `Post #${items.length + i + 1}`
      );
      setItems(prevItems => [...prevItems, ...moreItems]);
      setLoading(false);
    }, 1200);
  };

  useEffect(() => {
    // 1. Create the observer
    const observer = new IntersectionObserver(
      (entries) => {
        // If the targeting div is visible, fetch more!
        if (entries[0].isIntersecting) {
          console.log('User reached the bottom. Loading more...');
          fetchMoreData();
        }
      },
      { threshold: 1.0 } // Element must be fully visible
    );

    // 2. Start watching my marker
    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    // 3. CLEANUP: IMPORTANT to avoid memory leaks!
    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [items, loading]); // Redo observer when items or loading status change

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '12px', margin: '10px 0', background: '#fff' }}>
      <h3>3. Infinite Scroll Feed</h3>
      <div style={{ height: '300px', overflowY: 'auto', border: '1px solid #eee', borderRadius: '8px', padding: '10px' }}>
        {items.map((item, i) => (
          <div key={i} style={{ padding: '30px 10px', margin: '10px 0', background: '#f9f9f9', borderRadius: '8px', textAlign: 'center' }}>
            {item}
          </div>
        ))}

        {/* This is the magic "marker" div! */}
        <div ref={observerTarget} style={{ height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
          {loading ? "Loading more juicy content..." : "Scroll for more!"}
        </div>
      </div>
    </div>
  );
}
