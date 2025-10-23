export function PainSection() {
  return (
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
              className="inline-flex items-center justify-center h-11 px-8 py-4 bg-white text-primary hover:bg-gray-100 text-lg font-semibold rounded-md"
            >
              Descobrir a Solução
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
