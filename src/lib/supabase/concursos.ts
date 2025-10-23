/**
 * Funções de acesso a dados para Concursos
 * Adere ao Contrato 2.1 (SoC) - ÚNICO LUGAR para Supabase Client
 */

import { createClient } from './server';
import type { IConcurso, TApiResponse } from '@/types/db';

export async function getConcursos(): Promise<TApiResponse<IConcurso[]>> {
  try {
    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from('concursos')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    return { 
      data: null, 
      error: error instanceof Error ? error.message : 'Erro desconhecido' 
    };
  }
}

export async function getConcursoById(id: string): Promise<TApiResponse<IConcurso>> {
  try {
    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from('concursos')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    return { 
      data: null, 
      error: error instanceof Error ? error.message : 'Erro desconhecido' 
    };
  }
}

export async function createConcurso(concurso: Omit<IConcurso, 'id' | 'created_at' | 'updated_at'>): Promise<TApiResponse<IConcurso>> {
  try {
    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from('concursos')
      .insert(concurso)
      .select()
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    return { 
      data: null, 
      error: error instanceof Error ? error.message : 'Erro desconhecido' 
    };
  }
}
