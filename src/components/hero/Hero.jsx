import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Diamond from "../three/Diamond";
import GoldParticles from "../three/GoldParticles";
import SceneLighting from "../three/SceneLighting";
import MagneticButton from "../ui/MagneticButton";
import { getDeviceTier, TIER_SETTINGS, prefersReducedMotion } from "../../utils/deviceCapability";
import "./hero.css";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef();
  const scrollProgress = useRef(0);
  const [tier] = useState(() => getDeviceTier());
  const settings = TIER_SETTINGS[tier];
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        scrollProgress.current = self.progress;
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section ref={sectionRef} className="hero" aria-label="Luxora — crafted to shine forever">
      <div className="hero__canvas" aria-hidden="true">
        {!reduced && (
          <Canvas
            dpr={settings.dpr}
            gl={{ antialias: false, powerPreference: "high-performance" }}
            camera={{ position: [0, 0, 5.2], fov: 42 }}
            shadows={settings.shadows}
          >
            <Suspense fallback={null}>
              <SceneLighting tier={tier} />
              <Diamond tier={tier} scrollProgress={scrollProgress} position={[0.6, 0, 0]} />
              <GoldParticles count={settings.particleCount} scrollProgress={scrollProgress} />
            </Suspense>
          </Canvas>
        )}
      </div>

      <div className="hero__vignette" />

      <div className="hero__content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          The Maison — Est. Digital 2026
        </motion.p>

        <h1 className="hero__heading">
          {["Crafted To", "Shine Forever"].map((line, i) => (
            <span className="hero__line-wrap" key={line}>
              <motion.span
                className="hero__line"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.65 + i * 0.12, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          Rare stones. Honest gold. One-of-one pieces, set by hand and viewed
          from every angle before they ever reach yours.
        </motion.p>

        <motion.div
          className="hero__ctas"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <MagneticButton variant="solid">Explore Collection</MagneticButton>
          <MagneticButton variant="outline">Book Appointment</MagneticButton>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <span />
        <p>Scroll</p>
      </motion.div>
    </section>
  );
}
