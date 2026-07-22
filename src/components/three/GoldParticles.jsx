import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function GoldParticles({ count = 220, radius = 4.5, scrollProgress }) {
  const mesh = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    return new Array(count).fill(0).map(() => ({
      angle: Math.random() * Math.PI * 2,
      radius: radius * (0.35 + Math.random() * 0.65),
      y: (Math.random() - 0.5) * 3.2,
      speed: 0.05 + Math.random() * 0.12,
      scale: 0.01 + Math.random() * 0.025,
      bob: Math.random() * Math.PI * 2,
    }));
  }, [count, radius]);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    const p = scrollProgress?.current ?? 0;
    const spread = 1 + p * 2.2; // particles drift outward as diamond "explodes" on scroll

    particles.forEach((particle, i) => {
      const angle = particle.angle + t * particle.speed;
      const r = particle.radius * spread;
      dummy.position.set(
        Math.cos(angle) * r,
        particle.y + Math.sin(t * 0.5 + particle.bob) * 0.25,
        Math.sin(angle) * r
      );
      dummy.scale.setScalar(particle.scale * (1 - p * 0.4));
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]} frustumCulled={false}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshStandardMaterial
        color="#e8c98a"
        emissive="#c9a25d"
        emissiveIntensity={1.4}
        roughness={0.3}
        metalness={0.8}
      />
    </instancedMesh>
  );
}
