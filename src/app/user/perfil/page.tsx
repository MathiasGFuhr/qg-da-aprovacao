'use client';

import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';

export default function PerfilPage() {
  const [activeSection, setActiveSection] = useState('informacoes');
  const [showModal, setShowModal] = useState(false);

  const renderModal = () => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header do Modal */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Perfil</h2>
          <button 
            onClick={() => setShowModal(false)}
            className="text-teal-500 hover:text-teal-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex h-[70vh]">
          {/* Sidebar de Navegação */}
          <div className="w-80 bg-gray-50 p-6 border-r border-gray-200">
            {/* Foto de Perfil */}
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <p className="text-sm font-medium text-gray-700 mb-2">FOTO DE PERFIL</p>
              <Button variant="outline" className="bg-gray-800 text-white border-gray-800 hover:bg-gray-700">
                Carregar Foto
              </Button>
            </div>

            {/* Menu de Navegação */}
            <nav className="space-y-2">
              <button
                onClick={() => setActiveSection('informacoes')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeSection === 'informacoes' 
                    ? 'bg-teal-500 text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                <span>Informações</span>
              </button>

              <button
                onClick={() => setActiveSection('preferencias')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeSection === 'preferencias' 
                    ? 'bg-teal-500 text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Preferências</span>
              </button>

              <button
                onClick={() => setActiveSection('categorias')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeSection === 'categorias' 
                    ? 'bg-teal-500 text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <span>Categorias</span>
                <span className="ml-auto bg-yellow-400 text-yellow-900 text-xs px-2 py-1 rounded-full">NOVO</span>
              </button>

              <button
                onClick={() => setActiveSection('seguranca')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeSection === 'seguranca' 
                    ? 'bg-teal-500 text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Segurança</span>
              </button>

              <div className="border-t border-gray-300 pt-4 mt-4">
                <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left text-red-600 hover:bg-red-50 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H3m6 4v1a3 3 0 003 3h1a3 3 0 003-3v-1m-6-4h6m-6 0V9a3 3 0 013-3h1a3 3 0 013 3v3" />
                  </svg>
                  <span>Sair</span>
                </button>
              </div>
            </nav>
          </div>

          {/* Conteúdo Principal */}
          <div className="flex-1 p-6 overflow-y-auto">
            {activeSection === 'informacoes' && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Informações Pessoais</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">NOME</label>
                    <input 
                      type="text" 
                      defaultValue="mathias"
                      className="w-full p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">SOBRENOME</label>
                    <input 
                      type="text" 
                      defaultValue="gilvan fuhr"
                      className="w-full p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">USERNAME</label>
                    <input 
                      type="text" 
                      defaultValue="mathiasgilvanf"
                      className="w-full p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">ANIVERSÁRIO</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        defaultValue="2000-01-01"
                        className="w-full p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none"
                      />
                      <svg className="w-5 h-5 text-gray-400 absolute right-0 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">GÊNERO</label>
                    <select className="w-full p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none">
                      <option>Não Informado</option>
                      <option>Masculino</option>
                      <option>Feminino</option>
                      <option>Outro</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CIDADE</label>
                    <input 
                      type="text" 
                      className="w-full p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">UF</label>
                    <select className="w-full p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none">
                      <option>ES</option>
                      <option>SP</option>
                      <option>RJ</option>
                      <option>MG</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">E-MAIL</label>
                    <input 
                      type="email" 
                      defaultValue="mathiasgilvanf@gmail.com"
                      className="w-full p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'preferencias' && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Preferências de Estudo</h3>
                <div className="space-y-8">
                  {/* Dias de Estudo */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">DIAS DE ESTUDO</label>
                    <div className="flex space-x-2">
                      {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((day, index) => (
                        <button
                          key={day}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            index === 0 
                              ? 'bg-teal-500 text-white' 
                              : 'border-2 border-teal-500 text-teal-500 hover:bg-teal-50'
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Classificação de Desempenho */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">CLASSIFICAÇÃO DE DESEMPENHO</label>
                    <div className="relative">
                      <div className="h-8 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 rounded-lg relative">
                        <div className="absolute inset-0 flex items-center justify-between px-2">
                          <span className="text-white text-sm font-medium">0%</span>
                          <span className="text-white text-sm font-medium">65</span>
                          <span className="text-white text-sm font-medium">75</span>
                          <span className="text-white text-sm font-medium">100%</span>
                        </div>
                        <div className="absolute top-0 left-1/4 w-1 h-full bg-white shadow-lg"></div>
                        <div className="absolute top-0 left-3/4 w-1 h-full bg-white shadow-lg"></div>
                      </div>
                      <div className="flex justify-between mt-2 text-sm text-gray-600">
                        <span>Ruim</span>
                        <span>Regular</span>
                        <span>Bom</span>
                      </div>
                    </div>
                  </div>

                  {/* Período das Revisões */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">PERÍODO DAS REVISÕES</label>
                    <div className="flex space-x-2">
                      {['1d', '7d', '30d', '60d', '120d'].map((period) => (
                        <button
                          key={period}
                          className="px-4 py-2 border-2 border-gray-300 text-gray-600 rounded-lg hover:border-teal-500 hover:text-teal-500 transition-colors"
                        >
                          {period}
                        </button>
                      ))}
                      <button className="px-4 py-2 border-2 border-gray-300 text-gray-600 rounded-lg hover:border-teal-500 hover:text-teal-500 transition-colors">
                        +
                      </button>
                    </div>
                  </div>

                  {/* Primeiro Dia da Semana */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">PRIMEIRO DIA DA SEMANA</label>
                    <select className="w-full p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none">
                      <option>Segunda-Feira</option>
                      <option>Domingo</option>
                    </select>
                  </div>

                  {/* Som do Timer */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">SOM DO TIMER</label>
                    <div className="flex items-center space-x-2">
                      <select className="flex-1 p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none">
                        <option>Melodia 10</option>
                        <option>Melodia 1</option>
                        <option>Melodia 2</option>
                      </select>
                      <button className="p-3 text-gray-400 hover:text-gray-600">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Fuso Horário */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">FUSO HORÁRIO</label>
                    <select className="w-full p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none">
                      <option>(UTC-03:00) Brasília</option>
                      <option>(UTC-02:00) Fernando de Noronha</option>
                      <option>(UTC-04:00) Manaus</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'categorias' && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Categorias de Estudo</h3>
                <div className="space-y-8">
                  {/* Categorias Fixas */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-4">CATEGORIAS FIXAS</h4>
                    <div className="flex flex-wrap gap-3">
                      <button className="px-4 py-2 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 transition-colors">
                        TEORIA
                      </button>
                      <button className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors">
                        REVISÃO
                      </button>
                      <button className="px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors">
                        QUESTÕES
                      </button>
                      <button className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors">
                        SIMULADOS
                      </button>
                    </div>
                  </div>

                  {/* Categorias Personalizadas */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-4">CATEGORIAS PERSONALIZADAS</h4>
                    <div className="flex flex-wrap gap-3 mb-4">
                      <button className="px-4 py-2 bg-pink-500 text-white rounded-lg font-medium hover:bg-pink-600 transition-colors">
                        TEORIA + QUEST...
                      </button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input 
                        type="text" 
                        placeholder="Nova categoria"
                        className="flex-1 p-3 border-2 border-gray-300 rounded-lg focus:border-teal-500 focus:outline-none"
                      />
                      <button className="p-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'seguranca' && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Segurança da Conta</h3>
                <div className="space-y-6">
                  {/* Alteração de Senha */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">SENHA ATUAL</label>
                      <input 
                        type="password" 
                        className="w-full p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">NOVA SENHA</label>
                      <input 
                        type="password" 
                        className="w-full p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">CONFIRMAR</label>
                      <input 
                        type="password" 
                        className="w-full p-3 border-b-2 border-teal-500 bg-transparent focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* hCaptcha */}
                  <div className="flex items-center space-x-3">
                    <input 
                      type="checkbox" 
                      id="captcha"
                      className="w-4 h-4 text-teal-500 border-gray-300 rounded focus:ring-teal-500"
                    />
                    <label htmlFor="captcha" className="text-sm text-gray-700">
                      Sou humano
                    </label>
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                      </div>
                      <span className="text-xs text-gray-500">Privacidade - Termos e Condições</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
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
      title="Perfil" 
      subtitle="Gerencie suas informações pessoais e preferências"
      actions={null}
    >
      {/* Conteúdo Principal */}
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-12 border border-slate-700/50 shadow-xl">
        <div className="text-center">
          <div className="w-24 h-24 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">
            Gerenciar Perfil
          </h3>
          <p className="text-lg text-slate-300 mb-8">
            Clique no ícone de perfil no canto superior direito para acessar suas configurações
          </p>
          <Button 
            onClick={() => setShowModal(true)}
            className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 text-lg"
          >
            Abrir Perfil
          </Button>
        </div>
      </div>

      {/* Modal */}
      {showModal && renderModal()}
    </Layout>
  );
}
