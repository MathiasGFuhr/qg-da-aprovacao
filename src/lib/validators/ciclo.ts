/**
 * Validadores Zod para Ciclos de Estudo
 * Adere ao Contrato 1.2 (React Hook Form + Zod) e 2.1 (SoC)
 */

import { z } from 'zod';

export const cicloEstudoSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório').max(100, 'Nome muito longo'),
  descricao: z.string().max(500, 'Descrição muito longa').optional(),
  data_inicio: z.string().min(1, 'Data de início é obrigatória'),
  data_fim: z.string().optional(),
  status: z.enum(['ativo', 'pausado', 'finalizado']).default('ativo'),
  concurso_id: z.string().min(1, 'Concurso é obrigatório'),
});

export const sessaoEstudoSchema = z.object({
  topico_id: z.string().min(1, 'Tópico é obrigatório'),
  data_sessao: z.string().min(1, 'Data da sessão é obrigatória'),
  duracao_minutos: z.number().min(1, 'Duração deve ser maior que 0').max(480, 'Duração máxima de 8 horas'),
  nivel_dificuldade: z.number().min(1).max(5),
  notas: z.string().max(1000, 'Notas muito longas').optional(),
});

export const revisaoSchema = z.object({
  sessao_id: z.string().min(1, 'Sessão é obrigatória'),
  data_revisao: z.string().min(1, 'Data da revisão é obrigatória'),
  proxima_revisao: z.string().min(1, 'Próxima revisão é obrigatória'),
  nivel_lembranca: z.number().min(1).max(5),
  observacoes: z.string().max(500, 'Observações muito longas').optional(),
});

export type TCicloEstudoForm = z.infer<typeof cicloEstudoSchema>;
export type TSessaoEstudoForm = z.infer<typeof sessaoEstudoSchema>;
export type TRevisaoForm = z.infer<typeof revisaoSchema>;
