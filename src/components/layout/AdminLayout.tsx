'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export function AdminLayout({ 
  children, 
  title, 
  subtitle, 
  actions 
}: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const adminMenuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊', href: '/admin' },
    { id: 'editais', name: 'Editais', icon: '📋', href: '/admin/editais' },
    { id: 'materias', name: 'Matérias', icon: '📚', href: '/admin/materias' },
    { id: 'usuarios', name: 'Usuários', icon: '👥', href: '/admin/usuarios' },
    { id: 'relatorios', name: 'Relatórios', icon: '📈', href: '/admin/relatorios' },
    { id: 'configuracoes', name: 'Configurações', icon: '⚙️', href: '/admin/configuracoes' }
  ];

  // Fechar sidebar quando redimensionar para desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/bg-login2.png"
          alt="Background"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Admin Sidebar */}
        <div className={`
          fixed lg:static inset-y-0 left-0 z-50 w-64 sm:w-72 lg:w-72 
          bg-slate-800/95 backdrop-blur-xl border-r border-slate-700/50 
          flex flex-col shadow-2xl transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          {/* Logo Admin */}
          <div className="p-4 sm:p-6 border-b border-slate-700/50">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-500 rounded-lg flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-sm sm:text-lg">A</span>
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-white font-bold text-sm sm:text-lg truncate">Painel Admin</h2>
                <p className="text-slate-400 text-xs sm:text-sm truncate">Sistema de Gestão</p>
              </div>
            </div>
          </div>

          {/* Admin Navigation */}
          <nav className="flex-1 p-2 sm:p-4 space-y-1">
            {adminMenuItems.map((item) => (
              <Link key={item.id} href={item.href}>
                <button 
                  onClick={() => setSidebarOpen(false)}
                  className="w-full flex items-center space-x-2 sm:space-x-3 px-2 sm:px-4 py-2 sm:py-3 rounded-lg transition-all duration-200 hover:bg-slate-700/50 text-slate-300 hover:text-white"
                >
                  <span className="text-lg sm:text-xl shrink-0">{item.icon}</span>
                  <span className="font-medium text-sm sm:text-base truncate">{item.name}</span>
                </button>
              </Link>
            ))}
          </nav>

          {/* Admin Footer */}
          <div className="p-2 sm:p-4 border-t border-slate-700/50">
            <Link href="/user/dashboard">
              <button 
                onClick={() => setSidebarOpen(false)}
                className="w-full flex items-center space-x-2 sm:space-x-3 px-2 sm:px-4 py-2 sm:py-3 rounded-lg transition-all duration-200 hover:bg-slate-700/50 text-slate-300 hover:text-white"
              >
                <span className="text-lg sm:text-xl shrink-0">👤</span>
                <span className="font-medium text-sm sm:text-base truncate">Voltar ao Usuário</span>
              </button>
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col bg-slate-800/60 backdrop-blur-xl min-w-0">
          {/* Admin Header */}
          <header className="bg-slate-800/80 backdrop-blur-xl border-b border-slate-700/50 px-3 sm:px-4 lg:px-6 py-3 sm:py-4 lg:py-6">
            <div className="flex items-center justify-between gap-2 sm:gap-4">
              <div className="flex items-center space-x-2 sm:space-x-3 lg:space-x-6 min-w-0 flex-1">
                {/* Mobile Menu Button */}
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="lg:hidden p-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 transition-colors shrink-0"
                  title="Abrir Menu"
                >
                  <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                
                <div className="min-w-0 flex-1">
                  <h1 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-white truncate">{title}</h1>
                  {subtitle && <p className="text-gray-400 text-xs sm:text-sm lg:text-base truncate">{subtitle}</p>}
                </div>
              </div>
              
              <div className="flex items-center space-x-1 sm:space-x-2 lg:space-x-4 shrink-0">
                {/* Botão para Área do Usuário - sempre visível */}
                <Link href="/user/dashboard">
                  <button className="p-2 sm:p-3 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 transition-colors" title="Ir para Área do Usuário">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </button>
                </Link>
                
                {/* Admin Actions - ocultar em telas muito pequenas */}
                <div className="hidden xs:flex items-center space-x-1 sm:space-x-2">
                  <button className="p-2 sm:p-3 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 transition-colors" title="Notificações Admin">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" />
                    </svg>
                  </button>
                  
                  <button className="p-2 sm:p-3 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 transition-colors" title="Configurações Admin">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                </div>
                
                <Link href="/user/dashboard">
                  <button className="p-2 sm:p-3 rounded-xl bg-red-500/20 hover:bg-red-500/30 transition-colors" title="Sair do Admin">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                  </button>
                </Link>
                
                {actions && (
                  <div className="hidden sm:flex items-center space-x-2 lg:space-x-4">
                    {actions}
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 p-3 sm:p-4 lg:p-6 xl:p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
