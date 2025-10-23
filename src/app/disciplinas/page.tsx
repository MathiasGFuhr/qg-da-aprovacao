'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DisciplinasRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/user/disciplinas');
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto mb-4"></div>
        <p className="text-white">Redirecionando...</p>
      </div>
    </div>
  );
}