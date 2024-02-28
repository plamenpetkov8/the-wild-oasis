import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://yqsncpxtkffrguxtpyqi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlxc25jcHh0a2Zmcmd1eHRweXFpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MDc4MzU5NzEsImV4cCI6MjAyMzQxMTk3MX0.U2sxUnJMJkxf8jnvEtRC_q-hfccR6qczRlzMuNaxhdo";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
