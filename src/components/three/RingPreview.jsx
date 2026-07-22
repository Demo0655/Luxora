import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

const METAL_COLORS = {
  "Yellow Gold": "#d4af6a",
  "Rose Gold": "#c99c8b",
  "White Gold": "#d8d6cf",
  Platinum: "#c9c7c2",
};

const SHAPES = {
  Round: [0.55, 0],
  Oval: [0.55, 0.5],
  Emerald: [0.5, 0],
};

export default function RingPreview({ metal, shape, tier = "high" }) {
  const band = useRef();
  const gem = useRef();

  useFrame((state, delta) => {
    if (band.current) band.current.rotation.y += delta * 0.35;
    if (gem.current) gem.current.rotation.y += delta * 0.6;
  });

  const color = METAL_COLORS[metal] || METAL_COLORS["Yellow Gold"];
  const stretch = SHAPES[shape]?.[1] ?? 0;

  return (
    <group rotation={[0.35, 0, 0]}>
      <mesh ref={band} castShadow={tier === "high"}>
        <torusGeometry args={[1, 0.14, 32, 100]} />
        <meshStandardMaterial color={color} metalness={1} roughness={0.28} />
      </mesh>
      <mesh ref={gem} position={[0, 0.95, 0]} scale={[1 + stretch, 1, 1]}>
        <octahedronGeometry args={[0.4, 0]} />
        <MeshTransmissionMaterial
          samples={tier === "low" ? 3 : 6}
          thickness={1}
          roughness={0.03}
          transmission={1}
          ior={2.4}
          chromaticAberration={0.05}
          color="#ffffff"
          background={new THREE.Color("#fbf7ef")}
        />
      </mesh>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 2]} intensity={1.2} color="#fff2dc" />
    </group>
  );
}
