"use client";

import { Typography } from "@/components/ui/atoms/Typography";
import { motion } from "framer-motion";

const items = Array.from({ length: 8 }).map((_, i) => ({
  id: i,
  name: `Proyecto ${i + 1}`,
  rating: "5.0",
  image: `https://picsum.photos/seed/${i + 50}/400/400` // Using placeholders as requested
}));

export function Gallery() {
  return (
    <section className="py-32 bg-primary overflow-hidden">
      <div className="text-center mb-16 px-6">
        <Typography variant="small" className="mb-4">Social Proof</Typography>
        <Typography variant="h2">Resultados Reales</Typography>
      </div>

      <div className="flex flex-col gap-8">
        {/* Row 1: Left to Right */}
        <div className="flex whitespace-nowrap">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-8"
          >
            {[...items, ...items].map((item, i) => (
              <div key={i} className="inline-block w-[300px] bg-surface p-4 border border-border group">
                <div className="aspect-square bg-neutral/10 mb-4 overflow-hidden relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale transition-all duration-500" />
                </div>
                <div className="flex justify-between items-center">
                  <Typography variant="small" className="text-[10px] font-bold">{item.name}</Typography>
                  <Typography variant="small" className="text-[10px] text-neutral">★ {item.rating}</Typography>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Row 2: Right to Left */}
        <div className="flex whitespace-nowrap">
          <motion.div
            animate={{ x: [-1000, 0] }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="flex gap-8"
          >
            {[...items, ...items].map((item, i) => (
              <div key={i} className="inline-block w-[300px] bg-surface p-4 border border-border group">
                <div className="aspect-square bg-neutral/10 mb-4 overflow-hidden relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale transition-all duration-500" />
                </div>
                <div className="flex justify-between items-center">
                  <Typography variant="small" className="text-[10px] font-bold">{item.name}</Typography>
                  <Typography variant="small" className="text-[10px] text-neutral">★ {item.rating}</Typography>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
