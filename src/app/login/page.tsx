'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Logo } from '@/components/ui/Logo';
import Image from 'next/image';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // TODO: Implementar autenticação com Supabase
    console.log('Login:', { email, password });
    
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
        <div className="h-screen relative flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/bg-login2.png"
              alt="Background"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <div className="max-w-6xl w-full h-full grid lg:grid-cols-2 gap-8 items-stretch relative z-10">
        {/* Left Side - Form */}
        <div className="max-w-md w-full h-full flex flex-col justify-center space-y-6 mx-auto">
          {/* Header */}
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Logo size="md" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2  from-white via-gray-100 to-gray-300 bg-clip-text">
              Bem-vindo de volta
            </h2>
            <p className="text-gray-400">
              Entre na sua conta do QG da Aprovação
            </p>
          </div>

      {/* Form */}
      <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 shadow-2xl">
        <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          
          <Input
            label="Senha"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              className="h-4 w-4 text-primary focus:ring-primary border-gray-700 rounded bg-gray-800"
            />
            <label htmlFor="remember-me" className="ml-2 text-gray-300">
              Lembrar de mim
            </label>
          </div>

          <div>
            <a href="#" className="font-medium text-primary hover:text-red-400 transition-colors">
              Esqueceu a senha?
            </a>
          </div>
        </div>

        <div>
          <Button
            type="submit"
            size="lg"
            disabled={isLoading}
            className="w-full bg-linear-to-r from-primary to-red-600 hover:from-red-500 hover:to-primary text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl transform hover:scale-[1.02]"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Entrando...
              </div>
            ) : (
              'Entrar na Missão'
            )}
          </Button>
        </div>

        <div className="text-center">
          <p className="text-gray-400">
            Não tem uma conta?{' '}
            <Link 
              href="/cadastro" 
              className="font-medium text-primary hover:text-red-400 transition-colors duration-300 hover:underline"
            >
              Cadastre-se grátis
            </Link>
          </p>
        </div>
        </form>
      </div>
        </div>

        {/* Right Side - Image */}
        <div className="hidden lg:block h-full">
          <div className="relative group h-full">
            <Image
              src="/login.png"
              alt="QG da Aprovação - Sistema de Gestão de Estudos"
              fill
              className="object-cover rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-105"
              priority
            />
            {/* Overlay com gradiente */}
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent rounded-2xl"></div>
            
            {/* Texto sobreposto */}
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <div className="space-y-4">
                <h3 className="text-3xl font-bold leading-tight">
                  Sua <span className="text-primary">missão</span> começa aqui
                </h3>
                <p className="text-lg text-gray-200 leading-relaxed">
                  Junte-se a milhares de aprovados que transformaram seus estudos com o sistema mais avançado do mercado.
                </p>
                <div className="flex items-center space-x-4 text-sm text-gray-300">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                    <span>Repetição Espaçada</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                    <span>Análise de Desempenho</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Elemento decorativo */}
            <div className="absolute top-6 right-6 w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
