'use client';

import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface Usuario {
  id: number;
  nome: string;
  email: string;
  status: string;
  plano: string;
  dataCadastro: string;
  ultimoAcesso: string;
  estudos: number;
  progresso: number;
}

export default function AdminUsuariosPage() {
  const [showModal, setShowModal] = useState(false);
  const [editingUsuario, setEditingUsuario] = useState<Usuario | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const usuarios = [
    {
      id: 1,
      nome: 'João Silva',
      email: 'joao@email.com',
      status: 'Ativo',
      plano: 'Premium',
      dataCadastro: '2024-01-15',
      ultimoAcesso: '2024-01-20',
      estudos: 45,
      progresso: 78
    },
    {
      id: 2,
      nome: 'Maria Santos',
      email: 'maria@email.com',
      status: 'Ativo',
      plano: 'Básico',
      dataCadastro: '2024-01-10',
      ultimoAcesso: '2024-01-19',
      estudos: 32,
      progresso: 65
    },
    {
      id: 3,
      nome: 'Pedro Costa',
      email: 'pedro@email.com',
      status: 'Inativo',
      plano: 'Gratuito',
      dataCadastro: '2024-01-05',
      ultimoAcesso: '2024-01-12',
      estudos: 12,
      progresso: 23
    },
    {
      id: 4,
      nome: 'Ana Oliveira',
      email: 'ana@email.com',
      status: 'Ativo',
      plano: 'Premium',
      dataCadastro: '2024-01-08',
      ultimoAcesso: '2024-01-20',
      estudos: 67,
      progresso: 89
    }
  ];

  const renderModal = () => (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-9999 p-4">
      <div className="bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl p-6 relative border border-slate-700/50">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">
            {editingUsuario ? 'Editar Usuário' : 'Novo Usuário'}
          </h2>
          <button
            onClick={() => {
              setShowModal(false);
              setEditingUsuario(null);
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
              <label className="block text-sm font-medium text-slate-300 mb-2">Nome Completo</label>
              <Input
                type="text"
                placeholder="Ex: João Silva"
                className="w-full"
                defaultValue={editingUsuario?.nome || ''}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <Input
                type="email"
                placeholder="Ex: joao@email.com"
                className="w-full"
                defaultValue={editingUsuario?.email || ''}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Plano</label>
              <select className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="Gratuito">Gratuito</option>
                <option value="Básico">Básico</option>
                <option value="Premium">Premium</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
              <select className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="Ativo">Ativo</option>
                <option value="Inativo">Inativo</option>
                <option value="Suspenso">Suspenso</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Observações</label>
            <textarea
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
              rows={4}
              placeholder="Observações sobre o usuário..."
            ></textarea>
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowModal(false);
                setEditingUsuario(null);
              }}
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Cancelar
            </Button>
            <Button className="bg-teal-500 hover:bg-teal-600 text-white">
              {editingUsuario ? 'Salvar Alterações' : 'Criar Usuário'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <AdminLayout 
      title="Gerenciar Usuários" 
      subtitle="Administre todos os usuários do sistema"
      actions={
        <div className="flex space-x-4">
          <Button 
            onClick={() => setShowModal(true)}
            className="bg-teal-500 hover:bg-teal-600 text-white"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Novo Usuário
          </Button>
          <Button variant="outline" className="border-green-500 text-green-400 hover:bg-green-500/10">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Exportar
          </Button>
        </div>
      }
    >
      {/* Filtros e Busca */}
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Buscar usuários..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="">Todos os status</option>
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
              <option value="Suspenso">Suspenso</option>
            </select>
            <select className="px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option value="">Todos os planos</option>
              <option value="Gratuito">Gratuito</option>
              <option value="Básico">Básico</option>
              <option value="Premium">Premium</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Usuários */}
      <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="text-left py-4 px-6 text-slate-300 font-medium">Usuário</th>
                <th className="text-left py-4 px-6 text-slate-300 font-medium">Status</th>
                <th className="text-left py-4 px-6 text-slate-300 font-medium">Plano</th>
                <th className="text-left py-4 px-6 text-slate-300 font-medium">Progresso</th>
                <th className="text-left py-4 px-6 text-slate-300 font-medium">Último Acesso</th>
                <th className="text-left py-4 px-6 text-slate-300 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {usuarios
                .filter(usuario => 
                  (usuario.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                   usuario.email.toLowerCase().includes(searchTerm.toLowerCase())) &&
                  (selectedStatus === '' || usuario.status === selectedStatus)
                )
                .map((usuario) => (
                <tr key={usuario.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">
                          {usuario.nome.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="text-white font-medium">{usuario.nome}</p>
                        <p className="text-slate-400 text-sm">{usuario.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      usuario.status === 'Ativo' 
                        ? 'bg-green-500/20 text-green-400' 
                        : usuario.status === 'Inativo'
                        ? 'bg-red-500/20 text-red-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {usuario.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      usuario.plano === 'Premium' 
                        ? 'bg-purple-500/20 text-purple-400' 
                        : usuario.plano === 'Básico'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-slate-500/20 text-slate-400'
                    }`}>
                      {usuario.plano}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-slate-700 rounded-full h-2">
                        <div 
                          className="bg-teal-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${usuario.progresso}%` }}
                        ></div>
                      </div>
                      <span className="text-slate-300 text-sm">{usuario.progresso}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-300">
                    {new Date(usuario.ultimoAcesso).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => {
                          setEditingUsuario(usuario);
                          setShowModal(true);
                        }}
                        className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors"
                        title="Editar"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button className="p-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors" title="Ver Perfil">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors" title="Suspender">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728" />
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
