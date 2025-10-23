/**
 * Tipos gerados automaticamente pelo Supabase
 * Este arquivo será atualizado quando executarmos a geração de tipos
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      concursos: {
        Row: {
          id: string
          nome: string
          orgao: string
          edital: string | null
          data_prova: string | null
          status: 'aberto' | 'fechado' | 'suspenso'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          nome: string
          orgao: string
          edital?: string | null
          data_prova?: string | null
          status?: 'aberto' | 'fechado' | 'suspenso'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          nome?: string
          orgao?: string
          edital?: string | null
          data_prova?: string | null
          status?: 'aberto' | 'fechado' | 'suspenso'
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      ciclos_estudo: {
        Row: {
          id: string
          user_id: string
          concurso_id: string
          nome: string
          descricao: string | null
          data_inicio: string
          data_fim: string | null
          status: 'ativo' | 'pausado' | 'finalizado'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          concurso_id: string
          nome: string
          descricao?: string | null
          data_inicio: string
          data_fim?: string | null
          status?: 'ativo' | 'pausado' | 'finalizado'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          concurso_id?: string
          nome?: string
          descricao?: string | null
          data_inicio?: string
          data_fim?: string | null
          status?: 'ativo' | 'pausado' | 'finalizado'
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ciclos_estudo_concurso_id_fkey"
            columns: ["concurso_id"]
            isOneToOne: false
            referencedRelation: "concursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ciclos_estudo_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
