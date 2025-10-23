'use client';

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
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 flex flex-col bg-slate-800/60 backdrop-blur-xl">
          {/* Header */}
          <header className="bg-slate-800/80 backdrop-blur-xl border-b border-slate-700/50 px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                {showBackButton && (
                  <a href={backHref}>
                    <button className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 transition-colors">
                      <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                    </button>
                  </a>
                )}
                <div>
                  <h1 className="text-3xl font-bold text-white">{title}</h1>
                  {subtitle && <p className="text-gray-400 text-lg">{subtitle}</p>}
                </div>
              </div>
              <div className="flex items-center space-x-4">
                {/* Cronômetro sempre disponível */}
                <Timer />
                
                {/* Ícones de Ação Padrão */}
                <HeaderActions customActions={actions} />
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
