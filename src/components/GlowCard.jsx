import { forwardRef } from 'react';

/**
 * A glass card whose border and surface glow follow the mouse pointer.
 * The pointer position is exposed to CSS as --cx / --cy.
 * Forwards its ref so parents can observe it (e.g. for scroll animations).
 */
const GlowCard = forwardRef(function GlowCard({ as: Tag = 'div', className = '', children, ...rest }, ref) {
  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--cx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--cy', `${event.clientY - rect.top}px`);
  };

  return (
    <Tag ref={ref} className={`glow-card ${className}`.trim()} onPointerMove={handleMove} {...rest}>
      {children}
    </Tag>
  );
});

export default GlowCard;
