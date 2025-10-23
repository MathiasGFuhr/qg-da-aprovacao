'use client';

import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface Edital {
  id: number;
  nome: string;
  orgao: string;
  status: string;
  dataInicio: string;
  dataFim: string;
  vagas: number;
  materias: number;
  usuarios: number;
}

export default function AdminEditaisPage() {
  const [showModal, setShowModal] = useState(false);
  const [editingEdital, setEditingEdital] = useState<Edital | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const editais = [
    {
      id: 1,
      nome: 'PRF 2024',
      orgao: 'Polícia Rodoviária Federal',
      status: 'Ativo',
      dataInicio: '2024-01-15',
      dataFim: '2024-12-31',
      vagas: 1500,
      materias: 12,
      usuarios: 2341
    },
    {
      id: 2,
      nome: 'PCDF 2024',
      orgao: 'Polícia Civil do DF',
      status: 'Ativo',
      dataInicio: '2024-01-20',
      dataFim: '2024-12-31',
      vagas: 800,
      materias: 10,
      usuarios: 1876
    },
    {
      id: 3,
      nome: 'PMERJ 2024',
      orgao: 'Polícia Militar do RJ',
      status: 'Inativo',
      dataInicio: '2024-01-10',
      dataFim: '2024-06-30',
      vagas: 2000,
      materias: 15,
      usuarios: 3245
    }
  ];

  const renderModal = () => (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-9999 p-4">
      <div className="bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl p-6 relative border border-slate-700/50">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">
            {editingEdital ? 'Editar Edital' : 'Novo Edital'}
          </h2>
          <button
            onClick={() => {
              setShowModal(false);
              setEditingEdital(null);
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
              <label className="block text-sm font-medium text-slate-300 mb-2">Nome do Edital</label>
              <Input
                type="text"
                placeholder="Ex: PRF 2024"
                className="w-full"
                defaultValue={editingEdital?.nome || ''}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Órgão</label>
              <Input
                type="text"
                placeholder="Ex: Polícia Rodoviária Federal"
                className="w-full"
                defaultValue={editingEdital?.orgao || ''}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Data de Início</label>
              <Input
                type="date"
                className="w-full"
                defaultValue={editingEdital?.dataInicio || ''}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Data de Fim</label>
              <Input
                type="date"
                className="w-full"
                defaultValue={editingEdital?.dataFim || ''}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Número de Vagas</label>
              <Input
                type="number"
                placeholder="Ex: 1500"
                className="w-full"
                defaultValue={editingEdital?.vagas || ''}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
              <select className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="Ativo">Ativo</option>
                <option value="Inativo">Inativo</option>
                <option value="Em Breve">Em Breve</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Descrição</label>
            <textarea
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
              rows={4}
              placeholder="Descrição do edital..."
            ></textarea>
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowModal(false);
                setEditingEdital(null);
              }}
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Cancelar
            </Button>
            <Button className="bg-teal-500 hover:bg-teal-600 text-white">
              {editingEdital ? 'Salvar Alterações' : 'Criar Edital'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <AdminLayout 
      title="Gerenciar Editais" 
      subtitle="Administre todos os editais do sistema"
      actions={
        <Button 
          onClick={() => setShowModal(true)}
          className="bg-teal-500 hover:bg-teal-600 text-white"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Novo Edital
        </Button>
      }
    >
      {/* Filtros e Busca */}
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Buscar editais..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
          <div className="flex gap-2">
            <select className="px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option value="">Todos os status</option>
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
              <option value="Em Breve">Em Breve</option>
            </select>
            <select className="px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option value="">Todos os órgãos</option>
              <option value="PRF">PRF</option>
              <option value="PCDF">PCDF</option>
              <option value="PMERJ">PMERJ</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Editais */}
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="text-left py-4 px-6 text-slate-300 font-medium">Nome</th>
                <th className="text-left py-4 px-6 text-slate-300 font-medium">Órgão</th>
                <th className="text-left py-4 px-6 text-slate-300 font-medium">Status</th>
                <th className="text-left py-4 px-6 text-slate-300 font-medium">Período</th>
                <th className="text-left py-4 px-6 text-slate-300 font-medium">Vagas</th>
                <th className="text-left py-4 px-6 text-slate-300 font-medium">Usuários</th>
                <th className="text-left py-4 px-6 text-slate-300 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {editais.map((edital) => (
                <tr key={edital.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                  <td className="py-4 px-6">
                    <div>
                      <p className="text-white font-medium">{edital.nome}</p>
                      <p className="text-slate-400 text-sm">{edital.materias} matérias</p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-300">{edital.orgao}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      edital.status === 'Ativo' 
                        ? 'bg-green-500/20 text-green-400' 
                        : edital.status === 'Inativo'
                        ? 'bg-red-500/20 text-red-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {edital.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-300">
                    <div>
                      <p className="text-sm">{new Date(edital.dataInicio).toLocaleDateString('pt-BR')}</p>
                      <p className="text-sm text-slate-400">até {new Date(edital.dataFim).toLocaleDateString('pt-BR')}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-300">{edital.vagas.toLocaleString()}</td>
                  <td className="py-4 px-6 text-slate-300">{edital.usuarios.toLocaleString()}</td>
                  <td className="py-4 px-6">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => {
                          setEditingEdital(edital);
                          setShowModal(true);
                        }}
                        className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors"
                        title="Editar"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button className="p-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors" title="Ver Detalhes">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors" title="Excluir">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && renderModal()}
    </AdminLayout>
  );
}
