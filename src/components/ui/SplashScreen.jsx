import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./splash-screen.css";

export default function SplashScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 1400;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setHidden(true), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (hidden) {
      const t = setTimeout(onDone, 650);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [hidden, onDone]);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          className="splash"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
        >
          <motion.div
            className="splash__mark"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true">
              <motion.polygon
                points="32,4 56,24 32,60 8,24"
                fill="none"
                stroke="#c9a25d"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.3, ease: "easeInOut" }}
              />
              <motion.polygon
                points="8,24 56,24 32,60"
                fill="none"
                stroke="#c9a25d"
                strokeWidth="0.6"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
              />
            </svg>
          </motion.div>

          <div className="splash__word">LUXORA</div>

          <div className="splash__bar">
            <motion.div
              className="splash__bar-fill"
              style={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
          <div className="splash__pct">{progress}%</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
