"use client";

import { Typography } from "@/components/ui/atoms/Typography";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function CountUp({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { label: "inventario físico", value: 0, suffix: " m²" },
  { label: "materiales disponibles", value: 30, suffix: "+" },
  { label: "entrega promedio", value: 48, suffix: "h" },
  { label: "personalizable", value: 100, suffix: "%" },
];

export function WhyClickPrint() {
  return (
    <section className="py-32 px-6 md:px-12 bg-surface relative">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#111 1px, transparent 0)", backgroundSize: "40px 40px" }} />
      
      <div className="max-w-screen-2xl mx-auto relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mb-32">
          {stats.map((stat, i) => (
            <div key={i} className="text-center space-y-2">
              <Typography variant="h2" className="text-5xl md:text-7xl font-bold">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </Typography>
              <Typography variant="small" className="text-[10px] text-neutral lowercase tracking-widest">
                {stat.label}
              </Typography>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: "Inventario Digital", desc: "Reduce costos eliminando el almacenamiento físico. Fabrica solo lo que vendes." },
            { title: "Personalización Extrema", desc: "Cada objeto puede ser único sin costos adicionales de utillaje." },
            { title: "Sostenibilidad", desc: "Minimiza residuos produciendo bajo demanda con materiales biodegradables." }
          ].map((card, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-10 border border-border bg-primary space-y-6"
            >
              <Typography variant="h3" className="text-2xl">{card.title}</Typography>
              <Typography variant="p" className="text-neutral text-sm">
                {card.desc}
              </Typography>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
