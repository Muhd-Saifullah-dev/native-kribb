import { createClient} from "@supabase/supabase-js"

const SupabaseUrl=process.env.EXPO_PUBLIC_SUPABASE_URL!
const SupabaseAnonKey=process.env.EXPO_PUBLIC_SUPABASE_KEY!

export const supabaseClient=createClient(SupabaseUrl,SupabaseAnonKey)


export function createClerkSupabaseClient(
  getToken: () => Promise<string | null>
) {
  return createClient(SupabaseUrl, SupabaseAnonKey, {
    async accessToken() {
      return getToken();
    },
  });
}