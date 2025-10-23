import { Button } from '@/components/ui/Button';

export function HeroSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Video Background */}
      <video 
        autoPlay 
        muted 
        loop 
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/video/Camionete_da_Polícia_em_Direção_ao_Usuário.mp4" type="video/mp4" />
      </video>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      
      {/* Content */}
      <div className="container mx-auto px-6 relative z-20">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight drop-shadow-lg">
            Sua aprovação é uma <span className="text-primary">missão</span>.<br />
            Nós somos seu <span className="text-primary">plano de batalha</span>.
          </h1>
          
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            O primeiro <strong className="text-primary">Sistema de Gestão de Estudos</strong> 100% focado em 
            <strong className="text-primary"> Carreiras Policiais</strong>. Assuma o controle total do seu 
            <strong className="text-primary"> edital</strong>, do seu <strong className="text-primary">ciclo</strong> e das suas 
            <strong className="text-primary"> revisões</strong>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <a 
              href="/cadastro"
              className="inline-flex items-center justify-center h-11 px-8 py-4 bg-primary hover:bg-red-600 text-white text-lg font-semibold transition-all duration-300 shadow-xl rounded-md"
            >
              Começar Agora - Grátis
            </a>
            <Button variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold backdrop-blur-sm">
              Ver Demonstração
            </Button>
          </div>
          
          <p className="text-sm text-gray-300 drop-shadow-lg">
            Sem cartão de crédito • 1 mês grátis • Cancele quando quiser
          </p>
        </div>
      </div>
    </section>
  );
}
