'use client';

import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';

export default function RevisoesPage() {
  const [activeTab, setActiveTab] = useState('programadas');

  const tabs = [
    { id: 'programadas', label: 'PROGRAMADAS', badge: null },
    { id: 'atrasadas', label: 'ATRASADAS', badge: 0 },
    { id: 'ignoradas', label: 'IGNORADAS', badge: null },
    { id: 'concluidas', label: 'CONCLUÍDAS', badge: null }
  ];

  const renderEmptyState = () => (
    <div className="flex flex-col lg:flex-row items-center justify-center min-h-[400px] space-y-8 lg:space-y-0 lg:space-x-12">
      {/* Ilustração */}
      <div className="relative">
        {/* Documentos de fundo */}
        <div className="absolute -top-4 -left-4 w-24 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
          </svg>
        </div>
        
        {/* Documento principal */}
        <div className="relative w-24 h-32 bg-white border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center shadow-lg">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mb-2">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
          </div>
          <div className="space-y-1">
            <div className="w-8 h-0.5 bg-gray-300"></div>
            <div className="w-6 h-0.5 bg-gray-300"></div>
            <div className="w-7 h-0.5 bg-gray-300"></div>
          </div>
        </div>

        {/* Pessoa com lupa */}
        <div className="absolute -bottom-2 -right-2">
          <div className="w-16 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Texto e Call-to-Action */}
      <div className="text-center lg:text-left">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          Ops, parece que você não possui<br />
          revisões programadas.
        </h3>
        <p className="text-lg text-gray-600 mb-6">
          Vamos criar?
        </p>
        <Button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 text-lg">
          Adicionar Estudo
        </Button>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'programadas':
        return renderEmptyState();
      case 'atrasadas':
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Nenhuma revisão atrasada</h3>
            <p className="text-gray-600">Você está em dia com suas revisões!</p>
          </div>
        );
      case 'ignoradas':
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Nenhuma revisão ignorada</h3>
            <p className="text-gray-600">Todas as suas revisões estão sendo consideradas.</p>
          </div>
        );
      case 'concluidas':
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Nenhuma revisão concluída</h3>
            <p className="text-gray-600">Complete algumas revisões para vê-las aqui.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Layout 
      title="Revisões" 
      subtitle="Gerencie suas revisões de estudo"
      actions={
        <>
        </>
      }
    >
      {/* Abas de Navegação */}
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl mb-8">
        <div className="flex items-center justify-between">
          {/* Abas */}
          <div className="flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                  activeTab === tab.id
                    ? 'bg-green-500 text-white'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {tab.label}
                {tab.badge !== null && (
                  <span className="ml-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Botões de Ação */}
          <div className="flex space-x-3">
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
          </div>
        </div>
      </div>

      {/* Conteúdo das Abas */}
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl">
        <div className="p-8">
          {renderTabContent()}
        </div>
      </div>

      {/* Timer no canto inferior direito */}
      <div className="fixed bottom-6 right-6">
        <div className="w-12 h-12 bg-slate-800/80 backdrop-blur-sm rounded-full flex items-center justify-center border border-slate-700/50 shadow-xl">
          <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>
    </Layout>
  );
}
