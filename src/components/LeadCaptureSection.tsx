import { Badge } from "@/components/ui/badge";
import { Gift } from "lucide-react";

export const LeadCaptureSection = () => {

  return (
    <section className="relative bg-gradient-dark text-white py-20 px-4 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cta rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="text-left">
            <Badge className="bg-primary text-primary-foreground text-lg px-6 py-2 mb-6 inline-flex items-center gap-2">
              <Gift className="w-5 h-5" />
              RECEBA ACESSO GRATUITO
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Dobre suas Vendas com o poder de{" "}
              <span className="text-primary">10 atendentes</span>
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-gray-300 leading-relaxed">
              Comece a automatizar seu WhatsApp hoje mesmo, completamente grátis
            </p>
            <p className="text-lg md:text-xl mb-8 text-gray-400">
              Acesso liberado automaticamente no seu email em algumas horas.
            </p>
            <div className="text-gray-400 text-sm">
              <p>✅ Acesso imediato • ✅ 100% Gratuito • ✅ Sem cartão de crédito</p>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="flex justify-center lg:justify-end">
            <iframe 
              width="540" 
              height="700" 
              src="https://99a52093.sibforms.com/serve/MUIFAFZfqiyOyNgGMOdE5M-YT6n5eeUZOesAOzPkpw771vCUIQ-TIOskkBD5oDielJWDIjEFhDBYn6AgLGNKnJZKlHjN-MYhaWLFZpe2vh_-kET_WmvLpkkXlIB4cXzNAv8G-uVApW-q2sKTuYZ6HfjwYs7m_cCX7gqWRnYpR_xLrMwHos3V9zqlcNGjbAztv6HR5nq649YoNfRW" 
              frameBorder="0" 
              scrolling="no" 
              allowFullScreen 
              style={{ display: 'block', marginLeft: 'auto', marginRight: 'auto', maxWidth: '100%', overflow: 'hidden' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
