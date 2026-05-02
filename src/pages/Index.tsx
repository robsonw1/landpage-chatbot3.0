import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion } from "@/components/ui/accordion";
import { CountdownTimer } from "@/components/CountdownTimer";
import { BenefitCard } from "@/components/BenefitCard";
import { BonusCard } from "@/components/BonusCard";
import { FAQItem } from "@/components/FAQItem";
import { LeadCaptureSection } from "@/components/LeadCaptureSection";
import {
  MessageCircle,
  FileText,
  Mic,
  Calendar,
  Image,
  Clock,
  Check,
  Shield,
  Zap,
  Star,
  Users,
  TrendingUp,
} from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.png";
import testimonial2 from "@/assets/testimonial-2.png";
import testimonial3 from "@/assets/testimonial-3.png";

const Index = () => {
  const handleCTAClick = () => {
    window.open("https://pay.kiwify.com.br/2YApSqR", "_blank");
  };

  const handleScrollToPrice = () => {
    const element = document.getElementById("pricing-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Lead Capture Section - Free Version */}
      <LeadCaptureSection />

      {/* Divider */}
      <div className="bg-gradient-to-b from-muted/30 via-primary/5 to-muted/30 py-12">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="animate-bounce">
              <svg className="w-8 h-8 text-primary" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </div>
            <p className="text-foreground text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-cta bg-clip-text text-transparent">
              Ou conheça a versão completa premium
            </p>
            <div className="animate-bounce delay-150">
              <svg className="w-8 h-8 text-cta" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section - Premium Version */}
      <section className="relative bg-gradient-dark text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cta rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-8">
            <Badge className="bg-cta text-cta-foreground text-sm px-4 py-2 mb-6">
              🚀 VERSÃO PREMIUM - ACESSO VITALÍCIO
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              O Chatbot para WhatsApp que{" "}
              <span className="text-primary">Envia Tudo Automaticamente</span>
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-gray-300 leading-relaxed max-w-4xl mx-auto">
              Sem mensalidades, sem limites e funcionando 24h por dia
            </p>
            <p className="text-lg md:text-xl mb-10 text-gray-400 max-w-3xl mx-auto">
              Aprenda a criar seu próprio robô profissional para WhatsApp e automatize mensagens, áudios, imagens, vídeos, documentos e disparos em massa
            </p>
            
            {/* Video Demo */}
            <div className="max-w-4xl mx-auto mb-10">
              <p className="text-primary text-lg font-semibold mb-6">
                🎥 DEMONSTRAÇÃO AO VIVO
              </p>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-elegant border-4 border-primary/20">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/GhU9jcVw9iE?controls=1&modestbranding=1&rel=0&showinfo=0&disablekb=1&fs=0"
                  title="Chatbot WhatsApp em ação"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            <Button
              onClick={handleScrollToPrice}
              size="lg"
              className="bg-gradient-cta text-cta-foreground text-sm sm:text-base md:text-xl px-4 sm:px-8 md:px-12 py-4 sm:py-6 md:py-7 rounded-full shadow-cta hover:scale-105 transition-transform font-bold w-full sm:w-auto whitespace-normal leading-tight"
            >
              QUERO CRIAR MEU CHATBOT AGORA 🚀
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Tudo que Você Vai Conseguir Fazer
            </h2>
            <p className="text-xl text-muted-foreground">
              Recursos profissionais que vão transformar seu atendimento
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <BenefitCard
              icon={MessageCircle}
              title="Captura de Contatos"
              description="Pegue os contatos e responda com o nome dos seus clientes automaticamente, criando uma experiência personalizada."
            />
            <BenefitCard
              icon={FileText}
              title="Envio de PDFs e Documentos"
              description="Aprenda a enviar boletos, notas fiscais, contratos e qualquer arquivo sem limite de tamanho."
            />
            <BenefitCard
              icon={Mic}
              title="Áudios Automatizados"
              description="Envie áudios que simulam gravação humana, como se você tivesse gravado na hora para cada cliente."
            />
            <BenefitCard
              icon={Calendar}
              title="Mensagens em Massa Programadas"
              description="Agende mensagens por data e hora para reengajar contatos e aumentar suas conversões."
            />
            <BenefitCard
              icon={Image}
              title="Envio Ilimitado de Mídias"
              description="Aprenda a enviar imagens e vídeos automaticamente, sem limites de quantidade ou tamanho."
            />
            <BenefitCard
              icon={Clock}
              title="Funcionamento 24/7"
              description="Configure seu chatbot para rodar 24 horas por dia, 7 dias por semana, sem computador ligado."
            />
            <BenefitCard
              icon={Zap}
              title="Integração com Webhooks n8n"
              description="Conecte seu chatbot com qualquer serviço externo através de webhooks usando a plataforma n8n para automações avançadas."
            />
          </div>
        </div>
      </section>


      {/* Student Project Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <Badge className="bg-success text-success-foreground text-lg px-6 py-2 mb-6">
              ⭐ PROJETOS REAIS DE ALUNOS
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Veja os Projetos{" "}
              <span className="text-primary">dos Nossos Alunos</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Resultados reais de quem aplicou o método
            </p>
          </div>

          <div className="space-y-8">
            <div className="max-w-md mx-auto">
              <div className="relative rounded-2xl overflow-hidden shadow-elegant border-4 border-success/30" style={{ aspectRatio: '9/16' }}>
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/YlKSsBruckY?controls=1&modestbranding=1&rel=0&showinfo=0&disablekb=1&fs=0"
                  title="Projeto de aluno - Chatbot WhatsApp"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-elegant border-4 border-success/30">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/NwpmcixaHmE?controls=1&modestbranding=1&rel=0&showinfo=0&disablekb=1&fs=0"
                  title="Projeto de aluno - Chatbot WhatsApp"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bonus Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge className="bg-cta text-cta-foreground text-lg px-6 py-2 mb-6">
              ⚡ BÔNUS EXCLUSIVOS
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              +3 Super Bônus para{" "}
              <span className="text-primary">Você Faturar Ainda Mais</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <BonusCard
              number="BÔNUS 01"
              title="Recuperando Investimento em 7 Dias"
              description="Método completo para faturar no mínimo R$ 4.000/mês oferecendo chatbots para empresas locais."
              originalPrice="R$ 197,00"
            />
            <BonusCard
              number="BÔNUS 02"
              title="Script de Disparo em Massa"
              description="Script pronto para automatizar disparos programados por data e hora, economizando horas de trabalho."
              originalPrice="R$ 147,00"
            />
            <BonusCard
              number="BÔNUS 03"
              title="WhatsApp Inbanível"
              description="Método exclusivo para desbloquear números rapidamente e aquecer chips em apenas 24 horas."
              originalPrice="R$ 97,00"
            />
          </div>
        </div>
      </section>

      {/* Social Proof - Testimonials */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Depoimentos Reais dos Alunos
            </h2>
            <p className="text-xl text-muted-foreground">
              Veja o que quem já está usando está dizendo
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="flex justify-center">
              <img 
                src={testimonial1} 
                alt="Depoimento de aluno no WhatsApp" 
                className="rounded-2xl shadow-elegant border-2 border-border hover:scale-105 transition-transform w-full max-w-sm"
              />
            </div>
            <div className="flex justify-center">
              <img 
                src={testimonial2} 
                alt="Depoimento de aluno no WhatsApp" 
                className="rounded-2xl shadow-elegant border-2 border-border hover:scale-105 transition-transform w-full max-w-sm"
              />
            </div>
            <div className="flex justify-center">
              <img 
                src={testimonial3} 
                alt="Depoimento de aluno no WhatsApp" 
                className="rounded-2xl shadow-elegant border-2 border-border hover:scale-105 transition-transform w-full max-w-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 px-4 bg-gradient-dark text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Por Que Este É o{" "}
              <span className="text-primary">Melhor Chatbot do Mercado?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              "ÚNICO com acesso vitalício - pague uma vez, use para sempre",
              "Envia tudo que um WhatsApp comum envia - sem limitações",
              "Acesso imediato no e-mail - comece a usar hoje mesmo",
              "Versão Premium completa - todas as funcionalidades",
              "Sem mensalidades - economize milhares de reais",
              "Atualizações gratuitas - sempre a versão mais recente",
              "Suporte técnico dedicado - tire suas dúvidas rapidamente",
              "Robô que funciona sozinho 24/7 - trabalha enquanto você dorme",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-white/5 p-4 rounded-lg border border-white/10">
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Offer Section */}
      <section id="pricing-section" className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-8 md:p-12 border-4 border-cta shadow-cta bg-gradient-to-br from-cta/5 to-cta/10">
            <div className="text-center">
              <Badge className="bg-destructive text-destructive-foreground text-lg px-6 py-2 mb-6">
                ⚠️ OFERTA ESPECIAL - ACESSO VITALÍCIO
              </Badge>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Garanta Seu Acesso à Versão Premium
              </h2>

              <div className="mb-8">
                <p className="text-lg text-muted-foreground mb-2">De:</p>
                <p className="text-3xl text-muted-foreground line-through mb-4">R$ 97,00</p>
                <p className="text-lg text-foreground mb-2">Por apenas:</p>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-2xl text-foreground">R$</span>
                  <span className="text-6xl md:text-7xl font-bold text-primary">47</span>
                </div>
                <p className="text-xl text-muted-foreground mb-6">Pagamento único - Sem mensalidades</p>
              </div>

              <div className="mb-8">
                <p className="text-lg font-semibold mb-4 text-foreground">
                  ⏰ Esta oferta expira em:
                </p>
                <CountdownTimer />
              </div>

              <Button
                onClick={handleCTAClick}
                size="lg"
                className="bg-gradient-cta text-cta-foreground text-sm sm:text-base md:text-xl lg:text-2xl px-4 sm:px-8 md:px-10 lg:px-12 py-4 sm:py-5 md:py-6 lg:py-8 rounded-full shadow-cta hover:scale-105 transition-transform font-bold w-full whitespace-normal leading-tight"
              >
                QUERO A VERSÃO COMPLETA AGORA 🚀
              </Button>

              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Shield className="w-5 h-5" />
                <p className="text-sm">Compra 100% segura e protegida</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-8 md:p-12 border-2 border-success bg-success/5">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 rounded-full bg-success flex items-center justify-center">
                  <Shield className="w-16 h-16 text-success-foreground" />
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-4 text-foreground">
                  Garantia Incondicional de 7 Dias
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Você tem 7 dias para testar todo o conteúdo, criar seus chatbots e ver os resultados. 
                  Se por qualquer motivo você não gostar ou achar que não é para você, 
                  basta enviar um único e-mail que eu devolvo 100% do seu dinheiro. 
                  Sem perguntas, sem burocracia.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-muted-foreground">
              Tire suas últimas dúvidas
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <FAQItem
              value="item-1"
              question="Posso criar quantos robôs eu quiser?"
              answer="Sim! Não há limite de chatbots que você pode criar. Com acesso vitalício, você pode desenvolver quantos projetos precisar para seus clientes ou negócios."
            />
            <FAQItem
              value="item-2"
              question="Preciso pagar alguma mensalidade depois?"
              answer="Não! O pagamento é único. Você paga apenas R$ 47 uma vez e tem acesso para sempre, sem mensalidades ocultas."
            />
            <FAQItem
              value="item-3"
              question="Preciso deixar meu computador ligado 24 horas?"
              answer="Não! Você aprenderá a configurar seu chatbot para funcionar em servidores na nuvem, rodando 24/7 sem precisar de seu computador."
            />
            <FAQItem
              value="item-4"
              question="É muito difícil de configurar?"
              answer="Não! O curso foi desenvolvido do zero para iniciantes. Você vai seguir passo a passo com vídeos práticos e suporte completo."
            />
            <FAQItem
              value="item-5"
              question="Em quanto tempo consigo colocar meu chatbot para funcionar?"
              answer="No mesmo dia! As aulas são objetivas e práticas. A maioria dos alunos coloca o primeiro chatbot no ar em poucas horas."
            />
            <FAQItem
              value="item-6"
              question="Tem suporte?"
              answer="Sim! Você terá acesso ao suporte técnico via WhatsApp para tirar todas as suas dúvidas durante sua jornada."
            />
            <FAQItem
              value="item-7"
              question="Tem garantia?"
              answer="Sim! Garantia incondicional de 7 dias. Se não gostar, devolvemos 100% do seu investimento, sem perguntas."
            />
          </Accordion>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-gradient-dark text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Está Pronto Para Transformar Seu Atendimento?
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            Junte-se a centenas de alunos que já estão automatizando e faturando com chatbots
          </p>
          <Button
            onClick={handleCTAClick}
            size="lg"
            className="bg-gradient-cta text-cta-foreground text-base sm:text-xl md:text-2xl px-6 sm:px-10 md:px-12 py-6 sm:py-7 md:py-8 rounded-full shadow-cta hover:scale-105 transition-transform font-bold w-full sm:w-auto"
          >
            SIM, QUERO CRIAR MEU CHATBOT AGORA 🚀
          </Button>
          <p className="mt-6 text-sm text-gray-400">
            Acesso imediato após a confirmação do pagamento
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4 text-foreground">Chatbot WhatsApp 3.0</h3>
              <p className="text-muted-foreground text-sm">
                A solução completa para automação de WhatsApp sem mensalidades.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-foreground">Links Úteis</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Política de Privacidade
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Termos de Uso
                  </a>
                </li>
                <li>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Contato
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-foreground">Suporte</h3>
              <p className="text-muted-foreground text-sm mb-2">
                <a 
                  href="https://wa.me/5521972243112?text=quero%20saber%20mais%20sobre%20o%20chatbot" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  WhatsApp: (21) 97224-3112
                </a>
              </p>
              <p className="text-muted-foreground text-sm">
                Email: robsonw.negocios@gmail.com
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
            <p className="mb-4">
              © 2024 Chatbot WhatsApp 3.0. Todos os direitos reservados.
            </p>
            <p className="text-xs max-w-3xl mx-auto">
              Este site não faz parte do site do Facebook ou Facebook Inc. Além disso, este site NÃO é endossado pelo Facebook de forma alguma. 
              FACEBOOK é uma marca registrada da FACEBOOK, Inc.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
