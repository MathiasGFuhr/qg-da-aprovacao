'use client';

import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface Materia {
  id: number;
  nome: string;
  categoria: string;
  cor: string;
  tópicos: number;
  estudos: number;
  dificuldade: string;
  status: string;
}

export default function AdminMateriasPage() {
  const [showModal, setShowModal] = useState(false);
  const [editingMateria, setEditingMateria] = useState<Materia | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoria, setSelectedCategoria] = useState('');

  const materias = [
    {
      id: 1,
      nome: 'Direito Administrativo',
      categoria: 'Direito',
      cor: 'bg-blue-500',
      tópicos: 45,
      estudos: 2341,
      dificuldade: 'Média',
      status: 'Ativo'
    },
    {
      id: 2,
      nome: 'Direito Constitucional',
      categoria: 'Direito',
      cor: 'bg-green-500',
      tópicos: 38,
      estudos: 1987,
      dificuldade: 'Alta',
      status: 'Ativo'
    },
    {
      id: 3,
      nome: 'Direito Penal',
      categoria: 'Direito',
      cor: 'bg-purple-500',
      tópicos: 42,
      estudos: 1564,
      dificuldade: 'Média',
      status: 'Ativo'
    },
    {
      id: 4,
      nome: 'Língua Portuguesa',
      categoria: 'Linguagens',
      cor: 'bg-orange-500',
      tópicos: 28,
      estudos: 1342,
      dificuldade: 'Baixa',
      status: 'Ativo'
    },
    {
      id: 5,
      nome: 'Informática',
      categoria: 'Tecnologia',
      cor: 'bg-pink-500',
      tópicos: 22,
      estudos: 987,
      dificuldade: 'Baixa',
      status: 'Ativo'
    },
    {
      id: 6,
      nome: 'Ética',
      categoria: 'Filosofia',
      cor: 'bg-indigo-500',
      tópicos: 15,
      estudos: 876,
      dificuldade: 'Baixa',
      status: 'Inativo'
    }
  ];

  const categorias = ['Todas', 'Direito', 'Linguagens', 'Tecnologia', 'Filosofia', 'Exatas'];

  const renderModal = () => (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-9999 p-4">
      <div className="bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl p-6 relative border border-slate-700/50">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">
            {editingMateria ? 'Editar Matéria' : 'Nova Matéria'}
          </h2>
          <button
            onClick={() => {
              setShowModal(false);
              setEditingMateria(null);
            }}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Nome da Matéria</label>
              <Input
                type="text"
                placeholder="Ex: Direito Administrativo"
                className="w-full"
                defaultValue={editingMateria?.nome || ''}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Categoria</label>
              <select className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="Direito">Direito</option>
                <option value="Linguagens">Linguagens</option>
                <option value="Tecnologia">Tecnologia</option>
                <option value="Filosofia">Filosofia</option>
                <option value="Exatas">Exatas</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Dificuldade</label>
              <select className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="Baixa">Baixa</option>
                <option value="Média">Média</option>
                <option value="Alta">Alta</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Cor</label>
              <div className="flex space-x-2">
                {['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500', 'bg-indigo-500'].map((cor) => (
                  <button
                    key={cor}
                    type="button"
                    className={`w-8 h-8 rounded-full ${cor} border-2 border-transparent hover:border-white transition-colors`}
                  ></button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Descrição</label>
            <textarea
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
              rows={4}
              placeholder="Descrição da matéria..."
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Tópicos (um por linha)</label>
            <textarea
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
              rows={6}
              placeholder="1. Noções de organização administrativa&#10;2. Centralização e descentralização&#10;3. Autarquias..."
            ></textarea>
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowModal(false);
                setEditingMateria(null);
              }}
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Cancelar
            </Button>
            <Button className="bg-teal-500 hover:bg-teal-600 text-white">
              {editingMateria ? 'Salvar Alterações' : 'Criar Matéria'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <AdminLayout 
      title="Gerenciar Matérias" 
      subtitle="Administre todas as matérias do sistema"
      actions={
        <Button 
          onClick={() => setShowModal(true)}
          className="bg-teal-500 hover:bg-teal-600 text-white"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Nova Matéria
        </Button>
      }
    >
      {/* Filtros e Busca */}
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Buscar matérias..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={selectedCategoria}
              onChange={(e) => setSelectedCategoria(e.target.value)}
              className="px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              {categorias.map((categoria) => (
                <option key={categoria} value={categoria === 'Todas' ? '' : categoria}>
                  {categoria}
                </option>
              ))}
            </select>
            <select className="px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option value="">Todos os status</option>
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid de Matérias */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {materias
          .filter(materia => 
            materia.nome.toLowerCase().includes(searchTerm.toLowerCase()) &&
            (selectedCategoria === '' || materia.categoria === selectedCategoria)
          )
          .map((materia) => (
          <div key={materia.id} className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl hover:shadow-2xl transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${materia.cor} rounded-xl flex items-center justify-center`}>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => {
                    setEditingMateria(materia);
                    setShowModal(true);
                  }}
                  className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors"
                  title="Editar"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors" title="Excluir">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
            
            <h3 className="text-lg font-bold text-white mb-2">{materia.nome}</h3>
            <p className="text-slate-400 text-sm mb-4">{materia.categoria}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Tópicos:</span>
                <span className="text-white font-medium">{materia.tópicos}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Estudos:</span>
                <span className="text-white font-medium">{materia.estudos.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Dificuldade:</span>
                <span className={`font-medium ${
                  materia.dificuldade === 'Baixa' ? 'text-green-400' :
                  materia.dificuldade === 'Média' ? 'text-yellow-400' :
                  'text-red-400'
                }`}>
                  {materia.dificuldade}
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                materia.status === 'Ativo' 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {materia.status}
              </span>
              <button className="text-teal-400 hover:text-teal-300 text-sm font-medium">
                Ver Detalhes →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && renderModal()}
    </AdminLayout>
  );
}
