import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

// Helper to match original createClient usage if needed, or just export directly
// The original used `const supabase = createClient()` inside components.
// Here we export a singleton instance usually, but if components expect a function:
export function createBrowserClient() {
    return supabase;
}
// Alias for compatibility
export { createBrowserClient as createClient };
