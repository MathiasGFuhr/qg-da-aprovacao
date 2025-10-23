'use client';

import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';

export default function DashboardPage() {
  const [showConstanciaModal, setShowConstanciaModal] = useState(false);
  const [currentYear, setCurrentYear] = useState(2025);
  const [viewMode, setViewMode] = useState('ano'); // 'mes' ou 'ano'
  return (
    <Layout 
      title="Home" 
      subtitle="Dashboard de Estudos"
      actions={
        <>
          <Button size="lg" className="px-6 bg-primary hover:bg-red-600 text-white">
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
      {/* Cards de Estatísticas Principais */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {/* Tempo de Estudo */}
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-teal-500/20 rounded-lg sm:rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h3 className="text-xs sm:text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">TEMPO DE ESTUDO</h3>
          <p className="text-2xl sm:text-3xl font-bold text-white mb-1">2h45min</p>
        </div>

        {/* Desempenho */}
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-green-500/20 rounded-xl flex items-center justify-center">
              <svg className="w-7 h-7 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
          <h3 className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">DESEMPENHO</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-green-400 text-sm">0 Acertos</span>
              <span className="text-red-400 text-sm">0 Erros</span>
            </div>
            <p className="text-3xl font-bold text-white">0%</p>
          </div>
        </div>

        {/* Progresso no Edital */}
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h3 className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">PROGRESSO NO EDITAL</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-green-400 text-sm">2 Tópicos Concluídos</span>
              <span className="text-red-400 text-sm">153 Tópicos Pendentes</span>
            </div>
            <p className="text-3xl font-bold text-white">1%</p>
          </div>
        </div>

        {/* Frase Motivacional */}
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <svg className="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
          </div>
          <h3 className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">MOTIVAÇÃO</h3>
          <p className="text-lg font-bold text-white">&ldquo;Lutar sempre; vencer às vezes; desistir jamais!&rdquo;</p>
        </div>
      </div>

      {/* Constância nos Estudos */}
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white flex items-center">
            <span className="mr-3">📅</span>
            CONSTÂNCIA NOS ESTUDOS
            <button 
              onClick={() => setShowConstanciaModal(true)}
              className="ml-2 p-1 rounded-full hover:bg-slate-700/50 transition-colors"
            >
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </h3>
        </div>
        
        <div className="mb-6">
          <p className="text-white text-lg">
            Você está há <span className="text-green-400 font-bold">0 dias</span> sem falhar! 
            Seu recorde é de <span className="text-green-400 font-bold">6 dias</span>
            <span className="ml-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">Novo</span>
          </p>
        </div>

        {/* Navegação do Calendário */}
        <div className="flex items-center justify-between mb-6">
          <button className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span className="text-white font-medium text-lg">02/09 ~ 01/10</span>
          <button className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Calendário Visual - Duas Linhas */}
        <div className="space-y-2">
          {/* Primeira Linha */}
          <div className="grid grid-cols-11 gap-2">
            {Array.from({ length: 11 }, (_, i) => (
              <div
                key={`row1-${i}`}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                  i < 9 
                    ? 'bg-teal-500 text-white' 
                    : i === 9
                    ? 'bg-teal-500 text-white'
                    : 'bg-teal-500 text-white'
                }`}
              >
                ✓
              </div>
            ))}
          </div>
          
          {/* Segunda Linha */}
          <div className="grid grid-cols-11 gap-2">
            {Array.from({ length: 11 }, (_, i) => (
              <div
                key={`row2-${i}`}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                  i < 9 
                    ? 'bg-teal-500 text-white' 
                    : i === 9
                    ? 'bg-red-500 text-white'
                    : i === 10
                    ? 'bg-red-500 text-white'
                    : 'bg-slate-600 text-slate-400'
                }`}
              >
                {i < 9 ? '✓' : i === 9 || i === 10 ? '✗' : '20'}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Painel Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Painel de Disciplinas */}
        <div className="lg:col-span-2 bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <h3 className="text-xl font-bold text-white mb-6">PAINEL</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Disciplinas</th>
                  <th className="text-center py-3 px-4 text-slate-400 font-medium">Tempo</th>
                  <th className="text-center py-3 px-4 text-slate-400 font-medium">✓</th>
                  <th className="text-center py-3 px-4 text-slate-400 font-medium">✗</th>
                  <th className="text-center py-3 px-4 text-slate-400 font-medium">✏️</th>
                  <th className="text-center py-3 px-4 text-slate-400 font-medium">%</th>
                </tr>
              </thead>
              <tbody>
                {[
                  'Direito Administrativo',
                  'Direito Constitucional', 
                  'Direito Penal',
                  'Direito Processual Penal',
                  'Direitos Humanos',
                  'Física',
                  'Geopolítica',
                  'Informática',
                  'Legislação de Trânsito',
                  'Legislação Especial',
                  'Língua Estrangeira',
                  'Língua Portuguesa'
                ].map((disciplina, index) => (
                  <tr key={disciplina} className="border-b border-slate-700/50">
                    <td className="py-3 px-4">
                      <span className="text-teal-400 font-medium">{disciplina}</span>
                    </td>
                    <td className="text-center py-3 px-4 text-slate-300">
                      {index === 0 || index === 11 ? '1h22min' : '-'}
                    </td>
                    <td className="text-center py-3 px-4 text-slate-300">0</td>
                    <td className="text-center py-3 px-4 text-slate-300">0</td>
                    <td className="text-center py-3 px-4 text-slate-300">0</td>
                    <td className="text-center py-3 px-4 text-slate-300">0</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cards Laterais */}
        <div className="space-y-6">
          {/* Card PRF */}
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-4">PRF</h3>
            <div className="text-center">
              <p className="text-slate-300 mb-2">sex., 15 de mai. de 2026</p>
              <div className="bg-teal-500/20 rounded-xl p-4 mt-4">
                <p className="text-slate-300 text-sm">Faltam</p>
                <p className="text-4xl font-bold text-green-400">226</p>
                <p className="text-slate-300 text-sm">dias para a prova</p>
              </div>
            </div>
          </div>

          {/* Metas de Estudo Semanal */}
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">METAS DE ESTUDO SEMANAL</h3>
              <button className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors">
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-300">Horas de Estudo</span>
                  <span className="text-slate-300">0h00min/0h00min</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-teal-500 h-2 rounded-full" style={{ width: '0%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-300">Questões</span>
                  <span className="text-slate-300">0/0</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '0%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Estudo Semanal */}
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-300">29/09 ~ 05/10</span>
              <div className="flex space-x-1">
                <button className="px-3 py-1 bg-teal-500 text-white rounded-lg text-sm">TEMPO</button>
                <button className="px-3 py-1 bg-slate-600 text-slate-300 rounded-lg text-sm">QUESTÕES</button>
              </div>
            </div>
            
            <div className="h-32 flex items-end justify-center">
              <div className="text-center">
                <p className="text-slate-400 text-sm">Gráfico será implementado</p>
                <p className="text-slate-500 text-xs mt-1">Integração com biblioteca de gráficos</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Constância dos Estudos */}
      {showConstanciaModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
            {/* Header do Modal */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Constância dos Estudos</h2>
              <button 
                onClick={() => setShowConstanciaModal(false)}
                className="text-teal-500 hover:text-teal-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Conteúdo do Modal */}
            <div className="p-6 overflow-y-auto max-h-[70vh]">
              {/* Toggle Mês/Ano */}
              <div className="flex items-center justify-center mb-6">
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('mes')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      viewMode === 'mes' 
                        ? 'bg-white text-gray-900 shadow-sm' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    MÊS
                  </button>
                  <button
                    onClick={() => setViewMode('ano')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      viewMode === 'ano' 
                        ? 'bg-teal-500 text-white shadow-sm' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    ANO
                  </button>
                </div>
              </div>

              {/* Navegação de Ano */}
              <div className="flex items-center justify-center mb-8">
                <button 
                  onClick={() => setCurrentYear(currentYear - 1)}
                  className="flex items-center space-x-2 text-teal-500 hover:text-teal-600 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span>{currentYear - 1}</span>
                </button>
                
                <div className="mx-8">
                  <span className="text-2xl font-bold text-gray-900">{currentYear}</span>
                </div>
                
                <button 
                  onClick={() => setCurrentYear(currentYear + 1)}
                  className="flex items-center space-x-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <span>{currentYear + 1}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Grid de Calendários Mensais */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[
                  { name: 'Jan.', days: 31, studied: 0 },
                  { name: 'Fev.', days: 28, studied: 0 },
                  { name: 'Mar.', days: 31, studied: 0 },
                  { name: 'Abr.', days: 30, studied: 0 },
                  { name: 'Mai.', days: 31, studied: 0 },
                  { name: 'Jun.', days: 30, studied: 0 },
                  { name: 'Jul.', days: 31, studied: 2 },
                  { name: 'Ago.', days: 31, studied: 0 },
                  { name: 'Set.', days: 30, studied: 0 },
                  { name: 'Out.', days: 31, studied: 0 },
                  { name: 'Nov.', days: 30, studied: 0 },
                  { name: 'Dez.', days: 31, studied: 0 }
                ].map((month, monthIndex) => (
                  <div key={month.name} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900">{month.name}</h3>
                      <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">{month.studied}</span>
                      </div>
                    </div>
                    
                    {/* Cabeçalho dos dias da semana */}
                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, index) => (
                        <div key={index} className="text-xs text-gray-500 text-center font-medium">
                          {day}
                        </div>
                      ))}
                    </div>
                    
                    {/* Grid de dias */}
                    <div className="grid grid-cols-7 gap-1">
                      {Array.from({ length: month.days }, (_, dayIndex) => {
                        const day = dayIndex + 1;
                        const isStudied = monthIndex === 6 && (day === 15 || day === 16); // Julho com 2 dias estudados
                        const isMissed = monthIndex === 6 && day === 1; // Julho com 1 dia perdido
                        
                        return (
                          <div
                            key={day}
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                              isStudied 
                                ? 'bg-teal-500 text-white' 
                                : isMissed
                                ? 'bg-red-500 text-white'
                                : 'bg-gray-200 text-gray-400'
                            }`}
                          >
                            {isStudied ? '✓' : isMissed ? '✗' : day}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Total no Footer */}
              <div className="mt-8 flex items-center justify-end">
                <div className="flex items-center space-x-2 text-gray-600">
                  <span>Total estudado:</span>
                  <span className="font-bold">2</span>
                  <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}