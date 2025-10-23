'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { PageTransition } from '@/components/ui/PageTransition';
import { Logo } from '@/components/ui/Logo';
import Image from 'next/image';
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
        {/* Left Side - Image */}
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
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl"></div>
            
            {/* Texto sobreposto */}
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <div className="space-y-4">
                <h3 className="text-3xl font-bold leading-tight">
                  Comece sua <span className="text-primary">jornada</span> hoje
                </h3>
                <p className="text-lg text-gray-200 leading-relaxed">
                  Transforme seus estudos com a tecnologia mais avançada para concursos policiais.
                </p>
                <div className="flex items-center space-x-4 text-sm text-gray-300">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                    <span>1 mês grátis</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                    <span>Sem compromisso</span>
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

        {/* Right Side - Form */}
        <div className="max-w-md w-full h-full flex flex-col justify-center space-y-6 mx-auto">
          {/* Header */}
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Logo size="md" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
              Junte-se à Missão
            </h2>
            <p className="text-gray-400">
              Comece sua jornada rumo à aprovação
            </p>
          </div>

      {/* Form */}
      <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 shadow-2xl">
        <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-3">
          <Input
            label="Nome completo"
            type="text"
            placeholder="Seu nome completo"
            value={formData.nome}
            onChange={handleChange}
            name="nome"
            required
          />
          
          <Input
            label="Email"
            type="email"
            placeholder="seu@email.com"
            value={formData.email}
            onChange={handleChange}
            name="email"
            required
          />
          
          <Input
            label="Senha"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            name="password"
            required
          />
          
          <Input
            label="Confirmar senha"
            type="password"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={handleChange}
            name="confirmPassword"
            required
          />
        </div>

        <div className="flex items-center text-sm">
          <input
            id="aceiteTermos"
            name="aceiteTermos"
            type="checkbox"
            required
            checked={formData.aceiteTermos}
            onChange={handleChange}
            className="h-4 w-4 text-primary focus:ring-primary border-gray-700 rounded bg-gray-800"
          />
          <label htmlFor="aceiteTermos" className="ml-2 text-gray-300">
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
            className="w-full bg-gradient-to-r from-primary to-red-600 hover:from-red-500 hover:to-primary text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl transform hover:scale-[1.02]"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Criando conta...
              </div>
            ) : (
              'Iniciar Missão Grátis'
            )}
          </Button>
        </div>

        <div className="text-center">
          <p className="text-gray-400">
            Já tem uma conta?{' '}
            <Link 
              href="/login" 
              className="font-medium text-primary hover:text-red-400 transition-colors duration-300 hover:underline"
            >
              Faça login
            </Link>
          </p>
        </div>
        </form>
      </div>
        </div>
      </div>
    </div>
  );
}
