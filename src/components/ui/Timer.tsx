'use client';

import React, { useState, useEffect } from 'react';

interface TimerProps {
  className?: string;
}

export function Timer({ className = '' }: TimerProps) {
  const [showTimer, setShowTimer] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);

  // Funções do Timer
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = () => setIsRunning(true);
  const stopTimer = () => setIsRunning(false);
  const resetTimer = () => {
    setTime(0);
    setIsRunning(false);
  };

  // Efeito para o timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <>
      {/* Botão do Timer no Header */}
      <button
        onClick={() => setShowTimer(true)}
        className={`p-2 sm:p-3 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 transition-colors ${className}`}
        title="Abrir Cronômetro"
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>

      {/* Modal do Timer */}
      {showTimer && (
        <div className="timer-modal bg-black/70 backdrop-blur-md p-2 sm:p-4">
          <div className="timer-content bg-linear-to-br from-slate-900 to-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-sm sm:max-w-lg p-4 sm:p-6 lg:p-8 relative border border-slate-700/50 overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-teal-500/10 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/10 rounded-full filter blur-3xl opacity-20 animate-pulse delay-200"></div>

            {/* Close Button */}
            <button
              onClick={() => setShowTimer(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors z-10"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header do Timer */}
            <div className="text-center mb-6 sm:mb-8 relative z-10">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-2 flex items-center justify-center">
                Cronômetro
                <span className="relative flex h-2 w-2 sm:h-3 sm:w-3 ml-2 sm:ml-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 sm:h-3 sm:w-3 bg-teal-500"></span>
                </span>
              </h2>
              <p className="text-gray-400 text-sm sm:text-base lg:text-lg">Contabilize seu tempo de estudo</p>
            </div>

            {/* Timer Display */}
            <div className="bg-slate-800/70 backdrop-blur-lg rounded-xl p-4 sm:p-6 mb-6 sm:mb-8 border border-slate-700/50 shadow-lg relative z-10">
              <div className="text-center mb-4">
                <p className="text-teal-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2">
                  {isRunning ? 'CRONÔMETRO ATIVO' : 'PAUSADO'}
                </p>
                <div className="text-4xl sm:text-5xl lg:text-7xl font-mono text-white tracking-wider">
                  {formatTime(time)}
                </div>
              </div>
            </div>

            {/* Botões de Controle */}
            <div className="flex justify-center space-x-4 sm:space-x-6 mb-6 sm:mb-8 relative z-10">
              <button
                onClick={isRunning ? stopTimer : startTimer}
                className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg 
                  ${isRunning 
                    ? 'bg-red-600 hover:bg-red-700 shadow-red-500/30' 
                    : 'bg-teal-500 hover:bg-teal-600 shadow-teal-500/30'
                  }`}
              >
                {isRunning ? (
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                  </svg>
                ) : (
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                )}
              </button>
              
              <button
                onClick={resetTimer}
                className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gray-700 hover:bg-gray-600 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg shadow-gray-600/30"
              >
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 6h12v12H6V6z"/>
                </svg>
              </button>
            </div>

            {/* Estatísticas Rápidas */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center relative z-10">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-slate-700/50">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-white">{formatTime(time).substring(0, 2)}</p>
                <p className="text-gray-400 text-xs sm:text-sm">Horas</p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-slate-700/50">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-white">{formatTime(time).substring(3, 5)}</p>
                <p className="text-gray-400 text-xs sm:text-sm">Minutos</p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-slate-700/50">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-white">{formatTime(time).substring(6, 8)}</p>
                <p className="text-gray-400 text-xs sm:text-sm">Segundos</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
