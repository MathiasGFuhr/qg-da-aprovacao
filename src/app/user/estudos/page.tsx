'use client';

import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';

export default function EstudosPage() {
  const [activeTab, setActiveTab] = useState('ciclos');

  const ciclosEstudo = [
    {
      id: 1,
      nome: 'Direito Penal',
      descricao: 'Crimes contra a vida e integridade física',
      progresso: 75,
      totalHoras: 120,
      horasEstudadas: 90,
      proximaRevisao: '2024-01-15',
      status: 'ativo',
      cor: 'red'
    },
    {
      id: 2,
      nome: 'Processo Penal',
      descricao: 'Procedimentos e recursos processuais',
      progresso: 45,
      totalHoras: 80,
      horasEstudadas: 36,
      proximaRevisao: '2024-01-18',
      status: 'ativo',
      cor: 'blue'
    },
    {
      id: 3,
      nome: 'Legislação Especial',
      descricao: 'Leis especiais e regulamentos',
      progresso: 90,
      totalHoras: 60,
      horasEstudadas: 54,
      proximaRevisao: '2024-01-20',
      status: 'concluido',
      cor: 'green'
    }
  ];

  const revisoesPendentes = [
    {
      id: 1,
      materia: 'Direito Penal',
      topico: 'Crimes contra a vida',
      data: '2024-01-15',
      prioridade: 'alta',
      tempoEstimado: '2h'
    },
    {
      id: 2,
      materia: 'Processo Penal',
      topico: 'Recursos em geral',
      data: '2024-01-18',
      prioridade: 'media',
      tempoEstimado: '1h 30min'
    },
    {
      id: 3,
      materia: 'Legislação Especial',
      topico: 'Lei 9.099/95',
      data: '2024-01-20',
      prioridade: 'baixa',
      tempoEstimado: '1h'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ativo': return 'bg-blue-500';
      case 'concluido': return 'bg-green-500';
      case 'pausado': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getPrioridadeColor = (prioridade: string) => {
    switch (prioridade) {
      case 'alta': return 'text-red-400';
      case 'media': return 'text-yellow-400';
      case 'baixa': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <Layout 
      title="Estudos" 
      subtitle="Gerencie seus ciclos de estudo"
      showBackButton={true}
      backHref="/dashboard"
      actions={
        <Button className="bg-primary hover:bg-red-600">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Novo Ciclo
        </Button>
      }
    >
          {/* Tabs */}
                  <div className="flex space-x-1 mb-8 bg-slate-800/50 p-1 rounded-xl w-fit">
            <button
              onClick={() => setActiveTab('ciclos')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'ciclos'
                  ? 'bg-primary text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Ciclos de Estudo
            </button>
            <button
              onClick={() => setActiveTab('revisao')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'revisao'
                  ? 'bg-primary text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Revisão Espaçada
            </button>
            <button
              onClick={() => setActiveTab('historico')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'historico'
                  ? 'bg-primary text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Histórico
            </button>
          </div>

          {/* Ciclos de Estudo */}
          {activeTab === 'ciclos' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {ciclosEstudo.map((ciclo) => (
                  <div key={ciclo.id} className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 rounded-full ${getStatusColor(ciclo.status)}`}></div>
                        <h3 className="text-xl font-bold text-white">{ciclo.nome}</h3>
                      </div>
                      <span className="text-sm text-gray-400">{ciclo.progresso}%</span>
                    </div>
                    
                    <p className="text-gray-400 mb-4">{ciclo.descricao}</p>
                    
                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div 
                          className={`bg-linear-to-r from-${ciclo.cor}-500 to-${ciclo.cor}-600 h-2 rounded-full`}
                          style={{ width: `${ciclo.progresso}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-400">Horas Estudadas</p>
                        <p className="text-lg font-bold text-white">{ciclo.horasEstudadas}h</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Total</p>
                        <p className="text-lg font-bold text-white">{ciclo.totalHoras}h</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">
                        Próxima revisão: {new Date(ciclo.proximaRevisao).toLocaleDateString('pt-BR')}
                      </span>
                      <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                        Continuar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Revisão Espaçada */}
          {activeTab === 'revisao' && (
            <div className="space-y-6">
              <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
                <h3 className="text-2xl font-bold text-white mb-6">Revisões Pendentes</h3>
                <div className="space-y-4">
                  {revisoesPendentes.map((revisao) => (
                    <div key={revisao.id} className="flex items-center justify-between p-4 bg-gray-700/50 rounded-xl border border-gray-600/50">
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full ${getPrioridadeColor(revisao.prioridade).replace('text-', 'bg-')}`}></div>
                        <div>
                          <h4 className="text-white font-semibold">{revisao.materia}</h4>
                          <p className="text-gray-400 text-sm">{revisao.topico}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-white font-semibold">{new Date(revisao.data).toLocaleDateString('pt-BR')}</p>
                          <p className="text-gray-400 text-sm">{revisao.tempoEstimado}</p>
                        </div>
                        <Button size="sm" className="bg-primary hover:bg-red-600">
                          Iniciar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Histórico */}
          {activeTab === 'historico' && (
            <div className="space-y-6">
              <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
                <h3 className="text-2xl font-bold text-white mb-6">Histórico de Estudos</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-700/50 rounded-xl border border-gray-600/50">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Direito Penal - Crimes contra a vida</h4>
                        <p className="text-gray-400 text-sm">Concluído em 2h 30min</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-semibold">15/01/2024</p>
                      <p className="text-gray-400 text-sm">Taxa de acerto: 85%</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-gray-700/50 rounded-xl border border-gray-600/50">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Processo Penal - Recursos</h4>
                        <p className="text-gray-400 text-sm">Estudado por 1h 45min</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-semibold">14/01/2024</p>
                      <p className="text-gray-400 text-sm">Taxa de acerto: 72%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
    </Layout>
  );
}
