"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MousePointer2, Zap } from "lucide-react";
import { Typography } from "@/components/ui/atoms/Typography";
import { Button } from "@/components/ui/atoms/Button";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Tienda", href: "/store" },
  { name: "Industrial", href: "/industrial" },
  { name: "Cotizador", href: "/quote" },
  { name: "Nosotros", href: "/about" },
];

interface NavbarProps {
  dark?: boolean;
}

export function Navbar({ dark }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const textColor = isScrolled ? "text-secondary" : dark ? "text-primary" : "text-secondary";

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-6",
        isScrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-secondary/5 py-4 shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12 flex items-center justify-center">
            <motion.div
              animate={{ rotate: isScrolled ? 180 : 0 }}
              className={cn("absolute inset-0 border-2 rounded-sm transition-colors duration-500", isScrolled ? "border-secondary" : dark ? "border-primary" : "border-secondary")}
            />
            <Zap className={cn("w-6 h-6 transition-all duration-500 group-hover:scale-110 group-hover:text-neutral", isScrolled ? "text-secondary" : dark ? "text-primary" : "text-secondary")} />
          </div>
          <div className="flex flex-col -gap-1">
            <Typography variant="h3" className={cn("text-xl md:text-2xl font-black tracking-tighter leading-none transition-colors duration-500", isScrolled ? "text-secondary" : dark ? "text-primary" : "text-secondary")}>
              CLICK PRINT
            </Typography>
            <Typography variant="small" className={cn("text-[8px] font-bold tracking-[0.4em] transition-colors duration-500", isScrolled ? "text-neutral" : dark ? "text-white/50" : "text-neutral")}>
              ADDITIVE LAB
            </Typography>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative group py-2"
            >
              <Typography variant="small" className={cn("transition-colors duration-300 font-bold", isScrolled ? "text-secondary/60 group-hover:text-secondary" : dark ? "text-white/60 group-hover:text-white" : "text-secondary/60 group-hover:text-secondary")}>
                {link.name}
              </Typography>
              <span className={cn("absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] transition-all duration-300 group-hover:w-full", isScrolled ? "bg-secondary" : dark ? "bg-primary" : "bg-secondary")} />
            </Link>
          ))}
          <Button variant={isScrolled ? "primary" : dark ? "secondary" : "primary"} size="sm" onClick={() => window.location.href = "/quote"} className="ml-4">
            Empezar Proyecto
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn("md:hidden", isScrolled ? "text-secondary" : dark ? "text-primary" : "text-secondary")}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-primary border-b border-border p-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Typography variant="h3" className="text-2xl text-secondary">
                  {link.name}
                </Typography>
              </Link>
            ))}
            <Button variant="secondary" className="w-full mt-4" onClick={() => window.location.href = "/quote"}>
              Cotizar Ahora
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
