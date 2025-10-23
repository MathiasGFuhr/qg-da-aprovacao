import Image from 'next/image';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function Logo({ size = 'md', showText = true }: LogoProps) {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20'
  };

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl'
  };

  return (
    <div className="flex items-center space-x-4">
      <div className={`${sizeClasses[size]} relative rounded-lg overflow-hidden shadow-lg`}>
            <Image
              src="/logo2.png"
              alt="QG da Aprovação"
              fill
              className="object-contain"
              priority
              sizes="(max-width: 768px) 48px, (max-width: 1024px) 64px, 80px"
            />
      </div>
      {showText && (
        <div className="flex flex-col">
          <span className={`${textSizeClasses[size]} font-bold text-white tracking-tight`}>
            QG da Aprovação
          </span>
          <span className="text-sm text-gray-400 font-medium tracking-wide">
            Sistema de Gestão de Estudos
          </span>
        </div>
      )}
    </div>
  );
}
