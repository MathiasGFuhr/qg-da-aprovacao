'use client';

import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';

export default function DisciplinasPage() {
  const [showModal, setShowModal] = useState(false);
  const [selectedDiscipline, setSelectedDiscipline] = useState('');

  const disciplines = [
    { 
      name: 'Direito Administrativo', 
      studied: 1, 
      total: 10, 
      questions: 0, 
      color: 'bg-green-500' 
    },
    { 
      name: 'Direito Constitucional', 
      studied: 0, 
      total: 8, 
      questions: 0, 
      color: 'bg-orange-500' 
    },
    { 
      name: 'Direito Penal', 
      studied: 0, 
      total: 11, 
      questions: 0, 
      color: 'bg-purple-500' 
    },
    { 
      name: 'Direito Processual Penal', 
      studied: 0, 
      total: 6, 
      questions: 0, 
      color: 'bg-green-500' 
    },
    { 
      name: 'Direitos Humanos', 
      studied: 0, 
      total: 3, 
      questions: 0, 
      color: 'bg-orange-500' 
    },
    { 
      name: 'Física', 
      studied: 0, 
      total: 9, 
      questions: 0, 
      color: 'bg-purple-500' 
    },
    { 
      name: 'Geopolítica', 
      studied: 0, 
      total: 10, 
      questions: 0, 
      color: 'bg-green-500' 
    },
    { 
      name: 'Informática', 
      studied: 0, 
      total: 10, 
      questions: 0, 
      color: 'bg-orange-500' 
    },
    { 
      name: 'Legislação de Trânsito', 
      studied: 0, 
      total: 40, 
      questions: 0, 
      color: 'bg-purple-500' 
    },
    { 
      name: 'Legislação Especial', 
      studied: 0, 
      total: 0, 
      questions: 0, 
      color: 'bg-green-500' 
    },
    { 
      name: 'Língua Estrangeira', 
      studied: 0, 
      total: 0, 
      questions: 0, 
      color: 'bg-orange-500' 
    },
    { 
      name: 'Língua Portuguesa', 
      studied: 0, 
      total: 0, 
      questions: 0, 
      color: 'bg-red-500' 
    }
  ];

  const topics = [
    "1. Poder constituinte. 1.1. Fundamentos do poder constituinte. 1.2. Poder constituinte originário e derivado. 1.3. Reforma e revisão constitucionais. 1.4. Limitação do poder de revisão. 1.5. Emendas à Constituição.",
    "2. Fundamentos constitucionais dos direitos e deveres fundamentais. 2.1. Direitos e deveres individuais e coletivos. 2.2. Direito à vida, à liberdade, à igualdade, à segurança e à propriedade.",
    "2.3. Direitos sociais, nacionalidade, cidadania e direitos políticos.",
    "2.4. Garantias constitucionais individuais. 2.5. Garantias dos direitos coletivos, sociais e políticos. 2.6. Remédios constitucionais.",
    "3. Poder Executivo. 3.1. Forma e sistema de governo. 3.2. Chefia de Estado e chefia de governo. 3.3. Atribuições e responsabilidades do presidente da República."
  ];

  const renderModal = () => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header do Modal */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">{selectedDiscipline}</h2>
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
          {/* Informações da Disciplina */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">NOME</label>
              <input 
                type="text" 
                defaultValue={selectedDiscipline}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">COR</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500">
                <option>Selecionar Cor...</option>
                <option value="green">Verde</option>
                <option value="orange">Laranja</option>
                <option value="purple">Roxo</option>
                <option value="red">Vermelho</option>
                <option value="blue">Azul</option>
                <option value="teal">Teal</option>
              </select>
            </div>
          </div>

          {/* Seção de Tópicos */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">TÓPICOS</h3>
              <div className="flex space-x-2">
                <Button variant="outline" className="border-teal-500 text-teal-500 hover:bg-teal-50">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                  </svg>
                  ORDENAR TÓPICOS
                </Button>
                <Button className="bg-teal-500 hover:bg-teal-600 text-white">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  NOVO TÓPICO
                </Button>
              </div>
            </div>

            {/* Lista de Tópicos */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {topics.map((topic, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  {/* Tag PRF */}
                  <div className="flex-shrink-0">
                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-teal-100 text-teal-800">
                      PRF
                    </span>
                  </div>
                  
                  {/* Conteúdo do Tópico */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 leading-relaxed">{topic}</p>
                  </div>
                  
                  {/* Ações */}
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4" />
                      </svg>
                    </button>
                    <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                      </svg>
                    </button>
                    <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button className="p-1 text-red-400 hover:text-red-600 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer do Modal */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200">
          <Button 
            variant="outline" 
            className="border-red-500 text-red-500 hover:bg-red-50"
          >
            Remover
          </Button>
          <Button 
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
      title="Disciplinas" 
      subtitle="Gerencie suas disciplinas e acompanhe o progresso"
      actions={null}
    >
      {/* Seção Superior */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Card Plano PRF */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
            <div className="flex items-start space-x-4">
              {/* Logo PRF */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 via-blue-500 to-green-500 rounded-full flex items-center justify-center shadow-lg">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 via-blue-500 to-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Informações do Plano */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Plano PRF</h3>
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button className="p-2 text-red-400 hover:text-red-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <p><span className="font-medium">Editais:</span> Polícia Rodoviária Federal</p>
                  <p><span className="font-medium">Cargos:</span> Policial Rodoviário Federal (PRF)</p>
                  <p><span className="font-medium">Disciplinas:</span> 14</p>
                  <p><span className="font-medium">Tópicos:</span> 155</p>
                  <p><span className="font-medium">Observações:</span> Sem informações extras</p>
                </div>
              </div>
            </div>

            {/* Botão Nova Disciplina */}
            <div className="mt-6">
              <Button className="bg-teal-500 hover:bg-teal-600 text-white">
                Nova Disciplina
              </Button>
            </div>
          </div>
        </div>

        {/* Card Estatísticas */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Estatísticas</h3>
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900">2h45min</p>
                <p className="text-sm text-gray-600">Horas de Estudo</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">0</p>
                <p className="text-sm text-gray-600">Questões</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">0%</p>
                <p className="text-sm text-gray-600">Desempenho</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid de Disciplinas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {disciplines.map((discipline, index) => (
          <div 
            key={discipline.name}
            className="bg-white rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl transition-shadow cursor-pointer"
            onClick={() => {
              setSelectedDiscipline(discipline.name);
              setShowModal(true);
            }}
          >
            {/* Barra Colorida */}
            <div className={`h-2 ${discipline.color} rounded-t-2xl`}></div>
            
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">{discipline.name}</h3>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{discipline.studied}</p>
                  <p className="text-xs text-gray-600">Tópicos Estudados</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{discipline.total}</p>
                  <p className="text-xs text-gray-600">Tópicos Totais</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{discipline.questions}</p>
                  <p className="text-xs text-gray-600">Questões Resolvidas</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && renderModal()}
    </Layout>
  );
}
