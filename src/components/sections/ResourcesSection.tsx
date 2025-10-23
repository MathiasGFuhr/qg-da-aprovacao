export function ResourcesSection() {
  return (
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
            <h3 className="text-xl font-bold text-gray-900 mb-3">Análise de Desempenho por Tópico</h3>
            <p className="text-gray-600 mb-4">
              Identifique exatamente onde focar seus esforços com relatórios detalhados de performance por matéria.
            </p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Métricas precisas de aproveitamento</li>
              <li>• Identificação de pontos fracos</li>
              <li>• Estratégias personalizadas de estudo</li>
            </ul>
          </div>
          
          <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Gestão Inteligente de Ciclos</h3>
            <p className="text-gray-600 mb-4">
              Organize seu edital em ciclos estratégicos com cronograma automático e acompanhamento de progresso.
            </p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Cronograma automático</li>
              <li>• Acompanhamento de progresso</li>
              <li>• Alertas inteligentes</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
