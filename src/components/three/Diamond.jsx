import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

/**
 * A faceted gem rendered with physically based transmission so it actually
 * refracts and disperses light rather than faking it with a texture.
 * Geometry is procedural (icosahedron, low detail = facets) — no external
 * model file needed, and it's cheap enough to keep at 60fps on its own.
 */
export default function Diamond({ tier = "high", scrollProgress, ...props }) {
  const group = useRef();
  const mesh = useRef();
  const light = useRef();

  const samples = tier === "low" ? 4 : tier === "mid" ? 6 : 10;

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.35, 1), []);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.18;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.08;

      // gentle float
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.08;

      // scroll-driven scale down as the story moves past the hero
      const p = scrollProgress?.current ?? 0;
      const s = THREE.MathUtils.lerp(1, 0.4, p);
      group.current.scale.setScalar(s);
    }

    // light rig follows the pointer subtly — this is what makes facets
    // seem to "catch" light rather than sit static
    if (light.current) {
      const { x, y } = state.pointer;
      light.current.position.x = THREE.MathUtils.lerp(light.current.position.x, x * 3, 0.05);
      light.current.position.y = THREE.MathUtils.lerp(light.current.position.y, y * 2 + 1.5, 0.05);
    }
  });

  return (
    <group ref={group} {...props}>
      <pointLight ref={light} intensity={22} color="#fff6e0" position={[2, 2, 2]} distance={8} decay={2} />
      <Icosahedron ref={mesh} args={[1.35, 1]} geometry={geometry} castShadow={tier === "high"}>
        <MeshTransmissionMaterial
          samples={samples}
          resolution={tier === "low" ? 256 : 512}
          thickness={1.4}
          roughness={0.02}
          transmission={1}
          ior={2.4}
          chromaticAberration={0.045}
          anisotropy={0.15}
          distortion={0.05}
          distortionScale={0.2}
          temporalDistortion={0.05}
          clearcoat={1}
          attenuationColor="#f4e9d8"
          attenuationDistance={0.6}
          color="#ffffff"
          background={new THREE.Color("#fbf7ef")}
        />
      </Icosahedron>
    </group>
  );
}
