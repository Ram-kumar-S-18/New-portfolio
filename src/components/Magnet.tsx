import { useRef, useEffect, type ReactElement } from 'react';

interface MagnetProps {
  children: ReactElement;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}

export const Magnet = ({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
  className = "",
}: MagnetProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Set initial styles
    el.style.transition = inactiveTransition;
    el.style.willChange = 'transform';

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // Check if cursor is within padding distance of element bounds
      const isWithinX = mouseX >= rect.left - padding && mouseX <= rect.right + padding;
      const isWithinY = mouseY >= rect.top - padding && mouseY <= rect.bottom + padding;

      if (isWithinX && isWithinY) {
        const deltaX = (mouseX - centerX) / strength;
        const deltaY = (mouseY - centerY) / strength;
        el.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0)`;
        el.style.transition = activeTransition;
      } else {
        el.style.transform = 'translate3d(0, 0, 0)';
        el.style.transition = inactiveTransition;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [padding, strength, activeTransition, inactiveTransition]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
};
