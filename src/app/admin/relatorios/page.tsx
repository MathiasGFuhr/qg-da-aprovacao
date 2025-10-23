'use client';

import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/Button';

export default function AdminRelatoriosPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('30');
  const [selectedReport, setSelectedReport] = useState('usuarios');

  const relatorios = [
    {
      id: 'usuarios',
      nome: 'Relatório de Usuários',
      descricao: 'Análise de crescimento e engajamento dos usuários',
      icon: '👥',
      dados: {
        total: 1247,
        novos: 89,
        ativos: 892,
        inativos: 266
      }
    },
    {
      id: 'estudos',
      nome: 'Relatório de Estudos',
      descricao: 'Estatísticas de tempo de estudo e progresso',
      icon: '📚',
      dados: {
        totalHoras: 8432,
        mediaDiaria: 2.3,
        topMateria: 'Direito Administrativo',
        completados: 2341
      }
    },
    {
      id: 'editais',
      nome: 'Relatório de Editais',
      descricao: 'Performance e popularidade dos editais',
      icon: '📋',
      dados: {
        total: 23,
        ativos: 18,
        maisPopular: 'PRF 2024',
        usuariosMedio: 156
      }
    },
    {
      id: 'financeiro',
      nome: 'Relatório Financeiro',
      descricao: 'Receita, assinaturas e conversões',
      icon: '💰',
      dados: {
        receita: 45678,
        conversao: 12.5,
        churn: 3.2,
        ltv: 234
      }
    }
  ];

  const renderChart = (tipo: string) => {
    const chartData = {
      usuarios: [
        { mes: 'Jan', valor: 1200 },
        { mes: 'Fev', valor: 1350 },
        { mes: 'Mar', valor: 1420 },
        { mes: 'Abr', valor: 1580 },
        { mes: 'Mai', valor: 1680 },
        { mes: 'Jun', valor: 1247 }
      ],
      estudos: [
        { mes: 'Jan', valor: 120 },
        { mes: 'Fev', valor: 145 },
        { mes: 'Mar', valor: 168 },
        { mes: 'Abr', valor: 192 },
        { mes: 'Mai', valor: 210 },
        { mes: 'Jun', valor: 234 }
      ]
    };

    const data = chartData[tipo as keyof typeof chartData] || chartData.usuarios;
    const maxValue = Math.max(...data.map(d => d.valor));

    return (
      <div className="h-64 bg-slate-700/50 rounded-lg p-4">
        <div className="flex items-end justify-between h-full space-x-2">
          {data.map((item, index) => (
            <div key={index} className="flex flex-col items-center flex-1">
              <div 
                className="bg-teal-500 rounded-t w-full transition-all duration-500 hover:bg-teal-400"
                style={{ height: `${(item.valor / maxValue) * 200}px` }}
              ></div>
              <span className="text-slate-400 text-xs mt-2">{item.mes}</span>
              <span className="text-white text-xs font-medium">{item.valor}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderRelatorio = () => {
    const relatorio = relatorios.find(r => r.id === selectedReport);
    if (!relatorio) return null;

    return (
      <div className="space-y-6">
        {/* Header do Relatório */}
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-teal-500/20 rounded-2xl flex items-center justify-center">
                <span className="text-3xl">{relatorio.icon}</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{relatorio.nome}</h2>
                <p className="text-slate-400">{relatorio.descricao}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" className="border-green-500 text-green-400 hover:bg-green-500/10">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Exportar PDF
              </Button>
              <Button variant="outline" className="border-blue-500 text-blue-400 hover:bg-blue-500/10">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Exportar Excel
              </Button>
            </div>
          </div>
        </div>

        {/* Métricas Principais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(relatorio.dados).map(([key, value], index) => (
            <div key={index} className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                  <p className="text-3xl font-bold text-white">
                    {typeof value === 'number' ? value.toLocaleString() : value}
                  </p>
                </div>
                <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gráfico */}
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <h3 className="text-xl font-bold text-white mb-4">Evolução Temporal</h3>
          {renderChart(selectedReport)}
        </div>

        {/* Tabela de Dados */}
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden">
          <div className="p-6 border-b border-slate-700/50">
            <h3 className="text-xl font-bold text-white">Dados Detalhados</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-700/50">
                <tr>
                  <th className="text-left py-4 px-6 text-slate-300 font-medium">Período</th>
                  <th className="text-left py-4 px-6 text-slate-300 font-medium">Valor</th>
                  <th className="text-left py-4 px-6 text-slate-300 font-medium">Variação</th>
                  <th className="text-left py-4 px-6 text-slate-300 font-medium">Tendência</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { periodo: 'Últimos 7 dias', valor: 156, variacao: '+12%', tendencia: 'up' },
                  { periodo: 'Últimos 30 dias', valor: 623, variacao: '+8%', tendencia: 'up' },
                  { periodo: 'Últimos 90 dias', valor: 1847, variacao: '+15%', tendencia: 'up' },
                  { periodo: 'Último ano', valor: 7234, variacao: '+23%', tendencia: 'up' }
                ].map((item, index) => (
                  <tr key={index} className="border-b border-slate-700/50">
                    <td className="py-4 px-6 text-white font-medium">{item.periodo}</td>
                    <td className="py-4 px-6 text-slate-300">{item.valor.toLocaleString()}</td>
                    <td className="py-4 px-6">
                      <span className="text-green-400 text-sm font-medium">{item.variacao}</span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <svg className="w-4 h-4 text-green-400 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17l9.2-9.2M17 17V7H7" />
                        </svg>
                        <span className="text-green-400 text-sm">Crescimento</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <AdminLayout 
      title="Relatórios" 
      subtitle="Análise completa do sistema"
      actions={
        <Button className="bg-teal-500 hover:bg-teal-600 text-white">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Gerar Relatório Completo
        </Button>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar de Relatórios */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl sticky top-6">
            <h3 className="text-lg font-bold text-white mb-6">Tipos de Relatório</h3>
            <nav className="space-y-2">
              {relatorios.map((relatorio) => (
                <button
                  key={relatorio.id}
                  onClick={() => setSelectedReport(relatorio.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all text-left ${
                    selectedReport === relatorio.id
                      ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <span className="text-xl">{relatorio.icon}</span>
                  <div>
                    <p className="font-medium">{relatorio.nome}</p>
                    <p className="text-xs text-slate-500">{relatorio.descricao}</p>
                  </div>
                </button>
              ))}
            </nav>

            {/* Filtros */}
            <div className="mt-8">
              <h4 className="text-sm font-medium text-slate-300 mb-4">Filtros</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-2">Período</label>
                  <select 
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="7">Últimos 7 dias</option>
                    <option value="30">Últimos 30 dias</option>
                    <option value="90">Últimos 90 dias</option>
                    <option value="365">Último ano</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Conteúdo do Relatório */}
        <div className="lg:col-span-3">
          {renderRelatorio()}
        </div>
      </div>
    </AdminLayout>
  );
}
