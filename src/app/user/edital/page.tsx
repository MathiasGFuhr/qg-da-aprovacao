'use client';

import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';

export default function EditalPage() {
  const [expandedDisciplina, setExpandedDisciplina] = useState<string | null>(null);

  const disciplinas = [
    {
      id: 'direito-administrativo',
      nome: 'Direito Administrativo',
      cor: 'bg-blue-500',
      progresso: 10,
      tópicos: [
        {
          id: 1,
          nome: 'NOÇÕES DE ORGANIZAÇÃO ADMINISTRATIVA. 1.1. CENTRALIZAÇÃO, DESCENTRALIZAÇÃO, CONCENTRAÇÃO E DESCONCENTRAÇÃO. 1.2. ADMINIST',
          concluido: true,
          acertos: 0,
          erros: 0,
          anotacoes: 0,
          percentual: 0,
          ultimoEstudo: '29/07/25'
        },
        {
          id: 2,
          nome: '1.3. AUTARQUIAS, FUNDAÇÕES, EMPRESAS PÚBLICAS E SOCIEDADES DE ECONOMIA MISTA.',
          concluido: false,
          acertos: 0,
          erros: 0,
          anotacoes: 0,
          percentual: 0,
          ultimoEstudo: '-'
        },
        {
          id: 3,
          nome: '2. ATO ADMINISTRATIVO. 2.1. CONCEITO, REQUISITOS, ATRIBUTOS, CLASSIFICAÇÃO E ESPÉCIES.',
          concluido: false,
          acertos: 0,
          erros: 0,
          anotacoes: 0,
          percentual: 0,
          ultimoEstudo: '-'
        }
      ]
    },
    {
      id: 'direito-constitucional',
      nome: 'Direito Constitucional',
      cor: 'bg-orange-500',
      progresso: 0,
      tópicos: []
    },
    {
      id: 'direito-penal',
      nome: 'Direito Penal',
      cor: 'bg-cyan-500',
      progresso: 0,
      tópicos: []
    },
    {
      id: 'direito-processual-penal',
      nome: 'Direito Processual Penal',
      cor: 'bg-green-500',
      progresso: 0,
      tópicos: []
    },
    {
      id: 'direitos-humanos',
      nome: 'Direitos Humanos',
      cor: 'bg-gray-500',
      progresso: 0,
      tópicos: []
    },
    {
      id: 'fisica',
      nome: 'Física',
      cor: 'bg-purple-500',
      progresso: 0,
      tópicos: []
    },
    {
      id: 'geopolitica',
      nome: 'Geopolítica',
      cor: 'bg-yellow-500',
      progresso: 0,
      tópicos: []
    }
  ];

  const toggleDisciplina = (disciplinaId: string) => {
    setExpandedDisciplina(expandedDisciplina === disciplinaId ? null : disciplinaId);
  };

  return (
    <Layout 
      title="Edital Verticalizado" 
      subtitle="Acompanhe seu progresso no edital"
      actions={
        <>
          <Button size="lg" className="px-6 bg-green-500 hover:bg-green-600 text-white">
            Adicionar Estudo
          </Button>
          <Button variant="outline" size="lg" className="px-6 border-teal-500 text-teal-400 hover:bg-teal-500/10">
            <span className="mr-2">🐅</span>
            Plano PRF
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </Button>
        </>
      }
    >
      {/* Progresso Geral do Edital */}
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white">PROGRESSO NO EDITAL</h3>
          <span className="text-3xl font-bold text-teal-400">1%</span>
        </div>
        <div className="mb-2">
          <p className="text-slate-300">2 de 155 tópicos concluídos</p>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-3">
          <div 
            className="bg-teal-500 h-3 rounded-full transition-all duration-300"
            style={{ width: '1%' }}
          ></div>
        </div>
      </div>

      {/* Lista de Disciplinas */}
      <div className="space-y-4">
        {disciplinas.map((disciplina) => (
          <div key={disciplina.id} className="bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden">
            {/* Header da Disciplina */}
            <div 
              className="p-6 cursor-pointer hover:bg-slate-700/30 transition-colors"
              onClick={() => toggleDisciplina(disciplina.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-1 h-12 ${disciplina.cor} rounded-full mr-4`}></div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{disciplina.nome}</h3>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex space-x-2">
                        <div className="w-8 h-6 bg-slate-600 rounded text-center text-xs flex items-center justify-center text-slate-300">0</div>
                        <div className="w-8 h-6 bg-slate-600 rounded text-center text-xs flex items-center justify-center text-slate-300">0</div>
                        <div className="w-8 h-6 bg-slate-600 rounded text-center text-xs flex items-center justify-center text-slate-300">0</div>
                        <div className="w-8 h-6 bg-slate-600 rounded text-center text-xs flex items-center justify-center text-slate-300">0</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-slate-700 rounded-full h-2">
                          <div 
                            className="bg-teal-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${disciplina.progresso}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-slate-300">{disciplina.progresso}%</span>
                      </div>
                    </div>
                  </div>
                </div>
                <svg 
                  className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                    expandedDisciplina === disciplina.id ? 'rotate-180' : ''
                  }`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </div>
            </div>

            {/* Conteúdo Expandido */}
            {expandedDisciplina === disciplina.id && disciplina.tópicos.length > 0 && (
              <div className="border-t border-slate-700/50">
                <div className="p-6">
                  <h4 className="text-lg font-bold text-white mb-4 flex items-center">
                    <div className={`w-1 h-6 ${disciplina.cor} rounded-full mr-3`}></div>
                    {disciplina.nome}
                  </h4>
                  
                  {/* Tabela de Tópicos */}
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-700">
                          <th className="text-left py-3 px-4 text-slate-400 font-medium">Tópicos</th>
                          <th className="text-center py-3 px-4 text-slate-400 font-medium">✓</th>
                          <th className="text-center py-3 px-4 text-slate-400 font-medium">✗</th>
                          <th className="text-center py-3 px-4 text-slate-400 font-medium">✏️</th>
                          <th className="text-center py-3 px-4 text-slate-400 font-medium">%</th>
                          <th className="text-center py-3 px-4 text-slate-400 font-medium">Último Estudo</th>
                          <th className="text-center py-3 px-4 text-slate-400 font-medium">Link</th>
                        </tr>
                      </thead>
                      <tbody>
                        {disciplina.tópicos.map((tópico) => (
                          <tr key={tópico.id} className="border-b border-slate-700/30">
                            <td className="py-3 px-4">
                              <div className="flex items-center">
                                <input
                                  type="checkbox"
                                  checked={tópico.concluido}
                                  className="w-4 h-4 text-teal-500 bg-slate-700 border-slate-600 rounded focus:ring-teal-500"
                                  readOnly
                                />
                                <span className="ml-3 text-slate-300 text-sm">{tópico.nome}</span>
                              </div>
                            </td>
                            <td className="text-center py-3 px-4 text-slate-300">{tópico.acertos}</td>
                            <td className="text-center py-3 px-4 text-slate-300">{tópico.erros}</td>
                            <td className="text-center py-3 px-4 text-slate-300">{tópico.anotacoes}</td>
                            <td className="text-center py-3 px-4 text-slate-300">{tópico.percentual}</td>
                            <td className="text-center py-3 px-4 text-slate-300">{tópico.ultimoEstudo}</td>
                            <td className="text-center py-3 px-4">
                              <button className="text-teal-400 hover:text-teal-300 text-sm">
                                Adicionar
                              </button>
                            </td>
                          </tr>
                        ))}
                        {/* Total */}
                        <tr className="border-t border-slate-700 bg-slate-700/30">
                          <td className="py-3 px-4 font-bold text-white">TOTAL</td>
                          <td className="text-center py-3 px-4 text-slate-300">0</td>
                          <td className="text-center py-3 px-4 text-slate-300">0</td>
                          <td className="text-center py-3 px-4 text-slate-300">0</td>
                          <td className="text-center py-3 px-4 text-slate-300">0</td>
                          <td className="text-center py-3 px-4 text-slate-300">-</td>
                          <td className="text-center py-3 px-4 text-slate-300">-</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Progresso da Disciplina */}
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-slate-300">PROGRESSO {disciplina.progresso}%</span>
                    <div className="w-32 bg-slate-700 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${disciplina.progresso}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </Layout>
  );
}
