import { Environment } from "@react-three/drei";

export default function SceneLighting({ tier = "high" }) {
  return (
    <>
      <ambientLight intensity={0.15} color="#3a352b" />
      <directionalLight
        position={[3, 5, 2]}
        intensity={1.1}
        color="#fff2dc"
        castShadow={tier === "high"}
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4, -2, -3]} intensity={0.35} color="#8a6a4a" />
      {/* Studio HDRI gives the gem something believable to refract/reflect */}
      <Environment preset="studio" resolution={tier === "low" ? 128 : 256} />
    </>
  );
}
