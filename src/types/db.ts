/**
 * Tipos do banco de dados - Contrato de tipos base
 * Adere ao Contrato 1.2 (Tipagem Estrita) e 2.1 (SoC)
 */

export interface IUser {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface IConcurso {
  id: string;
  nome: string;
  orgao: string;
  edital: string | null;
  data_prova: string | null;
  status: 'aberto' | 'fechado' | 'suspenso';
  created_at: string;
  updated_at: string;
}

export interface ICicloEstudo {
  id: string;
  user_id: string;
  concurso_id: string;
  nome: string;
  descricao: string | null;
  data_inicio: string;
  data_fim: string | null;
  status: 'ativo' | 'pausado' | 'finalizado';
  created_at: string;
  updated_at: string;
}

export interface ITopico {
  id: string;
  nome: string;
  descricao: string | null;
  ordem: number;
  created_at: string;
  updated_at: string;
}

export interface ISessaoEstudo {
  id: string;
  ciclo_id: string;
  topico_id: string;
  data_sessao: string;
  duracao_minutos: number;
  nivel_dificuldade: 1 | 2 | 3 | 4 | 5;
  notas: string | null;
  created_at: string;
  updated_at: string;
}

export interface IRevisao {
  id: string;
  sessao_id: string;
  data_revisao: string;
  proxima_revisao: string;
  nivel_lembranca: 1 | 2 | 3 | 4 | 5;
  observacoes: string | null;
  created_at: string;
  updated_at: string;
}

// Tipos para respostas da API
export type TApiResponse<T> = {
  data: T | null;
  error: string | null;
};

// Tipos para filtros e paginação
export interface IFiltrosCiclo {
  status?: ICicloEstudo['status'];
  concurso_id?: string;
  data_inicio?: string;
  data_fim?: string;
}

export interface IPaginacao {
  page: number;
  limit: number;
  total?: number;
}
