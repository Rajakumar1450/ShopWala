import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://bikgnmiysscsdnsgavrm.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpa2dubWl5c3Njc2Ruc2dhdnJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxMDE0NzIsImV4cCI6MjA3NzY3NzQ3Mn0.QrE5oRCdZI-h6mZiXT22VwFWZwrNkvCDhHjxxbePG0k";
export const supabase = createClient(supabaseUrl, supabaseKey);
