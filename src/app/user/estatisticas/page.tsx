'use client';

import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';

export default function EstatisticasPage() {
  const [showFilters, setShowFilters] = useState(false);
  const [activeChart, setActiveChart] = useState('horas');

  const disciplines = [
    { name: 'Direito Administrativo', hours: 82, color: 'bg-teal-500' },
    { name: 'Direito Constitucional', hours: 0, color: 'bg-blue-500' },
    { name: 'Direito Penal', hours: 0, color: 'bg-red-500' },
    { name: 'Direito Processual Penal', hours: 0, color: 'bg-orange-500' },
    { name: 'Física', hours: 0, color: 'bg-purple-500' },
    { name: 'Geopolítica', hours: 0, color: 'bg-yellow-500' },
    { name: 'Informática', hours: 0, color: 'bg-green-500' },
    { name: 'Legislação de Trânsito', hours: 0, color: 'bg-pink-500' },
    { name: 'Língua Estrangeira', hours: 0, color: 'bg-indigo-500' },
    { name: 'Língua Portuguesa', hours: 0, color: 'bg-cyan-500' }
  ];

  const categories = [
    { name: 'Teoria', hours: 165, color: 'bg-teal-500' }
  ];

  const performanceData = [
    { discipline: 'Direito Administrativo', questions: 0, performance: 0 },
    { discipline: 'Direito Penal', questions: 0, performance: 0 },
    { discipline: 'Ética', questions: 0, performance: 0 },
    { discipline: 'Física', questions: 0, performance: 0 },
    { discipline: 'Geopolítica', questions: 0, performance: 0 },
    { discipline: 'Informática', questions: 0, performance: 0 },
    { discipline: 'Legislação de Trânsito', questions: 0, performance: 0 },
    { discipline: 'Língua Estrangeira', questions: 0, performance: 0 },
    { discipline: 'Raciocínio Lógico', questions: 0, performance: 0 }
  ];

  const formatHours = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h${mins.toString().padStart(2, '0')}min`;
  };

  return (
    <Layout 
      title="Estatísticas" 
      subtitle="Acompanhe seu desempenho e progresso"
      actions={
        <>
          <Button className="bg-green-500 hover:bg-green-600 text-white">
            Adicionar Estudo
          </Button>
          <Button variant="outline" className="border-teal-500 text-teal-400 hover:bg-teal-500/10">
            <span className="mr-2">🐅</span>
            Plano PRF
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </Button>
          <Button 
            variant="outline" 
            className={`border-teal-500 text-teal-400 hover:bg-teal-500/10 ${showFilters ? 'bg-teal-500/10' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            Filtros
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Conteúdo Principal */}
        <div className={`${showFilters ? 'lg:col-span-3' : 'lg:col-span-4'} transition-all duration-300`}>
          {/* Cards de Métricas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Desempenho */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">DESEMPENHO</h3>
              <p className="text-3xl font-bold text-white mb-2">0%</p>
              <p className="text-slate-400 text-sm">0 questões resolvidas</p>
            </div>

            {/* Tempo de Estudo */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">TEMPO DE ESTUDO</h3>
              <p className="text-3xl font-bold text-white mb-2">2h45min</p>
              <div className="space-y-1 text-sm text-slate-400">
                <p>1h22min por dia estudado (média)</p>
                <p>2 dias estudados / 12 dias totais</p>
              </div>
            </div>

            {/* Páginas Lidas */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">PÁGINAS LIDAS</h3>
              <p className="text-3xl font-bold text-white mb-2">0</p>
              <p className="text-slate-400 text-sm">0.0 páginas por hora</p>
            </div>

            {/* Videoaulas */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">VIDEOAULAS</h3>
              <p className="text-3xl font-bold text-white mb-2">0h00min</p>
            </div>

            {/* Constância */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">CONSTÂNCIA</h3>
              <p className="text-3xl font-bold text-white mb-2">17%</p>
              <div className="space-y-1 text-sm text-slate-400">
                <p>2 dias estudados</p>
                <p>10 dias falhados</p>
              </div>
            </div>

            {/* Progresso */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">PROGRESSO</h3>
              <p className="text-3xl font-bold text-white mb-2">1%</p>
              <div className="space-y-1 text-sm">
                <p className="text-green-400">2 tópicos concluídos</p>
                <p className="text-red-400">153 tópicos pendentes</p>
              </div>
            </div>
          </div>

          {/* Gráficos */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Horas de Estudo */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-4">HORAS DE ESTUDO</h3>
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

            {/* Evolução no Tempo */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-4">EVOLUÇÃO NO TEMPO</h3>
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

          {/* Gráficos de Disciplinas e Categorias */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Disciplinas x Horas */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-4">DISCIPLINAS X HORAS DE ESTUDO</h3>
              <div className="space-y-3">
                {disciplines.slice(0, 3).map((discipline, index) => (
                  <div key={discipline.name} className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">{discipline.name}</span>
                    <div className="flex items-center space-x-3">
                      <div className="w-32 bg-slate-700 rounded-full h-2">
                        <div 
                          className={`${discipline.color} h-2 rounded-full transition-all duration-300`}
                          style={{ width: `${(discipline.hours / 120) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-slate-300 text-sm w-16 text-right">
                        {formatHours(discipline.hours)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Categorias x Horas */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">CATEGORIAS X HORAS DE ESTUDO</h3>
                <div className="flex items-center space-x-2 text-slate-400 text-sm">
                  <button className="p-1 hover:bg-slate-700 rounded">‹</button>
                  <span>TOP 1 ~ 1</span>
                  <button className="p-1 hover:bg-slate-700 rounded">›</button>
                </div>
              </div>
              <div className="space-y-3">
                {categories.map((category, index) => (
                  <div key={category.name} className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">{category.name}</span>
                    <div className="flex items-center space-x-3">
                      <div className="w-32 bg-slate-700 rounded-full h-2">
                        <div 
                          className={`${category.color} h-2 rounded-full transition-all duration-300`}
                          style={{ width: `${(category.hours / 200) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-slate-300 text-sm w-16 text-right">
                        {formatHours(category.hours)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Gráficos de Desempenho */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Disciplinas x Desempenho */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-4">DISCIPLINAS X DESEMPENHO</h3>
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

            {/* Tópicos x Desempenho */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-4">TÓPICOS X DESEMPENHO</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 px-4 text-slate-400 font-medium">Disciplina</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-medium">Tópico</th>
                      <th className="text-center py-3 px-4 text-slate-400 font-medium">Questões Resolvidas</th>
                      <th className="text-center py-3 px-4 text-slate-400 font-medium">Desempenho</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan={4} className="text-center py-8 text-slate-400">
                        Nenhum dado disponível
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Painel de Filtros */}
        {showFilters && (
          <div className="lg:col-span-1">
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl sticky top-6">
              <h3 className="text-xl font-bold text-white mb-6">Filtros</h3>
              
              {/* Período */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wide">PERÍODO</h4>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">INÍCIO</label>
                    <input 
                      type="date" 
                      className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-slate-300 text-sm focus:border-teal-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">FIM</label>
                    <input 
                      type="date" 
                      className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-slate-300 text-sm focus:border-teal-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['1d', '7d', '30d', '60d', '6m', '12m'].map((period) => (
                    <button
                      key={period}
                      className="px-3 py-1 bg-slate-700/50 hover:bg-teal-500 text-slate-300 hover:text-white rounded text-xs transition-colors"
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>

              {/* Categoria */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wide">CATEGORIA</h4>
                <div className="space-y-2">
                  {['TEORIA', 'REVISÃO', 'QUESTÕES', 'SIMULADOS', 'TEORIA + QUESTÕES'].map((category) => (
                    <label key={category} className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 text-teal-500 bg-slate-700 border-slate-600 rounded focus:ring-teal-500"
                      />
                      <span className="ml-2 text-slate-300 text-sm">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Disciplina */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wide">DISCIPLINA</h4>
                <select className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-slate-300 text-sm focus:border-teal-500 focus:outline-none">
                  <option>Todas</option>
                  <option>Direito Administrativo</option>
                  <option>Direito Constitucional</option>
                  <option>Direito Penal</option>
                </select>
              </div>

              {/* Tópico */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wide">TÓPICO</h4>
                <select className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-slate-300 text-sm focus:border-teal-500 focus:outline-none">
                  <option>Todos</option>
                </select>
              </div>

              {/* Desempenho */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wide">DESEMPENHO</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>MIN</span>
                    <span>MAX</span>
                  </div>
                  <div className="relative">
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-1">
                      <span>0%</span>
                      <span>100%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Botões */}
              <div className="flex space-x-3">
                <Button variant="outline" className="flex-1 border-slate-600 text-slate-400 hover:bg-slate-700">
                  Limpar
                </Button>
                <Button className="flex-1 bg-teal-500 hover:bg-teal-600 text-white">
                  Aplicar
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Timer flutuante */}
      <div className="fixed bottom-6 right-6">
        <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center shadow-xl">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>
    </Layout>
  );
}
