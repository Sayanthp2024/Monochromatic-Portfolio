import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { scrollToTarget } from '../utils/scroll';

export default function Button({
  variant = 'solid',
  href,
  download,
  target,
  rel,
  onClick,
  type = 'button',
  disabled = false,
  magnetic = true,
  className = '',
  children,
  ...props
}) {
  const elRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.4 });

  const baseClass = variant === 'solid' ? 'btn-solid' : 'btn-ghost';
  const combinedClass = `${baseClass} ${className}`.trim();

  const handleMouseMove = (e) => {
    if (!magnetic || disabled || !elRef.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const rect = elRef.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    rawX.set(relX * 7);
    rawY.set(relY * 4.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const motionProps = {
    ref: elRef,
    style: { x: springX, y: springY },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    whileHover: disabled ? undefined : { y: -2 },
    whileTap: disabled ? undefined : { scale: 0.98 },
    transition: { type: 'spring', stiffness: 420, damping: 28 },
  };

  if (href) {
    const isAnchor = href.startsWith('#');
    const handleAnchorClick = (e) => {
      if (isAnchor) {
        e.preventDefault();
        scrollToTarget(href);
      }
      if (onClick) onClick(e);
    };

    return (
      <motion.a
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={handleAnchorClick}
        className={combinedClass}
        {...motionProps}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={combinedClass}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.button>
  );
}
