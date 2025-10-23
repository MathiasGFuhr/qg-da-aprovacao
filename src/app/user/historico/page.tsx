'use client';

import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';

export default function HistoricoPage() {
  const studySessions = [
    {
      date: '29 JUL/25 TER',
      sessions: [
        {
          id: 1,
          subject: 'DIREITO ADMINISTRATIVO',
          color: 'border-l-blue-500',
          topic: '1. Noções de organização administrativa. 1.1. Centralização, descentralização, concentração e desconcentração. 1.2. Administração direta e indireta.',
          duration: '1h22min',
          timestamp: '01:22:24',
          metrics: [0, 0, 0],
          type: 'TEORIA',
          typeColor: 'bg-purple-500'
        }
      ]
    },
    {
      date: '25 JUL/25 SEX',
      sessions: [
        {
          id: 2,
          subject: 'LÍNGUA PORTUGUESA',
          color: 'border-l-red-500',
          topic: '5. Domínio da estrutura morfossintática do período. 5.1. Emprego das classes de palavras.',
          duration: '1h22min',
          timestamp: '01:22:39',
          metrics: [0, 0, 0],
          type: 'TEORIA',
          typeColor: 'bg-purple-500'
        }
      ]
    }
  ];

  return (
    <Layout 
      title="Histórico" 
      subtitle="Acompanhe seu progresso de estudos"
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
          <Button variant="outline" className="border-gray-500 text-gray-400 hover:bg-gray-500/10">
            Filtros
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </Button>
        </>
      }
    >
      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Tempo de Estudo */}
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <h3 className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">TEMPO DE ESTUDO</h3>
          <p className="text-3xl font-bold text-white mb-1">2h45min</p>
        </div>

        {/* Desempenho */}
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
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
          <h3 className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">PROGRESSO NO EDITAL</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-green-400 text-sm">2 Tópicos Concluídos</span>
              <span className="text-red-400 text-sm">153 Tópicos Pendentes</span>
            </div>
            <p className="text-3xl font-bold text-white">1%</p>
          </div>
        </div>

        {/* Páginas Lidas */}
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <h3 className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">PÁGINAS LIDAS</h3>
          <div className="space-y-2">
            <p className="text-3xl font-bold text-white mb-1">0</p>
            <p className="text-slate-400 text-sm">0.0 páginas por hora</p>
          </div>
        </div>
      </div>

      {/* Lista de Sessões de Estudo */}
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl">
        {studySessions.map((dateGroup, groupIndex) => (
          <div key={dateGroup.date}>
            {/* Separador de Data */}
            <div className="px-6 py-4 border-b border-slate-700/50">
              <div className="flex items-center">
                <h3 className="text-lg font-bold text-white">{dateGroup.date}</h3>
                <div className="flex-1 h-px bg-green-500 ml-4"></div>
              </div>
            </div>

            {/* Sessões do Dia */}
            {dateGroup.sessions.map((session) => (
              <div key={session.id} className="px-6 py-6 border-b border-slate-700/30 last:border-b-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {/* Disciplina */}
                    <div className="flex items-center mb-3">
                      <div className={`w-1 h-6 ${session.color} rounded-full mr-3`}></div>
                      <h4 className="text-lg font-bold text-white">{session.subject}</h4>
                    </div>

                    {/* Tópico */}
                    <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                      {session.topic}
                    </p>

                    {/* Métricas e Ações */}
                    <div className="flex items-center space-x-6">
                      {/* Timestamp */}
                      <div className="flex items-center text-slate-400 text-sm">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {session.timestamp}
                      </div>

                      {/* Métricas */}
                      <div className="flex items-center space-x-2">
                        {session.metrics.map((metric, index) => (
                          <span key={index} className="text-slate-300 text-sm font-medium">
                            {metric}
                          </span>
                        ))}
                      </div>

                      {/* Tipo */}
                      <span className={`px-3 py-1 ${session.typeColor} text-white text-xs font-medium rounded-full`}>
                        {session.type}
                      </span>

                      {/* Ações */}
                      <div className="flex items-center space-x-3">
                        <button className="p-1 text-slate-400 hover:text-slate-300 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                        </button>
                        <button className="p-1 text-slate-400 hover:text-slate-300 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button className="p-1 text-slate-400 hover:text-red-400 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Duração */}
                  <div className="flex items-center text-slate-300 text-sm ml-4">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {session.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}

        {/* Estado Vazio (se não houver sessões) */}
        {studySessions.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Nenhuma sessão encontrada</h3>
            <p className="text-slate-400 mb-6">Comece a estudar para ver seu histórico aqui.</p>
            <Button className="bg-teal-500 hover:bg-teal-600 text-white">
              Adicionar Estudo
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
