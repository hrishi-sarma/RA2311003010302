'use client';

import { useState, useEffect } from 'react';
import { Log } from 'logging_middleware';

export function useViewedNotifications() {
  const [viewedIds, setViewedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const stored = localStorage.getItem('viewedNotifications');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setViewedIds(new Set(parsed));
        }
      } catch (e) {
        Log('frontend', 'warn', 'hook', 'Failed to parse viewed notifications from local storage');
      }
    }
  }, []);

  const markAsViewed = (id: string) => {
    setViewedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      localStorage.setItem('viewedNotifications', JSON.stringify(Array.from(next)));
      Log('frontend', 'debug', 'hook', `Marked notification as viewed: ${id}`);
      return next;
    });
  };

  const isViewed = (id: string) => viewedIds.has(id);

  return { isViewed, markAsViewed };
}
