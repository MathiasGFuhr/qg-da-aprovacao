/**
 * Landing Page - Página de Propaganda
 * Adere ao Contrato 1.2 (Server Components) e 2.1 (SoC)
 */

import { Button } from '@/components/ui/Button';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="bg-linear-to-r from-black/95 via-gray-900/95 to-black/95 backdrop-blur-xl shadow-2xl border-b border-primary/30 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            {/* Logo Section */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                {/* Caveira Militar Limpa */}
                <div className="w-16 h-16 bg-linear-to-br from-gray-800 to-black rounded-lg flex items-center justify-center shadow-lg border border-primary/30">
                  <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C13.1 2 14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C15.1 7 16 7.9 16 9V10H18C19.1 10 20 10.9 20 12V13H21C21.6 13 22 13.4 22 14V16C22 16.6 21.6 17 21 17H20V18C20 19.1 19.1 20 18 20H6C4.9 20 4 19.1 4 18V17H3C2.4 17 2 16.6 2 16V14C2 13.4 2.4 13 3 13H4V12C4 10.9 4.9 10 6 10H8V9C8 7.9 8.9 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2M12 4C11.4 4 11 4.4 11 5S11.4 6 12 6 13 5.6 13 5 12.6 4 12 4M9 8V10H7V8H9M17 8V10H15V8H17M8 12V14H6V12H8M18 12V14H16V12H18M7 15V17H5V15H7M19 15V17H17V15H19M9 18V20H7V18H9M17 18V20H15V18H17Z"/>
                  </svg>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white tracking-tight">
                  QG da Aprovação
                </span>
                <span className="text-sm text-gray-400 font-medium tracking-wide">
                  Sistema de Gestão de Estudos
                </span>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="hidden lg:flex items-center space-x-10">
              <a href="#recursos" className="text-gray-300 hover:text-white transition-all duration-300 font-medium relative group text-lg">
                Recursos
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-linear-to-r from-primary to-red-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#depoimentos" className="text-gray-300 hover:text-white transition-all duration-300 font-medium relative group text-lg">
                Depoimentos
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-linear-to-r from-primary to-red-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#precos" className="text-gray-300 hover:text-white transition-all duration-300 font-medium relative group text-lg">
                Preços
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-linear-to-r from-primary to-red-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#contato" className="text-gray-300 hover:text-white transition-all duration-300 font-medium relative group text-lg">
                Contato
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-linear-to-r from-primary to-red-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              <a 
                href="/login"
                className="inline-flex items-center justify-center rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-300 font-medium px-6 py-3"
              >
                Entrar
              </a>
              <a 
                href="/cadastro"
                className="inline-flex items-center justify-center rounded-lg bg-primary hover:bg-red-600 text-white font-semibold px-8 py-3 transition-all duration-300"
              >
                Começar Grátis
              </a>
              <a 
                href="/admin"
                className="inline-flex items-center justify-center rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300 font-medium px-4 py-3 text-sm"
                title="Acesso Administrativo"
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Admin
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button className="lg:hidden text-gray-300 hover:text-white transition-colors duration-300">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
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
                className="inline-flex items-center justify-center rounded-lg bg-primary hover:bg-red-600 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 shadow-xl"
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

      {/* Seção de Identificação da Dor */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Você estuda, estuda... e sente que <span className="text-primary">não sai do lugar</span>?
            </h2>
            
            <p className="text-xl text-gray-600 mb-12">
              A falta de um método claro é o maior inimigo do concurseiro. <strong className="text-primary">Identifique-se:</strong>
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Sente-se perdido no meio de tantos PDFs e videoaulas?
                </h3>
                <p className="text-gray-600">
                  Milhares de materiais espalhados, sem organização, sem direção clara.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Não sabe o que revisar e acaba esquecendo o que estudou há 3 semanas?
                </h3>
                <p className="text-gray-600">
                  A curva do esquecimento está trabalhando contra você, não a favor.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Termina o dia sem saber se o seu estudo foi realmente produtivo?
                </h3>
                <p className="text-gray-600">
                  Horas estudadas não significam horas bem aproveitadas.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Tenta usar planilhas complexas que mais atrapalham do que ajudam?
                </h3>
                <p className="text-gray-600">
                  Ferramentas que deveriam facilitar, mas só complicam sua vida.
                </p>
              </div>
            </div>
            
            <div className="mt-12 p-8 bg-primary text-white rounded-lg">
              <h3 className="text-2xl font-bold mb-4">
                Se você se identificou com <span className="text-yellow-300">pelo menos uma</span> dessas situações...
              </h3>
              <p className="text-lg mb-6">
                Você está perdendo tempo, dinheiro e oportunidades. Mas isso <strong>pode mudar hoje</strong>.
              </p>
              <a 
                href="/cadastro"
                className="inline-flex items-center justify-center rounded-lg bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
              >
                Descobrir a Solução
              </a>
            </div>
          </div>
        </div>
      </section>


      {/* Recursos */}
      <section id="recursos" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Por que escolher o <span className="text-primary">QG da Aprovação</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tecnologia de ponta baseada em pesquisas científicas sobre aprendizagem e memória
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Repetição Espaçada Inteligente</h3>
              <p className="text-gray-600 mb-4">
                Algoritmo baseado na curva do esquecimento que programa suas revisões no momento ideal para máxima retenção.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Revisões automáticas programadas</li>
                <li>• Adaptação ao seu ritmo de aprendizado</li>
                <li>• 3x mais eficiente que estudo tradicional</li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Análise de Desempenho Avançada</h3>
              <p className="text-gray-600 mb-4">
                Relatórios detalhados que mostram exatamente onde você precisa focar para maximizar sua aprovação.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Identificação de pontos fracos</li>
                <li>• Métricas de progresso em tempo real</li>
                <li>• Recomendações personalizadas</li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Ciclos de Estudo Estruturados</h3>
              <p className="text-gray-600 mb-4">
                Organize seus estudos em ciclos otimizados que se adaptam ao cronograma do seu concurso.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Planejamento automático de estudos</li>
                <li>• Foco em matérias de maior peso</li>
                <li>• Cronograma adaptativo</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Posicionamento Único */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-8">
              O QG da Aprovação: O Fim do Estudo <span className="text-primary">&ldquo;no escuro&rdquo;</span>.
            </h2>
            
            <p className="text-xl text-gray-300 mb-12 leading-relaxed">
              O QG da Aprovação transforma seu edital em um <strong className="text-primary">mapa estratégico</strong>. 
              Nós dizemos <strong className="text-primary">O QUE</strong> estudar, <strong className="text-primary">QUANDO</strong> estudar e, 
              o mais importante, <strong className="text-primary">QUANDO REVISAR</strong>. 
              Saia do caos e entre no modo de execução estratégica.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Mapa Estratégico</h3>
                <p className="text-gray-600 text-sm">
                  Transformamos seu edital em um roteiro claro e executável
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Timing Perfeito</h3>
                <p className="text-gray-600 text-sm">
                  Sabemos exatamente quando revisar para máxima retenção
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Execução Estratégica</h3>
                <p className="text-gray-600 text-sm">
                  Fim do improviso, início da estratégia científica
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Diferenciação */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">
              Por que <span className="text-yellow-300">NÃO</span> temos questões ou videoaulas?
            </h2>
            
            <div className="bg-white/10 p-8 rounded-lg mb-12">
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
              <div className="bg-white/10 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4 text-yellow-300">❌ Outras Plataformas</h3>
                <ul className="space-y-2 text-lg">
                  <li>• Te prendem no ecossistema delas</li>
                  <li>• Mais conteúdo = mais confusão</li>
                  <li>• Foco na quantidade, não na qualidade</li>
                  <li>• Você já tem material, mas não sabe usar</li>
                </ul>
              </div>
              
              <div className="bg-white/10 p-6 rounded-lg">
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
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-6 text-center">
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
            <a 
              href="/cadastro"
              className="inline-flex items-center justify-center rounded-lg bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
            >
              Começar Agora - Grátis
            </a>
            <Button variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold">
              Falar com Especialista
            </Button>
          </div>
          
          <p className="text-sm mt-6 opacity-90">
            Ativação imediata • Dados 100% seguros • Acesso em qualquer dispositivo
          </p>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              O que nossos <span className="text-primary">aprovados</span> dizem
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Histórias reais de quem transformou seu estudo com o QG da Aprovação
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Depoimento 1 */}
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                  MS
                </div>
                <div className="ml-4">
                  <div className="font-bold text-gray-900 text-lg">Maria Silva</div>
                  <div className="text-sm text-primary font-medium">Aprovada - PM/SP</div>
                  <div className="text-xs text-gray-500">1º lugar geral</div>
                </div>
              </div>
              <p className="text-gray-600 italic text-lg leading-relaxed">
                O QG da Aprovação foi fundamental para minha aprovação. O sistema de repetição espaçada me ajudou a reter 90% mais conteúdo que os métodos tradicionais.
              </p>
              <div className="flex items-center justify-between mt-6">
                <div className="flex text-primary text-xl">★★★★★</div>
                <div className="text-xs text-gray-500">Há 2 meses</div>
              </div>
            </div>
            
            {/* Depoimento 2 */}
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                  JS
                </div>
                <div className="ml-4">
                  <div className="font-bold text-gray-900 text-lg">João Santos</div>
                  <div className="text-sm text-primary font-medium">Aprovado - PRF</div>
                  <div className="text-xs text-gray-500">1º lugar geral</div>
                </div>
              </div>
              <p className="text-gray-600 italic text-lg leading-relaxed">
                A análise de desempenho me mostrou exatamente onde focar. Economizei 3 meses de estudo e passei em 1º lugar!
              </p>
              <div className="flex items-center justify-between mt-6">
                <div className="flex text-primary text-xl">★★★★★</div>
                <div className="text-xs text-gray-500">Há 1 mês</div>
              </div>
            </div>
            
            {/* Depoimento 3 */}
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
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
            <a 
              href="/cadastro"
              className="inline-flex items-center justify-center rounded-lg bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
            >
              🚀 Começar Agora - Grátis
            </a>
            <Button variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold">
              📞 Falar com Especialista
            </Button>
          </div>
          <p className="text-sm mt-4 opacity-90">
            ⚡ Ativação imediata • 🔒 Dados 100% seguros • 📱 Acesso em qualquer dispositivo
          </p>
        </div>
      </section>

      {/* Seção de Preços */}
      <section id="precos" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Escolha seu <span className="text-primary">plano</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comece grátis e evolua conforme sua necessidade
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Plano Freemium */}
            <div className="bg-white p-8 rounded-lg border-2 border-gray-200 shadow-sm">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Freemium</h3>
                <div className="text-4xl font-bold text-gray-900 mb-2">Grátis</div>
                <p className="text-gray-600">Para começar sua jornada</p>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Até 3 ciclos de estudo</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Repetição espaçada básica</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Relatórios básicos</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Suporte por email</span>
                </li>
              </ul>
              
              <a 
                href="/cadastro"
                className="inline-flex items-center justify-center w-full rounded-lg border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 text-lg font-semibold"
              >
                Começar Grátis
              </a>
            </div>
            
            {/* Plano Premium */}
            <div className="bg-primary text-white p-8 rounded-lg shadow-xl relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                  MAIS POPULAR
                </span>
              </div>
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Premium</h3>
                <div className="text-4xl font-bold mb-2">R$ 11,99<span className="text-lg font-normal">/mês</span></div>
                <p className="text-white/80">1 mês grátis • Ou R$ 119,90/ano</p>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-yellow-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Ilimitados ciclos de estudo</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-yellow-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Repetição espaçada avançada</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-yellow-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Análise de desempenho completa</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-yellow-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Relatórios detalhados</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-yellow-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Suporte prioritário</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-yellow-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Integração com calendário</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-yellow-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Backup automático</span>
                </li>
              </ul>
              
              <a 
                href="/cadastro"
                className="inline-flex items-center justify-center w-full rounded-lg bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
              >
                Assinar Premium
              </a>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              <strong className="text-primary">1 mês grátis</strong> para testar todos os recursos
            </p>
            <div className="flex justify-center space-x-8 text-sm text-gray-500">
              <span>✓ Cancele quando quiser</span>
              <span>✓ Sem taxas ocultas</span>
              <span>✓ Suporte 24/7</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">QG</span>
                </div>
                <span className="text-xl font-bold">QG da Aprovação</span>
              </div>
              <p className="text-gray-400 text-sm">
                O sistema mais avançado para aprovação em concursos policiais.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Produto</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Recursos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Preços</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Demonstração</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 QG da Aprovação. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}