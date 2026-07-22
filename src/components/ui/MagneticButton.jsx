import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import "./magnetic-button.css";

export default function MagneticButton({ children, variant = "solid", onClick, as = "button", href }) {
  const ref = useRef();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.3 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.35);
    y.set(relY * 0.35);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Component = motion[as === "a" ? "a" : "button"];

  return (
    <Component
      ref={ref}
      href={as === "a" ? href : undefined}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`magnetic-btn magnetic-btn--${variant}`}
      data-cursor="link"
    >
      <span>{children}</span>
    </Component>
  );
}
