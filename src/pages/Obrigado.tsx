import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, MessageCircle, Mail } from "lucide-react";

const Obrigado = () => {
  const handleWhatsAppClick = () => {
    window.open("https://api.whatsapp.com/send?phone=5521994574393&text=", "_blank");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-20">
      <Card className="max-w-3xl w-full p-8 md:p-12 text-center border-4 border-primary shadow-primary">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-6">
            <CheckCircle className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            🎉 Acesso Quase Liberado!
          </h1>
        </div>

        <div className="mb-8 space-y-4">
          <p className="text-xl md:text-2xl text-foreground font-semibold">
            Parabéns, seu acesso gratuito está sendo liberado!
          </p>
          <p className="text-lg text-muted-foreground">
            Para finalizar o envio para o seu e-mail.
          </p>
          <p className="text-lg text-foreground font-medium">
            Entre no grupo exclusivo para receber avisos, novos módulos e atualizações.
          </p>
        </div>

        <Button
          onClick={handleWhatsAppClick}
          size="lg"
          className="bg-gradient-cta text-cta-foreground text-xl md:text-2xl px-12 py-8 rounded-full shadow-cta hover:scale-105 transition-transform font-bold w-full md:w-auto mb-8"
        >
          <MessageCircle className="w-6 h-6 mr-2" />
          ENTRAR NO GRUPO DO WHATSAPP
        </Button>

        <div className="bg-muted/30 border-2 border-border rounded-xl p-6">
          <div className="flex items-start gap-3 text-left">
            <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Importante:</strong> Se o e-mail não chegar em 2 minutos após entrar no grupo, verifique sua caixa de spam ou lixo eletrônico.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Precisa de ajuda? Entre em contato pelo WhatsApp acima.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Obrigado;
