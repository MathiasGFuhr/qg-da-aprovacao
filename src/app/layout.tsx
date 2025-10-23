/**
 * Layout raiz da aplicação
 * Adere ao Contrato 1.2 (App Router) e 2.1 (SoC)
 */

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'QG da Aprovação - Gestão de Estudos',
  description: 'Sistema de gestão de estudos para concursos policiais com repetição espaçada',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          {children}
        </div>
      </body>
    </html>
  );
}