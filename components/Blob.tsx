"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function Blob() {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.18;
      ref.current.rotation.x += delta * 0.06;
    }
  });
  return (
    <Float speed={1.1} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.5, 48]} />
        <MeshDistortMaterial
          color="#f2e8d6"
          roughness={0.32}
          metalness={0.18}
          distort={0.42}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

export default function BlobScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 6]} intensity={2.0} color="#ffd6b8" />
      <directionalLight position={[-5, -2, 4]} intensity={1.4} color="#a78bfa" />
      <pointLight position={[0, 0, 4]} intensity={0.7} color="#ffffff" />
      <Blob />
    </Canvas>
  );
}
