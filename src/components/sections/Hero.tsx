"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Typography } from "@/components/ui/atoms/Typography";
import { Button } from "@/components/ui/atoms/Button";
import { ArrowDown } from "lucide-react";

const HeroScene = dynamic(() => import("@/components/3d/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#0A0A0A] flex items-center justify-center">
      <Typography variant="small" className="animate-pulse">
        Cargando Experiencia 3D...
      </Typography>
    </div>
  ),
});

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-3 glass px-4 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-neutral mb-4">
             <span className="w-2 h-2 bg-neutral rounded-full animate-ping" />
             Additive Manufacturing 4.0
          </div>
          
          <Typography variant="hero" className="text-white pointer-events-auto mix-blend-difference">
            LA NUEVA ERA DE LA
          </Typography>
          <Typography
            variant="h1"
            className="text-white md:text-[6vw] -mt-4 md:-mt-10 pointer-events-auto drop-shadow-2xl"
          >
            MANUFACTURA
          </Typography>
          
          <Typography
            variant="p"
            className="max-w-xl mt-8 text-white/70 pointer-events-auto text-lg md:text-xl font-light"
          >
            Del código al objeto. Producción industrial bajo demanda con precisión micrométrica y materiales del futuro.
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex flex-col md:flex-row gap-6 pointer-events-auto"
        >
          <Button variant="secondary" size="lg" className="shadow-xl shadow-black/20">
            Explorar Tienda
          </Button>
          <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-secondary">
            Cotización Industrial
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <ArrowDown className="w-8 h-8 text-primary/50" />
      </motion.div>
    </section>
  );
}
