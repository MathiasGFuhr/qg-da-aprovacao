'use client';

import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';

export default function UserConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState('geral');

  const tabs = [
    { id: 'geral', name: 'Geral', icon: '⚙️' },
    { id: 'estudo', name: 'Estudo', icon: '📚' },
    { id: 'interface', name: 'Interface', icon: '🎨' },
    { id: 'privacidade', name: 'Privacidade', icon: '🔒' },
    { id: 'backup', name: 'Backup', icon: '💾' }
  ];

  const renderGeral = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Configurações Gerais</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4">Informações da Conta</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Nome de Exibição</label>
              <input
                type="text"
                defaultValue="João Silva"
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <input
                type="email"
                defaultValue="joao.silva@email.com"
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Fuso Horário</label>
              <select className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="America/Sao_Paulo">Brasília (GMT-3)</option>
                <option value="America/New_York">Nova York (GMT-5)</option>
                <option value="Europe/London">Londres (GMT+0)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4">Preferências de Idioma</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Idioma da Interface</label>
              <select className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="pt-BR">Português (Brasil)</option>
                <option value="en-US">English (US)</option>
                <option value="es-ES">Español</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Formato de Data</label>
              <select className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="DD/MM/YYYY">DD/MM/AAAA</option>
                <option value="MM/DD/YYYY">MM/DD/AAAA</option>
                <option value="YYYY-MM-DD">AAAA-MM-DD</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Formato de Hora</label>
              <select className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="24">24 horas</option>
                <option value="12">12 horas (AM/PM)</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderEstudo = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Configurações de Estudo</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4">Metas de Estudo</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Horas Diárias de Estudo</label>
              <input
                type="number"
                defaultValue="2"
                min="0"
                max="12"
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Dias de Estudo por Semana</label>
              <input
                type="number"
                defaultValue="5"
                min="1"
                max="7"
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Duração das Sessões (minutos)</label>
              <select className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="25">25 minutos</option>
                <option value="30">30 minutos</option>
                <option value="45">45 minutos</option>
                <option value="60">60 minutos</option>
                <option value="90">90 minutos</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4">Lembretes</h3>
          <div className="space-y-4">
            {[
              { label: 'Lembretes de estudo diários', checked: true },
              { label: 'Pausas regulares', checked: true },
              { label: 'Revisões programadas', checked: false },
              { label: 'Simulados semanais', checked: true },
              { label: 'Relatórios de progresso', checked: true }
            ].map((item, index) => (
              <label key={index} className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  defaultChecked={item.checked}
                  className="w-4 h-4 text-teal-500 bg-slate-800 border-slate-700 rounded focus:ring-teal-500"
                />
                <span className="text-slate-300">{item.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderInterface = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Configurações de Interface</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4">Aparência</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Tema</label>
              <div className="flex space-x-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="theme"
                    value="dark"
                    defaultChecked
                    className="w-4 h-4 text-teal-500 bg-slate-800 border-slate-700 focus:ring-teal-500"
                  />
                  <span className="text-slate-300">Escuro</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="theme"
                    value="light"
                    className="w-4 h-4 text-teal-500 bg-slate-800 border-slate-700 focus:ring-teal-500"
                  />
                  <span className="text-slate-300">Claro</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="theme"
                    value="auto"
                    className="w-4 h-4 text-teal-500 bg-slate-800 border-slate-700 focus:ring-teal-500"
                  />
                  <span className="text-slate-300">Automático</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Densidade da Interface</label>
              <select className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="compact">Compacta</option>
                <option value="normal">Normal</option>
                <option value="comfortable">Confortável</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4">Navegação</h3>
          <div className="space-y-4">
            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-teal-500 bg-slate-800 border-slate-700 rounded focus:ring-teal-500"
                />
                <span className="text-slate-300">Sidebar sempre visível</span>
              </label>
            </div>
            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-teal-500 bg-slate-800 border-slate-700 rounded focus:ring-teal-500"
                />
                <span className="text-slate-300">Breadcrumbs na navegação</span>
              </label>
            </div>
            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-teal-500 bg-slate-800 border-slate-700 rounded focus:ring-teal-500"
                />
                <span className="text-slate-300">Animações reduzidas</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPrivacidade = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Configurações de Privacidade</h2>
      
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
        <h3 className="text-lg font-bold text-white mb-4">Controle de Dados</h3>
        <div className="space-y-4">
          <div>
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-teal-500 bg-slate-800 border-slate-700 rounded focus:ring-teal-500"
              />
              <span className="text-slate-300">Permitir coleta de dados de uso para melhorar o produto</span>
            </label>
          </div>
          <div>
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-teal-500 bg-slate-800 border-slate-700 rounded focus:ring-teal-500"
              />
              <span className="text-slate-300">Compartilhar dados anônimos para pesquisa</span>
            </label>
          </div>
          <div>
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                className="w-4 h-4 text-teal-500 bg-slate-800 border-slate-700 rounded focus:ring-teal-500"
              />
              <span className="text-slate-300">Receber emails promocionais</span>
            </label>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
        <h3 className="text-lg font-bold text-white mb-4">Exportar Dados</h3>
        <p className="text-slate-400 mb-4">Você pode exportar todos os seus dados de estudo em formato JSON.</p>
        <Button variant="outline" className="border-blue-500 text-blue-400 hover:bg-blue-500/10">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Exportar Meus Dados
        </Button>
      </div>
    </div>
  );

  const renderBackup = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Backup e Sincronização</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4">Backup Automático</h3>
          <div className="space-y-4">
            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-teal-500 bg-slate-800 border-slate-700 rounded focus:ring-teal-500"
                />
                <span className="text-slate-300">Backup automático diário</span>
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Frequência do Backup</label>
              <select className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="daily">Diário</option>
                <option value="weekly">Semanal</option>
                <option value="monthly">Mensal</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Último Backup</label>
              <p className="text-slate-400">20/01/2024 às 14:30</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4">Sincronização</h3>
          <div className="space-y-4">
            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-teal-500 bg-slate-800 border-slate-700 rounded focus:ring-teal-500"
                />
                <span className="text-slate-300">Sincronizar entre dispositivos</span>
              </label>
            </div>
            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-teal-500 bg-slate-800 border-slate-700 rounded focus:ring-teal-500"
                />
                <span className="text-slate-300">Sincronizar progresso em tempo real</span>
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Status da Sincronização</label>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-green-400 text-sm">Sincronizado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'geral':
        return renderGeral();
      case 'estudo':
        return renderEstudo();
      case 'interface':
        return renderInterface();
      case 'privacidade':
        return renderPrivacidade();
      case 'backup':
        return renderBackup();
      default:
        return renderGeral();
    }
  };

  return (
    <Layout 
      title="Configurações" 
      subtitle="Personalize sua experiência"
      actions={
        <Button className="bg-teal-500 hover:bg-teal-600 text-white">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Salvar Configurações
        </Button>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar de Navegação */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl sticky top-6">
            <h3 className="text-lg font-bold text-white mb-6">Configurações</h3>
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all text-left ${
                    activeTab === tab.id
                      ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <span className="text-xl">{tab.icon}</span>
                  <span className="font-medium">{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Conteúdo Principal */}
        <div className="lg:col-span-3">
          {renderContent()}
        </div>
      </div>
    </Layout>
  );
}
