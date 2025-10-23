'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Sidebar } from './Sidebar';
import { Timer } from '../ui/Timer';
import { HeaderActions } from '../ui/HeaderActions';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  backHref?: string;
  actions?: React.ReactNode;
}

export function Layout({ 
  children, 
  title, 
  subtitle, 
  showBackButton = false, 
  backHref = '/dashboard',
  actions 
}: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen bg-gray-900">
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/bg-login2.png"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gray-900/80"></div>
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main Content */}
        <div className="flex-1 flex flex-col bg-slate-800/60 backdrop-blur-xl min-w-0 lg:ml-0">
          {/* Header */}
          <header className="bg-slate-800/80 backdrop-blur-xl border-b border-slate-700/50 px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 sm:space-x-6 min-w-0 flex-1">
                {/* Mobile Menu Button */}
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="lg:hidden p-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 transition-colors shrink-0 z-50"
                  title="Abrir Menu"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>

                {showBackButton && (
                  <a href={backHref}>
                    <button className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 transition-colors">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                    </button>
                  </a>
                )}
                <div className="min-w-0 flex-1">
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white truncate">{title}</h1>
                  {subtitle && <p className="text-gray-400 text-sm sm:text-base lg:text-lg truncate">{subtitle}</p>}
                </div>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-4 shrink-0">
                {/* Cronômetro sempre disponível */}
                <Timer />
                
                {/* Ícones de Ação Padrão */}
                <HeaderActions customActions={actions} />
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
