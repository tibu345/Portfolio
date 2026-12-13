import { useEffect } from 'react';
import { NAV_ITEMS } from '@/data/profile';

/**
 * Page-wide keyboard shortcuts: 1–5 jump to the sections in nav order.
 * Ignored while typing in a field or holding a modifier key.
 */
export function useShortcuts() {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if ((e.target as Element).closest('input, textarea, select, [contenteditable="true"]')) return;
      const section = NAV_ITEMS[Number(e.key) - 1];
      if (section) document.getElementById(section.id)?.scrollIntoView();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
}
