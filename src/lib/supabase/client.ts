/**
 * Cliente Supabase para componentes do cliente
 * Adere ao Contrato 1.2 (Supabase SSR) e 2.1 (SoC)
 */

import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@/types/database';

export const createClient = () => {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
};
