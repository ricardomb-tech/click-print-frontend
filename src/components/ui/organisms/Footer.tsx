import { Typography } from "@/components/ui/atoms/Typography";
import Link from "next/link";
import { Twitter, Instagram, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-secondary text-primary py-24 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Brand */}
          <div className="space-y-6">
            <Typography variant="h3" className="text-2xl font-black tracking-tighter">CLICK PRINT</Typography>
            <Typography variant="p" className="text-neutral text-sm leading-relaxed max-w-xs">
              Manufactura aditiva de alta precisión. Del código al objeto físico con calidad industrial.
            </Typography>
            <div className="flex gap-4">
              <SocialIcon icon={<Twitter className="w-4 h-4" />} />
              <SocialIcon icon={<Instagram className="w-4 h-4" />} />
              <SocialIcon icon={<Linkedin className="w-4 h-4" />} />
            </div>
          </div>

          {/* Links Groups */}
          <div>
            <Typography variant="small" className="mb-6 block font-bold text-white/40">Plataforma</Typography>
            <ul className="space-y-4 list-none p-0">
              <FooterLink href="/store">Tienda B2C</FooterLink>
              <FooterLink href="/industrial">Servicios B2B</FooterLink>
              <FooterLink href="/quote">Cotizador STL</FooterLink>
            </ul>
          </div>

          <div>
            <Typography variant="small" className="mb-6 block font-bold text-white/40">Empresa</Typography>
            <ul className="space-y-4 list-none p-0">
              <FooterLink href="/about">Nosotros</FooterLink>
              <FooterLink href="#">Sostenibilidad</FooterLink>
              <FooterLink href="#">Contacto</FooterLink>
            </ul>
          </div>

          <div>
            <Typography variant="small" className="mb-6 block font-bold text-white/40">Contacto</Typography>
            <ul className="space-y-2 list-none p-0">
              <li className="text-neutral text-sm">info@clickprint.tech</li>
              <li className="text-neutral text-sm">+34 900 000 000</li>
              <li className="text-neutral text-sm">Madrid, España</li>
            </ul>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <Typography variant="small" className="text-[10px] text-neutral lowercase">
            © 2026 Click Print Lab. Todos los derechos reservados.
          </Typography>
          <div className="flex gap-6">
            <Link href="#" className="text-neutral hover:text-primary transition-colors text-[10px] uppercase tracking-widest font-bold">Privacidad</Link>
            <Link href="#" className="text-neutral hover:text-primary transition-colors text-[10px] uppercase tracking-widest font-bold">Términos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <button className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-neutral hover:text-neutral transition-all duration-300">
      {icon}
    </button>
  );
}

function FooterLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <li>
      <Link 
        href={href} 
        className={cn("text-neutral hover:text-primary transition-colors text-sm font-medium", className)}
      >
        {children}
      </Link>
    </li>
  );
}
