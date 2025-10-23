'use client';

import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';

export default function PlanejamentoPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedMethod, setSelectedMethod] = useState<'ciclo' | 'semanal' | null>(null);
  const [selectedDisciplines, setSelectedDisciplines] = useState<string[]>([]);
  const [disciplineSettings, setDisciplineSettings] = useState<Record<string, { importancia: number; conhecimento: number }>>({});

  const steps = [
    { id: 1, name: 'Organização', description: 'Escolha o método de planejamento' },
    { id: 2, name: 'Disciplinas', description: 'Selecione as disciplinas' },
    { id: 3, name: 'Relevância', description: 'Defina importância e conhecimento' },
    { id: 4, name: 'Horários', description: 'Configure os horários' }
  ];

  const disciplines = [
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
  ];

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleDiscipline = (discipline: string) => {
    setSelectedDisciplines(prev => 
      prev.includes(discipline) 
        ? prev.filter(d => d !== discipline)
        : [...prev, discipline]
    );
  };

  const updateDisciplineSetting = (discipline: string, field: 'importancia' | 'conhecimento', value: number) => {
    setDisciplineSettings(prev => ({
      ...prev,
      [discipline]: {
        ...prev[discipline],
        [field]: value
      }
    }));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <p className="text-slate-600 text-center">
              Para iniciar o seu planejamento, escolha a melhor forma de visualização para você:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Ciclo de Estudos */}
              <div 
                className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  selectedMethod === 'ciclo' 
                    ? 'border-teal-500 bg-teal-50' 
                    : 'border-gray-200 hover:border-teal-300'
                }`}
                onClick={() => setSelectedMethod('ciclo')}
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Ciclo de Estudos</h3>
                  <p className="text-gray-600">
                    Estude as disciplinas em uma ordem rotativa, sem depender de dias fixos. 
                    Ideal para quem precisa de flexibilidade na rotina.
                  </p>
                </div>
              </div>

              {/* Planejamento Semanal */}
              <div 
                className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  selectedMethod === 'semanal' 
                    ? 'border-teal-500 bg-teal-50' 
                    : 'border-gray-200 hover:border-teal-300'
                }`}
                onClick={() => setSelectedMethod('semanal')}
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Planejamento Semanal</h3>
                  <p className="text-gray-600">
                    Define quais matérias estudar em cada dia da semana. 
                    Ótimo para quem prefere uma rotina fixa e estruturada.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <p className="text-slate-600 text-center">
              Selecione quais das <strong>suas disciplinas</strong> você deseja colocar no seu planejamento. 
              Você poderá adicionar outras disciplinas a qualquer momento.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-96 overflow-y-auto">
              {disciplines.map((discipline) => (
                <button
                  key={discipline}
                  onClick={() => toggleDiscipline(discipline)}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                    selectedDisciplines.includes(discipline)
                      ? 'bg-teal-500 text-white border-teal-500'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-teal-300'
                  }`}
                >
                  {discipline}
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <p className="text-slate-600 text-center">
              Para cada disciplina, selecione a importância (ou peso) para sua prova e seu grau de conhecimento:
            </p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Lista de Disciplinas */}
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {selectedDisciplines.map((discipline) => (
                  <div key={discipline} className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-4">{discipline}</h4>
                    
                    {/* Slider Importância */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-sm font-medium text-gray-700">IMPORTÂNCIA</label>
                        <span className="text-sm text-gray-600">
                          {disciplineSettings[discipline]?.importancia || 1}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={disciplineSettings[discipline]?.importancia || 1}
                        onChange={(e) => updateDisciplineSetting(discipline, 'importancia', parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                      />
                    </div>

                    {/* Slider Conhecimento */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-sm font-medium text-gray-700">CONHECIMENTO</label>
                        <span className="text-sm text-gray-600">
                          {disciplineSettings[discipline]?.conhecimento || 3}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={disciplineSettings[discipline]?.conhecimento || 3}
                        onChange={(e) => updateDisciplineSetting(discipline, 'conhecimento', parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Resumo Visual */}
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {selectedDisciplines.map((discipline, index) => {
                  const settings = disciplineSettings[discipline];
                  const importancia = settings?.importancia || 1;
                  const conhecimento = settings?.conhecimento || 3;
                  const percentage = Math.round((importancia * conhecimento) / 25 * 100);
                  
                  const colors = [
                    'bg-blue-500', 'bg-orange-500', 'bg-cyan-500', 'bg-green-500', 
                    'bg-purple-500', 'bg-yellow-500', 'bg-red-500', 'bg-pink-500'
                  ];
                  
                  return (
                    <div key={discipline} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                      <div className="flex items-center">
                        <div className={`w-4 h-4 ${colors[index % colors.length]} rounded mr-3`}></div>
                        <span className="text-sm font-medium text-gray-700">{discipline}</span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">{percentage}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <p className="text-slate-600 text-center">
              Configure os horários de estudo para cada disciplina:
            </p>
            
            <div className="space-y-4">
              {selectedDisciplines.map((discipline) => (
                <div key={discipline} className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-900 mb-3">{discipline}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Horário de Início
                      </label>
                      <input
                        type="time"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Duração (minutos)
                      </label>
                      <input
                        type="number"
                        min="15"
                        max="180"
                        step="15"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        placeholder="60"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Layout 
      title="Planejamento" 
      subtitle="Configure seu plano de estudos"
      actions={
        <>
          <Button size="lg" className="px-6 bg-teal-500 hover:bg-teal-600 text-white">
            Editar Planejamento
          </Button>
        </>
      }
    >
      {/* Modal de Planejamento */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
          {/* Header do Modal */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">Editar Planejamento</h2>
            <button className="text-teal-500 hover:text-teal-600 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Indicador de Passos */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center ${
                    currentStep >= step.id ? 'text-teal-500' : 'text-gray-400'
                  }`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      currentStep >= step.id 
                        ? 'bg-teal-500 text-white' 
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {step.id.toString().padStart(2, '0')}
                    </div>
                    <span className="ml-2 text-sm font-medium">{step.name}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-4 ${
                      currentStep > step.id ? 'bg-teal-500' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Conteúdo do Modal */}
          <div className="p-6">
            {renderStepContent()}
          </div>

          {/* Footer do Modal */}
          <div className="flex items-center justify-between p-6 border-t border-gray-200">
            <div className="flex items-center text-sm text-gray-500">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              0min / 1h00min
            </div>
            
            <div className="flex space-x-3">
              {currentStep > 1 && (
                <Button 
                  variant="outline" 
                  onClick={prevStep}
                  className="border-teal-500 text-teal-500 hover:bg-teal-50"
                >
                  Voltar
                </Button>
              )}
              <Button 
                onClick={nextStep}
                disabled={currentStep === 1 && !selectedMethod}
                className="bg-teal-500 hover:bg-teal-600 text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {currentStep === 4 ? 'Finalizar' : 'Próximo'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo da Página (Background) */}
      <div className="opacity-50">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-4">Disciplinas</h3>
              <div className="space-y-2">
                {disciplines.slice(0, 4).map((discipline) => (
                  <div key={discipline} className="text-slate-300 text-sm">
                    {discipline}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-4">Progresso</h3>
              <div className="text-center">
                <div className="w-32 h-32 bg-slate-700 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-4xl font-bold text-white">25</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
