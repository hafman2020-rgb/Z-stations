/* ============================================================
   StudyHub OS — Supabase connection config
   This is the ONLY file you need to edit to connect the app
   to your database.

   1. Go to supabase.com/dashboard → your project
   2. Project Settings → API
   3. Copy the "anon" "public" key (NOT the service_role key)
   4. Paste it below where it says PASTE_YOUR_ANON_KEY_HERE
   ============================================================ */

const SUPABASE_URL = "https://sntadvhsxdcmhllustdh.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_wbfGkl6Qik0Xr0kMHD019A_BXLgzcyQ";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
