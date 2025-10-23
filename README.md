# QG da Aprovação - Sistema de Gestão de Estudos

Sistema SaaS para gestão de estudos de concursos policiais com foco em ciclos de estudo, gestão de revisão (repetição espaçada) e análise de desempenho por tópico.

## 🚀 Stack Tecnológica

- **Framework**: Next.js 15 (App Router)
- **Linguagem**: TypeScript (strict mode)
- **Backend**: Supabase (PostgreSQL + Auth)
- **Estilo**: Tailwind CSS
- **Estado**: TanStack Query v5
- **Formulários**: React Hook Form + Zod
- **Componentes**: Radix UI Primitives
- **Datas**: date-fns

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router (Server Components)
├── components/
│   ├── ui/                 # Componentes "burros" (Button, Input, Card)
│   └── modules/            # Componentes "inteligentes" (FormularioCiclo)
├── lib/
│   ├── supabase/          # ÚNICO lugar para Supabase Client
│   └── validators/         # Schemas Zod
├── hooks/                  # Custom hooks (useCicloQuery)
└── types/                  # Tipos TypeScript
```

## 🛠️ Configuração

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Configurar variáveis de ambiente**:
   ```bash
   cp env.example .env.local
   # Editar .env.local com suas credenciais do Supabase
   ```

3. **Executar em desenvolvimento**:
   ```bash
   npm run dev
   ```

## 🏗️ Arquitetura

### Princípios Fundamentais

1. **Separação de Preocupações (SoC)**
   - `/components/ui`: Componentes burros (apenas props)
   - `/components/modules`: Componentes inteligentes (hooks)
   - `/lib/supabase`: Único lugar para Supabase Client
   - `/lib/validators`: Schemas Zod reutilizáveis
   - `/hooks`: Custom hooks para TanStack Query

2. **Fluxo de Dados**
   - **Leitura (Server)**: Página → `import { getAlgo }` → `await getAlgo()`
   - **Leitura (Client)**: Componente → `useAlgoQuery()` → `{ data, isLoading }`
   - **Escrita**: Componente → `useCreateAlgo()` → `mutate(data)`

3. **Tratamento de Erros**
   - Todas as funções de `/lib/supabase` retornam `{ data, error }`
   - Nunca fazer `throw` dentro dessas funções
   - Tratar `isLoading`, `isError` e `error` em todos os hooks

## 🎯 Funcionalidades

- ✅ **Ciclos de Estudo**: Criação e gestão de ciclos
- ✅ **Gestão de Revisão**: Repetição espaçada
- ✅ **Análise de Desempenho**: Por tópico
- ✅ **Autenticação**: Integrada com Supabase
- ✅ **Interface Responsiva**: Tailwind CSS

## 📝 Nota de Arquitetura

Este código adere ao Contrato de Projeto estabelecido, implementando:
- **Contrato 1.2**: Stack mandatória (Next.js 15, TypeScript, Supabase, Tailwind)
- **Contrato 2.1**: Separação de Preocupações absoluta
- **Contrato 2.2**: Fluxo de dados não-negociável
- **Contrato 2.3**: Tratamento de erros com tolerância zero