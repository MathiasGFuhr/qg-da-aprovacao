/**
 * Custom hook para gerenciar dados de concursos
 * Adere ao Contrato 1.2 (TanStack Query) e 2.1 (SoC)
 */

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getConcursos, getConcursoById, createConcurso } from '@/lib/supabase/concursos';
import type { IConcurso, TApiResponse } from '@/types/db';

export function useConcursosQuery() {
  return useQuery({
    queryKey: ['concursos'],
    queryFn: getConcursos,
  });
}

export function useConcursoQuery(id: string) {
  return useQuery({
    queryKey: ['concurso', id],
    queryFn: () => getConcursoById(id),
    enabled: !!id,
  });
}

export function useCreateConcurso() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (concurso: Omit<IConcurso, 'id' | 'created_at' | 'updated_at'>) => 
      createConcurso(concurso),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['concursos'] });
    },
  });
}
