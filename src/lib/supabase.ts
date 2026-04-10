import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://saeypcrhkymuieiqkiuf.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNhZXlwY3Joa3ltdWllaXFraXVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU4NDIzMzUsImV4cCI6MjA5MTQxODMzNX0.pHTg-J7NfK5P19EhjNPXZbRaRgDCK-e3CzttteeSg3I";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);