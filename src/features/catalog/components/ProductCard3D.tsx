"use client";

import { useRef, useState, Suspense, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, MeshDistortMaterial, MeshWobbleMaterial, Center, Float } from "@react-three/drei";
import * as THREE from "three";
import { Typography } from "@/components/ui/atoms/Typography";
import { motion } from "framer-motion";

interface ProductCard3DProps {
  name: string;
  price: number;
  modelType: string;
  isCustomizable: boolean;
}

function Model({ type, isHovered }: { type: string; isHovered: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += isHovered ? 0.05 : 0.01;
      if (isHovered) {
        meshRef.current.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.1);
      } else {
        meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
      }
    }
  });

  const geometry = useMemo(() => {
    switch (type) {
      case "cylinder": return <cylinderGeometry args={[1, 1, 2, 32]} />;
      case "box": return <boxGeometry args={[1.5, 1.5, 1.5]} />;
      case "knot": return <torusKnotGeometry args={[0.8, 0.3, 128, 16]} />;
      default: return <torusGeometry args={[1, 0.4, 16, 100]} />;
    }
  }, [type]);

  return (
    <mesh ref={meshRef}>
      {geometry}
      <MeshWobbleMaterial 
        color={isHovered ? "#FFFFFF" : "#D4D4D4"} 
        factor={isHovered ? 0.2 : 0.05} 
        speed={1} 
        roughness={0.2}
        metalness={0.5}
      />
    </mesh>
  );
}

export function ProductCard3D({ name, price, modelType, isCustomizable }: ProductCard3DProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white border border-border p-0 flex flex-col h-[460px] hover:shadow-2xl hover:shadow-secondary/5 transition-all duration-500 overflow-hidden"
    >
      <div className="flex-1 w-full relative bg-surface/50">
        <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <Suspense fallback={null}>
            <Center>
              <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <Model type={modelType} isHovered={isHovered} />
              </Float>
            </Center>
          </Suspense>
          {isHovered && <OrbitControls enableZoom={false} />}
        </Canvas>
        
        {isCustomizable && (
          <div className="absolute top-4 left-4 glass px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-secondary flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-neutral rounded-full animate-pulse" />
            Personalizable
          </div>
        )}
      </div>

      <div className="p-8 space-y-4 bg-white relative z-10">
        <div className="flex justify-between items-baseline">
          <Typography variant="small" className="text-neutral/60">
            {isCustomizable ? "Configuración disponible" : "Stock Digital"}
          </Typography>
          <Typography variant="h3" className="text-secondary font-black">
            ${price.toFixed(2)}
          </Typography>
        </div>
        
        <Typography variant="h3" className="text-xl group-hover:text-neutral transition-colors duration-300">
          {name}
        </Typography>

        <div className="pt-4 flex gap-2">
          <button className="flex-1 py-4 bg-secondary text-primary text-[10px] font-bold uppercase tracking-[0.15em] hover:bg-neutral transition-all duration-300 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
            Añadir al Carrito
          </button>
          <button className="w-12 h-12 border border-border flex items-center justify-center hover:border-secondary transition-all duration-300 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 delay-75">
             <span className="w-2 h-2 border-r-2 border-b-2 border-secondary rotate-[-45deg]" />
          </button>
        </div>
      </div>
      
      {/* Decorative background number */}
      <span className="absolute -bottom-8 -right-4 text-[10rem] font-black text-secondary/5 select-none pointer-events-none group-hover:text-neutral/10 transition-colors duration-500">
        0{ (name.charCodeAt(0) % 9) + 1 }
      </span>
    </motion.div>
  );
}
