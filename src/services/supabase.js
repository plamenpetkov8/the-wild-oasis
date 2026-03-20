import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://nvutdaetgsltzhcmvwwk.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im52dXRkYWV0Z3NsdHpoY212d3drIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk0NDM1NDgsImV4cCI6MjA4NTAxOTU0OH0.LNEwsJodjtAw8_ARpxEPaqA3BHDMsQ0-yfWlk74kupI";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
