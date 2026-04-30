import { Navbar } from "@/components/ui/organisms/Navbar";
import { Footer } from "@/components/ui/organisms/Footer";
import { QuoteTool } from "@/features/quote/components/QuoteTool";
import { Typography } from "@/components/ui/atoms/Typography";

export const metadata = {
  title: "Cotizador STL | Click Print",
  description: "Sube tu archivo STL y obtén una cotización instantánea basada en material, escala y densidad.",
};

export default function QuotePage() {
  return (
    <main className="bg-primary min-h-screen">
      <Navbar />
      
      <div className="pt-24">
        <QuoteTool />
      </div>

      <Footer />
    </main>
  );
}
