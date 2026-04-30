"use client";

import { useRef, useEffect } from "react";
import { Typography } from "@/components/ui/atoms/Typography";
import { motion, useScroll, useTransform } from "framer-motion";
import { FileCode, Calculator, PackageCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const steps = [
  {
    title: "Sube tu Diseño",
    desc: "Carga tu archivo STL o elige uno de nuestro catálogo curado.",
    icon: FileCode,
    model: "file",
  },
  {
    title: "Cotiza en Vivo",
    desc: "Elige material, color y acabados. Obtén precio al instante.",
    icon: Calculator,
    model: "calc",
  },
  {
    title: "Recibe en Casa",
    desc: "Fabricamos con precisión industrial y enviamos a todo el país.",
    icon: PackageCheck,
    model: "box",
  },
];

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".step-item", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
        y: 100,
        opacity: 0,
        stagger: 0.3,
        duration: 1,
        ease: "power4.out",
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-32 px-6 md:px-12 bg-white relative overflow-hidden">
      {/* Animated background line */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-border z-0 hidden lg:block" />

      <div className="max-w-screen-2xl mx-auto relative z-10" ref={containerRef}>
        <div className="text-center mb-24">
          <Typography variant="small" className="mb-4">Flujo de Trabajo</Typography>
          <Typography variant="h2">¿Cómo funciona?</Typography>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
          {steps.map((step, i) => (
            <div key={i} className="step-item flex flex-col items-center text-center space-y-8">
              <div className="w-24 h-24 bg-surface border border-border flex items-center justify-center relative group">
                <div className="absolute -inset-2 border border-secondary/10 group-hover:border-secondary/40 transition-all duration-500 scale-90 group-hover:scale-100" />
                <step.icon className="w-10 h-10 text-secondary" />
                <span className="absolute -top-4 -left-4 text-4xl font-bold text-neutral/10">{i + 1}</span>
              </div>
              <div className="space-y-4">
                <Typography variant="h3" className="text-2xl">{step.title}</Typography>
                <Typography variant="p" className="text-neutral max-w-xs mx-auto">
                  {step.desc}
                </Typography>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
