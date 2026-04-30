"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { 
  PerspectiveCamera, 
  OrbitControls, 
  Float, 
  MeshDistortMaterial, 
  ContactShadows,
  Environment,
  Text,
  MeshWobbleMaterial
} from "@react-three/drei";
import * as THREE from "three";
import { EffectComposer, Bloom, ChromaticAberration } from "@react-three/postprocessing";

function PrinterHead() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.5;
      meshRef.current.position.y = Math.sin(t) * 0.2;
    }
  });

  return (
    <group>
      {/* Simulation of a 3D part being printed */}
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1, 0.3, 128, 16]} />
        <MeshWobbleMaterial 
          color="#CCCCCC" 
          factor={0.4} 
          speed={2} 
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
      
      {/* Particles removed for debugging */}
    </group>
  );
}

function Particles({ count }: { count: number }) {
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.001;
      pointsRef.current.rotation.x += 0.001;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        {positions && (
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        )}
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#FFFFFF" transparent opacity={0.4} />
    </points>
  );
}

export default function HeroScene() {
  return (
      <Canvas shadows dpr={1.5}>
        <color attach="background" args={["#0A0A0A"]} />
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#6B6B6B" />

        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <PrinterHead />
        </Float>

      <ContactShadows 
        position={[0, -2, 0]} 
        opacity={0.4} 
        scale={20} 
        blur={2} 
        far={4.5} 
      />

      <Environment preset="studio" />
      
      <OrbitControls 
        enableZoom={false} 
        enablePan={false} 
        autoRotate 
        autoRotateSpeed={0.5} 
      />

      {/* <EffectComposer>
        <Bloom luminanceThreshold={1} intensity={0.5} levels={9} mipmapBlur />
      </EffectComposer> */}
    </Canvas>
  );
}
