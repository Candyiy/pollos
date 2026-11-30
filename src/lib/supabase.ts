import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Cliente de Supabase (opcional).
// Si no defines PUBLIC_SUPABASE_URL / PUBLIC_SUPABASE_ANON_KEY (por ejemplo en .env),
// `supabase` es null y la página usa el contenido de ejemplo incluido en el código.
const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null =
	supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;
