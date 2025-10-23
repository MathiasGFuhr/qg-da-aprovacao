/**
 * Landing Page - Página de Propaganda
 * Adere ao Contrato 1.2 (Server Components) e 2.1 (SoC)
 */

import { Button } from '@/components/ui/Button';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="bg-black/95 backdrop-blur-sm shadow-lg border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="relative w-12 h-12">
        <Image
                  src="/logo-qg.png"
                  alt="QG da Aprovação"
                  fill
                  className="object-contain"
          priority
        />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-foreground">QG da Aprovação</span>
                <span className="text-xs text-secondary-foreground font-medium">Sistema de Gestão de Estudos</span>
              </div>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#recursos" className="text-secondary-foreground hover:text-primary transition-colors font-medium relative group">
                Recursos
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
              <a href="#depoimentos" className="text-secondary-foreground hover:text-primary transition-colors font-medium relative group">
                Depoimentos
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
              <a href="#precos" className="text-secondary-foreground hover:text-primary transition-colors font-medium relative group">
                Preços
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
            </div>
            <div className="flex space-x-3">
              <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                Entrar
              </Button>
              <Button size="sm" className="bg-primary-gradient hover:shadow-lg transition-all duration-300">
                Começar Grátis
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-qg-hero relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-geometric-elements"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/10 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary/3 rounded-full blur-2xl animate-pulse-slow"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
                Sua aprovação é uma <span className="text-primary">missão</span>.<br />
                Nós somos seu <span className="text-primary">plano de batalha</span>.
          </h1>
              <div className="w-32 h-1 bg-primary mx-auto rounded-full"></div>
            </div>
            
            <p className="text-xl md:text-2xl text-secondary-foreground max-w-3xl mx-auto leading-relaxed">
              O primeiro <strong className="text-primary">Sistema de Gestão de Estudos</strong> 100% focado em 
              <strong className="text-primary"> Carreiras Policiais</strong>. Assuma o controle total do seu 
              <strong className="text-primary"> edital</strong>, do seu <strong className="text-primary">ciclo</strong> e das suas 
              <strong className="text-primary"> revisões</strong>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button size="lg" className="bg-primary-gradient hover:shadow-hero text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                🚀 Começar Agora - Grátis
              </Button>
              <Button variant="outline" size="lg" className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 text-lg font-semibold glass-effect">
                📹 Ver Demonstração
              </Button>
            </div>
            
            <p className="text-sm text-secondary-foreground">
              ✅ Sem cartão de crédito • ✅ Teste grátis por 14 dias • ✅ Cancele quando quiser
            </p>
          </div>
        </div>
      </section>

      {/* Seção de Identificação da Dor */}
      <section className="py-20 bg-qg-military relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-hexagon-pattern"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-2xl animate-float" style={{animationDelay: '3s'}}></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-8">
              Você estuda, estuda... e sente que <span className="text-primary">não sai do lugar</span>?
            </h2>
            
            <p className="text-xl text-secondary-foreground mb-12">
              A falta de um método claro é o maior inimigo do concurseiro. <strong className="text-primary">Identifique-se:</strong>
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div className="bg-card-gradient p-8 rounded-xl border-l-4 border-primary shadow-card hover:shadow-card-hover transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="text-primary text-2xl">😵</div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Sente-se perdido no meio de tantos PDFs e videoaulas?
                    </h3>
                    <p className="text-secondary-foreground">
                      Milhares de materiais espalhados, sem organização, sem direção clara.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card-gradient p-8 rounded-xl border-l-4 border-primary shadow-card hover:shadow-card-hover transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="text-primary text-2xl animate-float">🧠</div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Não sabe o que revisar e acaba esquecendo o que estudou há 3 semanas?
                    </h3>
                    <p className="text-secondary-foreground">
                      A curva do esquecimento está trabalhando contra você, não a favor.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card-gradient p-8 rounded-xl border-l-4 border-primary shadow-card hover:shadow-card-hover transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="text-primary text-2xl animate-pulse-slow">❓</div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Termina o dia sem saber se o seu estudo foi realmente produtivo?
                    </h3>
                    <p className="text-secondary-foreground">
                      Horas estudadas não significam horas bem aproveitadas.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card-gradient p-8 rounded-xl border-l-4 border-primary shadow-card hover:shadow-card-hover transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="text-primary text-2xl animate-float">📊</div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Tenta usar planilhas complexas que mais atrapalham do que ajudam?
                    </h3>
                    <p className="text-secondary-foreground">
                      Ferramentas que deveriam facilitar, mas só complicam sua vida.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 p-8 bg-primary-gradient text-white rounded-xl shadow-hero">
              <h3 className="text-2xl font-bold mb-4">
                Se você se identificou com <span className="text-yellow-300">pelo menos uma</span> dessas situações...
              </h3>
              <p className="text-lg mb-6">
                Você está perdendo tempo, dinheiro e oportunidades. Mas isso <strong>pode mudar hoje</strong>.
              </p>
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                🚀 Descobrir a Solução
              </Button>
            </div>
          </div>
        </div>
      </section>


      {/* Recursos */}
      <section id="recursos" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Por que escolher o <span className="text-primary">QG da Aprovação</span>?
            </h2>
            <p className="text-xl text-secondary-foreground max-w-2xl mx-auto">
              Tecnologia de ponta baseada em pesquisas científicas sobre aprendizagem e memória
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card-gradient p-8 rounded-xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300">
              <div className="text-primary text-4xl mb-4">🧠</div>
              <h3 className="text-xl font-bold text-foreground mb-3">Repetição Espaçada Inteligente</h3>
              <p className="text-secondary-foreground mb-4">
                Algoritmo baseado na curva do esquecimento que programa suas revisões no momento ideal para máxima retenção.
              </p>
              <ul className="text-sm text-secondary-foreground space-y-1">
                <li>• Revisões automáticas programadas</li>
                <li>• Adaptação ao seu ritmo de aprendizado</li>
                <li>• 3x mais eficiente que estudo tradicional</li>
              </ul>
            </div>
            
            <div className="bg-card-gradient p-8 rounded-xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300">
              <div className="text-primary text-4xl mb-4 animate-float">📊</div>
              <h3 className="text-xl font-bold text-foreground mb-3">Análise de Desempenho Avançada</h3>
              <p className="text-secondary-foreground mb-4">
                Relatórios detalhados que mostram exatamente onde você precisa focar para maximizar sua aprovação.
              </p>
              <ul className="text-sm text-secondary-foreground space-y-1">
                <li>• Identificação de pontos fracos</li>
                <li>• Métricas de progresso em tempo real</li>
                <li>• Recomendações personalizadas</li>
              </ul>
            </div>
            
            <div className="bg-card-gradient p-8 rounded-xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300">
              <div className="text-primary text-4xl mb-4 animate-pulse-slow">🎯</div>
              <h3 className="text-xl font-bold text-foreground mb-3">Ciclos de Estudo Estruturados</h3>
              <p className="text-secondary-foreground mb-4">
                Organize seus estudos em ciclos otimizados que se adaptam ao cronograma do seu concurso.
              </p>
              <ul className="text-sm text-secondary-foreground space-y-1">
                <li>• Planejamento automático de estudos</li>
                <li>• Foco em matérias de maior peso</li>
                <li>• Cronograma adaptativo</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Posicionamento Único */}
      <section className="py-20 bg-command-center relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-hexagon-pattern opacity-30"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/3 rounded-full blur-2xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-8">
              O QG da Aprovação: O Fim do Estudo <span className="text-primary">&ldquo;no escuro&rdquo;</span>.
            </h2>
            
            <p className="text-xl text-secondary-foreground mb-12 leading-relaxed">
              O QG da Aprovação transforma seu edital em um <strong className="text-primary">mapa estratégico</strong>. 
              Nós dizemos <strong className="text-primary">O QUE</strong> estudar, <strong className="text-primary">QUANDO</strong> estudar e, 
              o mais importante, <strong className="text-primary">QUANDO REVISAR</strong>. 
              Saia do caos e entre no modo de execução estratégica.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="bg-card-gradient p-6 rounded-xl border-2 border-primary shadow-card hover:shadow-card-hover transition-all duration-300">
                <div className="text-primary text-4xl mb-4">🗺️</div>
                <h3 className="text-lg font-bold text-foreground mb-2">Mapa Estratégico</h3>
                <p className="text-secondary-foreground text-sm">
                  Transformamos seu edital em um roteiro claro e executável
                </p>
              </div>
              
              <div className="bg-card-gradient p-6 rounded-xl border-2 border-primary shadow-card hover:shadow-card-hover transition-all duration-300">
                <div className="text-primary text-4xl mb-4">⏰</div>
                <h3 className="text-lg font-bold text-foreground mb-2">Timing Perfeito</h3>
                <p className="text-secondary-foreground text-sm">
                  Sabemos exatamente quando revisar para máxima retenção
                </p>
              </div>
              
              <div className="bg-card-gradient p-6 rounded-xl border-2 border-primary shadow-card hover:shadow-card-hover transition-all duration-300">
                <div className="text-primary text-4xl mb-4">🎯</div>
                <h3 className="text-lg font-bold text-foreground mb-2">Execução Estratégica</h3>
                <p className="text-secondary-foreground text-sm">
                  Fim do improviso, início da estratégia científica
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Diferenciação */}
      <section className="py-20 bg-primary-gradient text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-geometric-elements"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl animate-float" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute top-1/3 right-1/3 w-56 h-56 bg-white/3 rounded-full blur-xl animate-pulse-slow"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">
              Por que <span className="text-yellow-300">NÃO</span> temos questões ou videoaulas?
            </h2>
            
            <div className="glass-effect p-8 rounded-xl mb-12">
              <p className="text-xl leading-relaxed mb-6">
                Plataformas &ldquo;faz-tudo&rdquo; te <strong className="text-yellow-300">distraem</strong>. 
                Elas querem que você fique preso no ecossistema delas. 
                O QG da Aprovação <strong className="text-yellow-300">respeita</strong> seu investimento: 
                use o cursinho ou PDF que você <strong className="text-yellow-300">JÁ TEM</strong>.
              </p>
              
              <p className="text-xl leading-relaxed">
                Nossa missão não é te dar mais conteúdo, é garantir que você 
                <strong className="text-yellow-300"> VENÇA</strong> o conteúdo.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div className="glass-effect p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 text-yellow-300">❌ Outras Plataformas</h3>
                <ul className="space-y-2 text-lg">
                  <li>• Te prendem no ecossistema delas</li>
                  <li>• Mais conteúdo = mais confusão</li>
                  <li>• Foco na quantidade, não na qualidade</li>
                  <li>• Você já tem material, mas não sabe usar</li>
                </ul>
              </div>
              
              <div className="glass-effect p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 text-yellow-300">✅ QG da Aprovação</h3>
                <ul className="space-y-2 text-lg">
                  <li>• Usa o material que você JÁ tem</li>
                  <li>• Foco na estratégia, não no conteúdo</li>
                  <li>• Método científico de revisão</li>
                  <li>• Transforma seu estudo em resultados</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA de Transformação */}
      <section className="py-20 bg-primary-gradient text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-wave-pattern"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-white/3 rounded-full blur-2xl animate-pulse-slow"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl font-bold mb-6">
            Chega de <span className="text-yellow-300">improvisar</span>.
          </h2>
          <h3 className="text-3xl font-bold mb-8">
            É hora de ter uma <span className="text-yellow-300">estratégia</span>.
          </h3>
          
          <p className="text-xl mb-12 max-w-3xl mx-auto leading-relaxed">
            Junte-se ao QG da Aprovação e transforme seu estudo em uma 
            <strong className="text-yellow-300"> máquina de resultados</strong>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold shadow-hero hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              🚀 Começar Agora - Grátis
            </Button>
            <Button variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold glass-effect">
              📞 Falar com Especialista
            </Button>
          </div>
          
          <p className="text-sm mt-6 opacity-90">
            ⚡ Ativação imediata • 🔒 Dados 100% seguros • 📱 Acesso em qualquer dispositivo
          </p>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-20 bg-qg-military relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-hexagon-pattern opacity-20"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/3 rounded-full blur-2xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              O que nossos <span className="text-primary">aprovados</span> dizem
            </h2>
            <p className="text-xl text-secondary-foreground max-w-2xl mx-auto">
              Histórias reais de quem transformou seu estudo com o QG da Aprovação
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Depoimento 1 */}
            <div className="bg-card-gradient p-8 rounded-xl border border-primary/20 shadow-card hover:shadow-card-hover transition-all duration-300 group">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-primary-gradient rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  MS
                </div>
                <div className="ml-4">
                  <div className="font-bold text-foreground text-lg">Maria Silva</div>
                  <div className="text-sm text-primary font-medium">Aprovada - PM/SP</div>
                  <div className="text-xs text-secondary-foreground">1º lugar geral</div>
                </div>
              </div>
              <div className="relative">
                <div className="text-4xl text-primary/20 absolute -top-2 -left-2">&ldquo;</div>
                <p className="text-secondary-foreground italic text-lg leading-relaxed relative z-10">
                  O QG da Aprovação foi fundamental para minha aprovação. O sistema de repetição espaçada me ajudou a reter 90% mais conteúdo que os métodos tradicionais.
                </p>
                <div className="text-4xl text-primary/20 absolute -bottom-2 -right-2">&rdquo;</div>
              </div>
              <div className="flex items-center justify-between mt-6">
                <div className="flex text-primary text-xl">★★★★★</div>
                <div className="text-xs text-secondary-foreground">Há 2 meses</div>
              </div>
            </div>
            
            {/* Depoimento 2 */}
            <div className="bg-card-gradient p-8 rounded-xl border border-primary/20 shadow-card hover:shadow-card-hover transition-all duration-300 group">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-primary-gradient rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  JS
                </div>
                <div className="ml-4">
                  <div className="font-bold text-foreground text-lg">João Santos</div>
                  <div className="text-sm text-primary font-medium">Aprovado - PRF</div>
                  <div className="text-xs text-secondary-foreground">1º lugar geral</div>
                </div>
              </div>
              <div className="relative">
                <div className="text-4xl text-primary/20 absolute -top-2 -left-2">&ldquo;</div>
                <p className="text-secondary-foreground italic text-lg leading-relaxed relative z-10">
                  A análise de desempenho me mostrou exatamente onde focar. Economizei 3 meses de estudo e passei em 1º lugar!
                </p>
                <div className="text-4xl text-primary/20 absolute -bottom-2 -right-2">&rdquo;</div>
              </div>
              <div className="flex items-center justify-between mt-6">
                <div className="flex text-primary text-xl">★★★★★</div>
                <div className="text-xs text-secondary-foreground">Há 1 mês</div>
              </div>
            </div>
            
            {/* Depoimento 3 */}
            <div className="bg-card-gradient p-8 rounded-xl border border-primary/20 shadow-card hover:shadow-card-hover transition-all duration-300 group md:col-span-2 lg:col-span-1">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-primary-gradient rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  AC
                </div>
                <div className="ml-4">
                  <div className="font-bold text-foreground text-lg">Ana Costa</div>
                  <div className="text-sm text-primary font-medium">Aprovada - PC/DF</div>
                  <div className="text-xs text-secondary-foreground">2º lugar geral</div>
                </div>
              </div>
              <div className="relative">
                <div className="text-4xl text-primary/20 absolute -top-2 -left-2">&ldquo;</div>
                <p className="text-secondary-foreground italic text-lg leading-relaxed relative z-10">
                  Finalmente um sistema que entende como funciona a memória humana. Meu rendimento aumentou 400% em 2 meses.
                </p>
                <div className="text-4xl text-primary/20 absolute -bottom-2 -right-2">&rdquo;</div>
              </div>
              <div className="flex items-center justify-between mt-6">
                <div className="flex text-primary text-xl">★★★★★</div>
                <div className="text-xs text-secondary-foreground">Há 3 semanas</div>
              </div>
            </div>
          </div>
          
          {/* Estatísticas de Depoimentos */}
          <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-card-gradient p-6 rounded-xl border border-primary/20">
              <div className="text-3xl font-bold text-primary mb-2">4.9★</div>
              <div className="text-secondary-foreground">Avaliação Média</div>
            </div>
            <div className="bg-card-gradient p-6 rounded-xl border border-primary/20">
              <div className="text-3xl font-bold text-primary mb-2">2.847</div>
              <div className="text-secondary-foreground">Aprovados</div>
            </div>
            <div className="bg-card-gradient p-6 rounded-xl border border-primary/20">
              <div className="text-3xl font-bold text-primary mb-2">94%</div>
              <div className="text-secondary-foreground">Taxa de Aprovação</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Pronto para ser o próximo <span className="text-yellow-300">aprovado</span>?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Junte-se a mais de 2.847 aprovados que transformaram seus estudos com o QG da Aprovação.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
              🚀 Começar Agora - Grátis
            </Button>
            <Button variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold">
              📞 Falar com Especialista
            </Button>
          </div>
          <p className="text-sm mt-4 opacity-90">
            ⚡ Ativação imediata • 🔒 Dados 100% seguros • 📱 Acesso em qualquer dispositivo
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">QG</span>
                </div>
                <span className="text-xl font-bold">QG da Aprovação</span>
              </div>
              <p className="text-secondary-400 text-sm">
                O sistema mais avançado para aprovação em concursos policiais.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Produto</h4>
              <ul className="space-y-2 text-sm text-secondary-400">
                <li><a href="#" className="hover:text-white transition-colors">Recursos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Preços</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Demonstração</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <ul className="space-y-2 text-sm text-secondary-400">
                <li><a href="#" className="hover:text-white transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-secondary-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-secondary-700 mt-8 pt-8 text-center text-sm text-secondary-400">
            <p>&copy; 2024 QG da Aprovação. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}