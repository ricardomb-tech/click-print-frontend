"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useLoader, useFrame } from "@react-three/fiber";
import { OrbitControls, Center, Environment, ContactShadows, Float } from "@react-three/drei";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import * as THREE from "three";
import { useQuoteStore } from "@/store/quoteStore";

function STLModel({ url }: { url: string }) {
  const geom = useLoader(STLLoader, url);
  const meshRef = useRef<THREE.Mesh>(null);
  const { color, material, setDimensions } = useQuoteStore();

  useEffect(() => {
    if (geom) {
      geom.computeBoundingBox();
      const box = geom.boundingBox;
      if (box) {
        const size = new THREE.Vector3();
        box.getSize(size);
        setDimensions({
          x: Math.round(size.x),
          y: Math.round(size.y),
          z: Math.round(size.z),
        });
      }
    }
  }, [geom, setDimensions]);

  return (
    <mesh geometry={geom} ref={meshRef} castShadow receiveShadow>
      <meshPhysicalMaterial
        color={color}
        metalness={material === "Resina" ? 0.9 : 0.1}
        roughness={material === "Resina" ? 0.1 : 0.4}
        transmission={material === "Resina" ? 0.5 : 0}
        thickness={material === "Resina" ? 0.5 : 0}
      />
    </mesh>
  );
}

export function STLViewer() {
  const { file } = useQuoteStore();
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setFileUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [file]);

  return (
    <div className="w-full h-full bg-surface border border-border min-h-[400px] lg:min-h-full">
      <Canvas shadows camera={{ position: [100, 100, 100], fov: 45 }}>
        <color attach="background" args={["#F5F5F5"]} />
        <ambientLight intensity={0.5} />
        <spotLight position={[100, 100, 100]} angle={0.15} penumbra={1} intensity={1.5} castShadow />
        
        {fileUrl ? (
          <Center top>
            <STLModel url={fileUrl} />
          </Center>
        ) : (
          <Center>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
              <mesh>
                <boxGeometry args={[40, 40, 40]} />
                <meshStandardMaterial color="#E0E0E0" wireframe />
              </mesh>
            </Float>
          </Center>
        )}

        <ContactShadows position={[0, -1, 0]} opacity={0.25} scale={200} blur={1} far={50} />
        <Environment preset="studio" />
        <OrbitControls makeDefault />
      </Canvas>
      
      {/* HUD Info */}
      <div className="absolute bottom-6 left-6 pointer-events-none space-y-1">
        <div className="bg-primary/80 backdrop-blur px-3 py-1 border border-border text-[10px] uppercase tracking-tighter text-neutral">
          Vista Previa STL
        </div>
      </div>
    </div>
  );
}
