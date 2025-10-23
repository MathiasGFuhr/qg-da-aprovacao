export function Header() {
  return (
    <header className="bg-black/90 backdrop-blur-md shadow-xl border-b border-primary/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-5">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-black rounded-lg flex items-center justify-center shadow-lg border border-primary/30">
                <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C13.1 2 14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C15.1 7 16 7.9 16 9V10H18C19.1 10 20 10.9 20 12V13H21C21.6 13 22 13.4 22 14V16C22 16.6 21.6 17 21 17H20V18C20 19.1 19.1 20 18 20H6C4.9 20 4 19.1 4 18V17H3C2.4 17 2 16.6 2 16V14C2 13.4 2.4 13 3 13H4V12C4 10.9 4.9 10 6 10H8V9C8 7.9 8.9 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2M12 4C11.4 4 11 4.4 11 5S11.4 6 12 6 13 5.6 13 5 12.6 4 12 4M9 8V10H7V8H9M17 8V10H15V8H17M8 12V14H6V12H8M18 12V14H16V12H18M7 15V17H5V15H7M19 15V17H17V15H19M9 18V20H7V18H9M17 18V20H15V18H17Z"/>
                </svg>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white tracking-tight">
                QG da Aprovação
              </span>
              <span className="text-sm text-gray-400 font-medium tracking-wide">
                Sistema de Gestão de Estudos
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex space-x-8">
            <a href="#recursos" className="text-gray-300 hover:text-white transition-colors duration-300 font-medium group relative">
              Recursos
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-red-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#precos" className="text-gray-300 hover:text-white transition-colors duration-300 font-medium group relative">
              Preços
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-red-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#depoimentos" className="text-gray-300 hover:text-white transition-colors duration-300 font-medium group relative">
              Depoimentos
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-red-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>

          <div className="flex items-center space-x-3">
            <a 
              href="/login"
              className="inline-flex items-center justify-center h-11 px-6 py-3 text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-300 font-medium rounded-md"
            >
              Entrar
            </a>
            <a 
              href="/cadastro"
              className="inline-flex items-center justify-center h-11 px-8 py-3 bg-primary hover:bg-red-600 text-white font-semibold transition-all duration-300 rounded-md"
            >
              Começar Grátis
            </a>
          </div>

          <button className="lg:hidden text-gray-300 hover:text-white transition-colors duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
