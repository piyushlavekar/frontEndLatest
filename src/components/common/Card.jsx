import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import clsx from 'clsx';

export default function Card({ children, className, tilt = false, hoverGlow = true, ...rest }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    if (!tilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    ry.set((x - 0.5) * 8);
    rx.set(-(y - 0.5) * 8);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      className={clsx(
        'surface p-5 transition-shadow duration-300',
        hoverGlow && 'hover:shadow-glow',
        className
      )}
      style={tilt ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
