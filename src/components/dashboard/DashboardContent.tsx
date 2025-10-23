'use client';

interface DashboardContentProps {
  activeSection: string;
}

export function DashboardContent({ activeSection }: DashboardContentProps) {
  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return <OverviewContent />;
      case 'ciclos':
        return <CiclosContent />;
      case 'revisao':
        return <RevisaoContent />;
      case 'desempenho':
        return <DesempenhoContent />;
      case 'concursos':
        return <ConcursosContent />;
      case 'configuracoes':
        return <ConfiguracoesContent />;
      default:
        return <OverviewContent />;
    }
  };

  return (
    <div className="space-y-4">
      {renderContent()}
    </div>
  );
}

// Overview Content
function OverviewContent() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Próximas Tarefas */}
      <div className="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Próximas Tarefas</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <div className="flex-1">
              <p className="text-white font-medium">Revisão Direito Penal</p>
              <p className="text-sm text-gray-400">em 2 horas</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-white font-medium">Estudo Processo Penal</p>
              <p className="text-sm text-gray-400">amanhã às 9h</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-white font-medium">Simulado PM-SP</p>
              <p className="text-sm text-gray-400">sexta-feira</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progresso Semanal */}
      <div className="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Progresso Semanal</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Direito Penal</span>
              <span className="text-white">75%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Processo Penal</span>
              <span className="text-white">45%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '45%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Legislação Especial</span>
              <span className="text-white">90%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-green-400 h-2 rounded-full" style={{ width: '90%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Ciclos Content
function CiclosContent() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Ciclos de Estudo</h2>
        <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">
          Novo Ciclo
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-2">Direito Penal</h3>
          <p className="text-gray-400 text-sm mb-4">Foco em crimes contra a vida</p>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Progresso</span>
              <span className="text-white">75%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-2">Processo Penal</h3>
          <p className="text-gray-400 text-sm mb-4">Procedimentos e recursos</p>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Progresso</span>
              <span className="text-white">45%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '45%' }}></div>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-2">Legislação Especial</h3>
          <p className="text-gray-400 text-sm mb-4">Leis especiais e regulamentos</p>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Progresso</span>
              <span className="text-white">90%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-green-400 h-2 rounded-full" style={{ width: '90%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Revisão Content
function RevisaoContent() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white">Revisão Espaçada</h2>
      
      <div className="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Agenda de Revisões</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
            <div>
              <p className="text-white font-medium">Direito Penal - Crimes contra a vida</p>
              <p className="text-sm text-gray-400">Última revisão: há 3 dias</p>
            </div>
            <div className="text-right">
              <p className="text-primary font-semibold">Hoje às 14h</p>
              <p className="text-sm text-gray-400">Alta prioridade</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
            <div>
              <p className="text-white font-medium">Processo Penal - Recursos</p>
              <p className="text-sm text-gray-400">Última revisão: há 1 semana</p>
            </div>
            <div className="text-right">
              <p className="text-yellow-400 font-semibold">Amanhã às 10h</p>
              <p className="text-sm text-gray-400">Média prioridade</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
            <div>
              <p className="text-white font-medium">Legislação Especial - Lei 9.099/95</p>
              <p className="text-sm text-gray-400">Última revisão: há 2 semanas</p>
            </div>
            <div className="text-right">
              <p className="text-green-400 font-semibold">Sexta-feira</p>
              <p className="text-sm text-gray-400">Baixa prioridade</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Desempenho Content
function DesempenhoContent() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white">Análise de Desempenho</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Taxa de Acerto por Matéria</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Direito Penal</span>
                <span className="text-white">87%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '87%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Processo Penal</span>
                <span className="text-white">72%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '72%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Legislação Especial</span>
                <span className="text-white">95%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-green-400 h-2 rounded-full" style={{ width: '95%' }}></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Evolução Semanal</h3>
          <div className="text-center py-8">
            <p className="text-gray-400">Gráfico de evolução será implementado</p>
            <p className="text-sm text-gray-500 mt-2">Integração com biblioteca de gráficos</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Concursos Content
function ConcursosContent() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Concursos</h2>
        <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">
          Adicionar Concurso
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-2">PM-SP 2024</h3>
          <p className="text-gray-400 text-sm mb-4">Soldado da Polícia Militar</p>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Data da prova</span>
              <span className="text-white">15/03/2024</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Dias restantes</span>
              <span className="text-primary font-semibold">45 dias</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Status</span>
              <span className="text-green-400">Em andamento</span>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-2">PC-SP 2024</h3>
          <p className="text-gray-400 text-sm mb-4">Delegado de Polícia</p>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Data da prova</span>
              <span className="text-white">20/05/2024</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Dias restantes</span>
              <span className="text-primary font-semibold">91 dias</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Status</span>
              <span className="text-yellow-400">Planejando</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Configurações Content
function ConfiguracoesContent() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white">Configurações</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Perfil</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Nome</label>
              <input 
                type="text" 
                defaultValue="João Silva"
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input 
                type="email" 
                defaultValue="joao@email.com"
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">
              Salvar Alterações
            </button>
          </div>
        </div>
        
        <div className="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Preferências</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Notificações por email</span>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-primary bg-gray-700 border-gray-600 rounded focus:ring-primary" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Lembretes de revisão</span>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-primary bg-gray-700 border-gray-600 rounded focus:ring-primary" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Relatórios semanais</span>
              <input type="checkbox" className="w-4 h-4 text-primary bg-gray-700 border-gray-600 rounded focus:ring-primary" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
