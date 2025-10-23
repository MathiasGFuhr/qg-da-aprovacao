'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/ui/Logo';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    { id: 'home', name: 'Home', icon: '🏠', href: '/user/dashboard' },
    { id: 'planos', name: 'Planos', icon: '📁', href: '/user/planos' },
    { id: 'disciplinas', name: 'Disciplinas', icon: '📚', href: '/user/disciplinas' },
    { id: 'edital', name: 'Edital', icon: '📄', href: '/user/edital' },
    { id: 'planejamento', name: 'Planejamento', icon: '📅', href: '/user/planejamento' },
    { id: 'revisoes', name: 'Revisões', icon: '🔄', href: '/user/revisoes' },
    { id: 'historico', name: 'Histórico', icon: '🕐', href: '/user/historico' },
    { id: 'estatisticas', name: 'Estatísticas', icon: '📊', href: '/user/estatisticas' },
    { id: 'simulados', name: 'Simulados', icon: '📝', href: '/user/simulados' }
  ];

  const isActive = (href: string) => {
    if (href === '/user/dashboard') {
      return pathname === '/user/dashboard';
    }
    return pathname === href;
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 sm:w-72 lg:w-72 
        bg-slate-800/95 backdrop-blur-xl border-r border-slate-700/50 
        flex flex-col shadow-2xl transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="p-3 sm:p-4 lg:p-6 border-b border-slate-700/50">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-primary rounded-lg flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-sm sm:text-base lg:text-lg">QG</span>
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-white font-bold text-sm sm:text-base lg:text-lg truncate">Sistema de Gestão</h2>
              <p className="text-slate-400 text-xs sm:text-sm truncate">de Estudos</p>
            </div>
          </div>
        </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 sm:p-3 lg:p-4 space-y-1">
        {menuItems.map((item) => (
          <Link key={item.id} href={item.href}>
            <button
              onClick={() => onClose && onClose()}
              className={`w-full flex items-center space-x-2 sm:space-x-3 px-2 sm:px-3 lg:px-4 py-2 sm:py-2.5 lg:py-3 rounded-lg transition-all duration-200 ${
                isActive(item.href)
                  ? 'bg-primary text-white shadow-lg shadow-primary/40'
                  : 'text-slate-300 hover:bg-slate-700/60 hover:text-white'
              }`}
            >
              <span className="text-base sm:text-lg lg:text-xl shrink-0">{item.icon}</span>
              <span className="font-medium text-xs sm:text-sm lg:text-base truncate">{item.name}</span>
            </button>
          </Link>
        ))}
      </nav>

        {/* User Profile */}
        <div className="p-2 sm:p-3 lg:p-4 border-t border-slate-700/50">
          <div className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 rounded-lg bg-slate-700/60">
            <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-primary rounded-lg flex items-center justify-center shrink-0">
              <span className="text-xs sm:text-sm font-bold text-white">JS</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-semibold text-xs sm:text-sm truncate">João Silva</p>
              <p className="text-slate-400 text-xs truncate">joao@email.com</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
