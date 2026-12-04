import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';

export function useRecentlyViewed() {
  const { user } = useAuth();
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  const storageKey = user ? `recently_viewed_${user.id}` : 'recently_viewed_guest';

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      try {
        setRecentlyViewed(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse recently viewed', e);
      }
    } else {
      setRecentlyViewed([]);
    }
  }, [storageKey]);

  // Track a product view
  const trackProduct = useCallback((productId) => {
    setRecentlyViewed((prev) => {
      // Remove if already exists (to move it to top)
      const filtered = prev.filter(id => id !== productId);
      // Add to front and limit to 3 unique products
      const updated = [productId, ...filtered].slice(0, 3);
      localStorage.setItem(storageKey, JSON.stringify(updated));
      return updated;
    });
  }, [storageKey]);

  return { recentlyViewed, trackProduct };
}
