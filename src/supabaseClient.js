import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zsoddxnwjbfgaswfimcc.supabase.co";
const supabaseAnonKey = "sb_publishable_t5EPYKKJSVneSUOwzFNGeQ_xT3ktuzPgit add .";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);