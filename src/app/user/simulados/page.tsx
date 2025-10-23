'use client';

import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';

export default function SimuladosPage() {
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState('desempenho');

  const disciplines = [
    'Direito Administrativo',
    'Direito Constitucional',
    'Direito Penal',
    'Direito Processual Penal',
    'Direitos Humanos',
    'Ética',
    'Física',
    'Geopolítica',
    'Informática',
    'Legislação de Trânsito',
    'Legislação Especial',
    'Língua Estrangeira',
    'Língua Portuguesa'
  ];

  const renderModal = () => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header do Modal */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Novo Simulado</h2>
          <button 
            onClick={() => setShowModal(false)}
            className="text-teal-500 hover:text-teal-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Conteúdo do Modal */}
        <div className="p-6 overflow-y-auto max-h-[70vh]">
          {/* Informações Gerais */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">DATA</label>
              <input 
                type="date" 
                defaultValue="2025-10-01"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">NOME</label>
              <input 
                type="text" 
                placeholder="Nome do Simulado"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ESTILO DE PROVA</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500">
                <option>Múltipla Escolha</option>
                <option>Discursiva</option>
                <option>Mista</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">BANCA</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">TEMPO GASTO</label>
              <input 
                type="time" 
                defaultValue="00:00:00"
                step="1"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
          </div>

          {/* Tabela de Disciplinas */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Disciplinas</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-gray-700 font-medium">Disciplina</th>
                    <th className="text-center py-3 px-4 text-gray-700 font-medium">Peso</th>
                    <th className="text-center py-3 px-4 text-gray-700 font-medium">
                      <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </th>
                    <th className="text-center py-3 px-4 text-gray-700 font-medium">
                      <svg className="w-5 h-5 mx-auto text-green-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                      </svg>
                    </th>
                    <th className="text-center py-3 px-4 text-gray-700 font-medium">
                      <svg className="w-5 h-5 mx-auto text-red-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 18L18 6M6 6l12 12"/>
                      </svg>
                    </th>
                    <th className="text-center py-3 px-4 text-gray-700 font-medium">
                      <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </th>
                    <th className="text-center py-3 px-4 text-gray-700 font-medium">%</th>
                    <th className="text-center py-3 px-4 text-gray-700 font-medium">
                      <svg className="w-5 h-5 mx-auto text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {disciplines.map((discipline, index) => (
                    <tr key={discipline} className="border-b border-gray-100">
                      <td className="py-3 px-4 text-gray-900 font-medium">{discipline}</td>
                      <td className="text-center py-3 px-4">
                        <input 
                          type="number" 
                          defaultValue="1" 
                          min="1" 
                          max="10"
                          className="w-12 text-center border border-gray-300 rounded px-2 py-1"
                        />
                      </td>
                      <td className="text-center py-3 px-4 text-gray-600">0</td>
                      <td className="text-center py-3 px-4 text-gray-600">0</td>
                      <td className="text-center py-3 px-4 text-gray-600">0</td>
                      <td className="text-center py-3 px-4 text-gray-600">0</td>
                      <td className="text-center py-3 px-4 text-gray-600">0</td>
                      <td className="text-center py-3 px-4">
                        <button className="text-red-500 hover:text-red-700 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                  {/* Linha de Resultado */}
                  <tr className="border-t-2 border-gray-300 bg-gray-50">
                    <td className="py-3 px-4 font-bold text-gray-900">RESULTADO</td>
                    <td className="text-center py-3 px-4 text-gray-600">-</td>
                    <td className="text-center py-3 px-4 text-gray-600">0</td>
                    <td className="text-center py-3 px-4 text-gray-600">0</td>
                    <td className="text-center py-3 px-4 text-gray-600">0</td>
                    <td className="text-center py-3 px-4 text-gray-600">0</td>
                    <td className="text-center py-3 px-4 text-gray-600">0</td>
                    <td className="text-center py-3 px-4">-</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Comentários */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">COMENTÁRIOS</label>
            <textarea 
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="Adicione comentários sobre o simulado..."
            ></textarea>
          </div>
        </div>

        {/* Footer do Modal */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200">
          <Button 
            variant="outline" 
            onClick={() => setShowModal(false)}
            className="border-teal-500 text-teal-500 hover:bg-teal-50"
          >
            Cancelar
          </Button>
          <Button 
            onClick={() => setShowModal(false)}
            className="bg-teal-500 hover:bg-teal-600 text-white"
          >
            Salvar
          </Button>
        </div>
      </div>
    </div>
  );


  return (
    <Layout 
      title="Simulados" 
      subtitle="Gerencie seus simulados e acompanhe seu desempenho"
      actions={
        <>
          <Button 
            onClick={() => setShowModal(true)}
            className="bg-green-500 hover:bg-green-600 text-white"
          >
            Novo Simulado
          </Button>
          <Button variant="outline" className="border-teal-500 text-teal-400 hover:bg-teal-500/10">
            <span className="mr-2">🐅</span>
            Plano PRF
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </Button>
        </>
      }
    >
      {/* Cards de Métricas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Coluna Esquerda */}
        <div className="space-y-6">
          {/* Simulados Realizados */}
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-4">SIMULADOS REALIZADOS</h3>
            <div className="text-right">
              <p className="text-4xl font-bold text-white">0</p>
            </div>
          </div>

          {/* Último Simulado */}
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-4">ÚLTIMO SIMULADO</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-green-400 text-sm">0 acertos</span>
                <span className="text-blue-400 text-sm">0 brancos</span>
                <span className="text-red-400 text-sm">0 erros</span>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-white">0%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Coluna Direita */}
        <div>
          {/* Seu Desempenho */}
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">SEU DESEMPENHO</h3>
              <div className="flex space-x-1">
                <button 
                  onClick={() => setActiveTab('desempenho')}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    activeTab === 'desempenho' 
                      ? 'bg-teal-500 text-white' 
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  DESEMPENHO
                </button>
                <button 
                  onClick={() => setActiveTab('pontuacao')}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    activeTab === 'pontuacao' 
                      ? 'bg-teal-500 text-white' 
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  PONTUAÇÃO
                </button>
              </div>
            </div>
            
            <div className="h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <p className="text-slate-400">Gráfico será implementado</p>
                <p className="text-slate-500 text-sm">Integração com biblioteca de gráficos</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Estado Vazio */}
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-12 border border-slate-700/50 shadow-xl">
        <div className="flex flex-col lg:flex-row items-center justify-center space-y-8 lg:space-y-0 lg:space-x-12">
          {/* Ilustração */}
          <div className="relative">
            {/* Clipboard 1 */}
            <div className="w-20 h-24 bg-slate-600 rounded-lg flex items-center justify-center shadow-lg">
              <div className="w-16 h-20 bg-white rounded border-2 border-slate-300 flex flex-col items-center justify-center">
                <div className="w-12 h-12 bg-slate-200 rounded mb-2"></div>
                <div className="space-y-1">
                  <div className="w-8 h-0.5 bg-slate-300"></div>
                  <div className="w-6 h-0.5 bg-slate-300"></div>
                  <div className="w-7 h-0.5 bg-slate-300"></div>
                </div>
              </div>
            </div>
            
            {/* Clipboard 2 */}
            <div className="absolute -top-2 -right-2 w-20 h-24 bg-teal-500 rounded-lg flex items-center justify-center shadow-lg">
              <div className="w-16 h-20 bg-white rounded border-2 border-teal-300 flex flex-col items-center justify-center">
                <div className="w-12 h-12 bg-teal-100 rounded mb-2"></div>
                <div className="space-y-1">
                  <div className="w-8 h-0.5 bg-teal-300"></div>
                  <div className="w-6 h-0.5 bg-teal-300"></div>
                  <div className="w-7 h-0.5 bg-teal-300"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Texto e Call-to-Action */}
          <div className="text-center lg:text-left">
            <h3 className="text-2xl font-bold text-white mb-4">
              Você ainda não registrou nenhum simulado
            </h3>
            <p className="text-lg text-slate-300 mb-6">
              Vamos registrar?
            </p>
            <Button 
              onClick={() => setShowModal(true)}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 text-lg"
            >
              Novo Simulado
            </Button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && renderModal()}
    </Layout>
  );
}
