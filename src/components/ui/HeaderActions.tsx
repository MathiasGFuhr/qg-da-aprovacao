'use client';

import Link from 'next/link';

interface HeaderActionsProps {
  showTimer?: boolean;
  showHelp?: boolean;
  showNotifications?: boolean;
  showDarkMode?: boolean;
  showProfile?: boolean;
  customActions?: React.ReactNode;
}

export function HeaderActions({
  showTimer = true,
  showHelp = true,
  showNotifications = true,
  showDarkMode = true,
  showProfile = true,
  customActions
}: HeaderActionsProps) {
  return (
    <div className="flex items-center space-x-4">
      {/* Cronômetro */}
      {showTimer && (
        <button className="p-3 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 transition-colors" title="Cronômetro">
          <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
      )}

      {/* Ajuda */}
      {showHelp && (
        <button className="p-3 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 transition-colors" title="Ajuda">
          <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
      )}

      {/* Notificações */}
      {showNotifications && (
        <button className="p-3 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 transition-colors relative" title="Notificações">
          <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" />
          </svg>
          {/* Badge de notificação */}
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
        </button>
      )}

      {/* Modo Escuro */}
      {showDarkMode && (
        <button className="p-3 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 transition-colors" title="Modo Escuro">
          <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        </button>
      )}

      {/* Perfil */}
      {showProfile && (
        <Link href="/user/perfil">
          <button className="p-3 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 transition-colors" title="Perfil">
            <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
        </Link>
      )}

      {/* Ações customizadas */}
      {customActions && (
        <div className="flex items-center space-x-4">
          {customActions}
        </div>
      )}
    </div>
  );
}
