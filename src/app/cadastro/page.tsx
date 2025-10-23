'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function CadastroPage() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    password: '',
    confirmPassword: '',
    aceiteTermos: false
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // TODO: Implementar cadastro com Supabase
    console.log('Cadastro:', formData);
    
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-black rounded-lg flex items-center justify-center shadow-lg border border-primary/30">
                <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C13.1 2 14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C15.1 7 16 7.9 16 9V10H18C19.1 10 20 10.9 20 12V13H21C21.6 13 22 13.4 22 14V16C22 16.6 21.6 17 21 17H20V18C20 19.1 19.1 20 18 20H6C4.9 20 4 19.1 4 18V17H3C2.4 17 2 16.6 2 16V14C2 13.4 2.4 13 3 13H4V12C4 10.9 4.9 10 6 10H8V9C8 7.9 8.9 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2M12 4C11.4 4 11 4.4 11 5S11.4 6 12 6 13 5.6 13 5 12.6 4 12 4M9 8V10H7V8H9M17 8V10H15V8H17M8 12V14H6V12H8M18 12V14H16V12H18M7 15V17H5V15H7M19 15V17H17V15H19M9 18V20H7V18H9M17 18V20H15V18H17Z"/>
                </svg>
              </div>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">
            Crie sua conta
          </h2>
          <p className="text-gray-400">
            Comece sua jornada rumo à aprovação
          </p>
        </div>

        {/* Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="nome" className="block text-sm font-medium text-gray-300 mb-2">
                Nome completo
              </label>
              <input
                id="nome"
                name="nome"
                type="text"
                autoComplete="name"
                required
                value={formData.nome}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Seu nome completo"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="seu@email.com"
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Senha
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
            
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
                Confirmar senha
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex items-center">
            <input
              id="aceiteTermos"
              name="aceiteTermos"
              type="checkbox"
              required
              checked={formData.aceiteTermos}
              onChange={handleChange}
              className="h-4 w-4 text-primary focus:ring-primary border-gray-700 rounded bg-gray-800"
            />
            <label htmlFor="aceiteTermos" className="ml-2 block text-sm text-gray-300">
              Eu aceito os{' '}
              <a href="#" className="text-primary hover:text-red-400 transition-colors">
                Termos de Uso
              </a>{' '}
              e{' '}
              <a href="#" className="text-primary hover:text-red-400 transition-colors">
                Política de Privacidade
              </a>
            </label>
          </div>

          <div>
            <Button
              type="submit"
              size="lg"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-red-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Criando conta...' : 'Criar conta grátis'}
            </Button>
          </div>

          <div className="text-center">
            <p className="text-gray-400">
              Já tem uma conta?{' '}
              <Link href="/login" className="font-medium text-primary hover:text-red-400 transition-colors">
                Faça login
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
