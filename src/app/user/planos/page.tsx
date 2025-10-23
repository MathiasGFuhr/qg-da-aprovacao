'use client';

import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function PlanosPage() {
  return (
    <Layout 
      title="Plano de Estudos" 
      subtitle="Selecione seu plano de estudos"
      actions={null}
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filtros - Lado Esquerdo */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl sticky top-6">
            <h3 className="text-xl font-bold text-white mb-6">Filtros</h3>
            
            {/* Filtros Regionais */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wide">Regional</h4>
              <div className="flex flex-wrap gap-2">
                {['Norte', 'Nordeste', 'Centro-Oeste', 'Sul', 'Sudeste', 'Federal'].map((regiao) => (
                  <button
                    key={regiao}
                    className="px-3 py-1 bg-slate-700/50 hover:bg-teal-500 text-slate-300 hover:text-white rounded-lg text-sm transition-colors"
                  >
                    {regiao}
                  </button>
                ))}
              </div>
            </div>

            {/* Estados */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wide">Estados</h4>
              <div className="flex flex-wrap gap-2">
                {['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'].map((estado) => (
                  <button
                    key={estado}
                    className="px-2 py-1 bg-slate-700/50 hover:bg-teal-500 text-slate-300 hover:text-white rounded text-xs transition-colors"
                  >
                    {estado}
                  </button>
                ))}
              </div>
            </div>

            {/* Tipo de Concurso */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wide">Tipo de Concurso</h4>
              <div className="space-y-2">
                {['Concurso Público', 'Enem', 'Vestibular', 'Residência Médica', 'OAB', 'Concurso Militar', 'Outros'].map((tipo) => (
                  <button
                    key={tipo}
                    className="w-full text-left px-3 py-2 bg-slate-700/50 hover:bg-teal-500 text-slate-300 hover:text-white rounded-lg text-sm transition-colors"
                  >
                    {tipo}
                  </button>
                ))}
              </div>
            </div>

            {/* Dropdowns */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Instituições</label>
                <select className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-slate-300 focus:border-teal-500 focus:outline-none">
                  <option>Todas as instituições</option>
                  <option>Polícia Federal</option>
                  <option>Polícia Rodoviária Federal</option>
                  <option>Polícia Civil</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Categorias</label>
                <select className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-slate-300 focus:border-teal-500 focus:outline-none">
                  <option>Todas as categorias</option>
                  <option>Segurança Pública</option>
                  <option>Administração</option>
                  <option>Justiça</option>
                </select>
              </div>

              <div>
                <Input
                  placeholder="Pesquisar..."
                  className="bg-slate-700/50 border-slate-600 text-slate-300"
                />
              </div>

              <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white">
                ▼ Filtrar
              </Button>
            </div>
          </div>
        </div>

        {/* Conteúdo Principal - Centro */}
        <div className="lg:col-span-2">
          {/* Cards de Planos Personalizados */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Plano Personalizado */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Plano Personalizado</h3>
              </div>
              <p className="text-slate-300 mb-4">
                Crie um plano personalizado e adicione as disciplinas e tópicos que desejar.
              </p>
              <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white">
                Criar Plano
              </Button>
            </div>

            {/* Importar Planilha */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Importar Planilha</h3>
              </div>
              <p className="text-slate-300 mb-4">
                Se você era usuário da Planilha do Aprovado, você pode importar seus estudos já realizados.
              </p>
              <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white">
                Importar
              </Button>
            </div>
          </div>

          {/* Lista de Planos */}
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl">
            {/* Header da Lista */}
            <div className="p-6 border-b border-slate-700/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white">Câmara dos Deputados</h3>
                </div>
                <span className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full">EM ALTA</span>
              </div>
            </div>

            {/* Lista de Cargos */}
            <div className="max-h-96 overflow-y-auto">
              {[
                'ANALISTA LEGISLATIVO - MÉDICO - MEDICINA DE EMERGÊNCIA',
                'ANALISTA LEGISLATIVO - MÉDICO - RADIOIMAGEM',
                'ANALISTA LEGISLATIVO - TAQUÍGRAFO LEGISLATIVO',
                'ANALISTA LEGISLATIVO - TÉCNICA LEGISLATIVA',
                'ANALISTA LEGISLATIVO - TÉCNICO EM COMUNICAÇÃO SOCIAL - IMPRENSA ESCRITA',
                'CONSULTOR LEGISLATIVO - EDUCAÇÃO, CULTURA E DESPORTO',
                'CONTADOR',
                'TÉCNICO LEGISLATIVO - ASSISTENTE ADMINISTRATIVO',
                'TÉCNICO LEGISLATIVO - TÉCNICO EM COMUNICAÇÃO SOCIAL',
                'TÉCNICO LEGISLATIVO - TÉCNICO EM INFORMÁTICA'
              ].map((cargo, index) => (
                <div
                  key={index}
                  className="p-4 border-b border-slate-700/30 hover:bg-slate-700/30 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">{cargo}</span>
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar - Lado Direito */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl sticky top-6">
            {/* Ilustração */}
            <div className="text-center mb-6">
              <div className="w-32 h-32 mx-auto mb-4 relative">
                <div className="w-full h-full bg-teal-500/20 rounded-full flex items-center justify-center">
                  <svg className="w-16 h-16 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                {/* Documentos flutuantes */}
                <div className="absolute top-2 right-2 w-6 h-6 bg-white rounded shadow-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
                <div className="absolute bottom-2 left-2 w-6 h-6 bg-white rounded shadow-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Instruções */}
            <div className="text-center space-y-4">
              <h3 className="text-lg font-bold text-white">
                Selecione o edital desejado para adicionar ao seu plano de estudos.
              </h3>
              <p className="text-slate-300 text-sm">
                Você também pode criar um plano personalizado cadastrando suas próprias disciplinas.
              </p>
              <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white">
                Avançar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
