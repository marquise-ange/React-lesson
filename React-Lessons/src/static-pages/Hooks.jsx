import { useState, useEffect } from 'react';

function WindowTracker() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);

    // Setup: Subscribe to browser event
    window.addEventListener('resize', handleResize);

    // Cleanup: Unsubscribe when component disappears
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []); // Empty array: attach listener once on mount

  return <p>Window width: {width}px</p>;
}
