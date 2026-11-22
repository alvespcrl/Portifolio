import { useEffect } from 'react';

export default function CardSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      const card = e.target.closest ? e.target.closest('.card') : null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);

  return null;
}