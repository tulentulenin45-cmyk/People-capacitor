import { createClient } from '@supabase/supabase-js';

// Bundle Supabase into the APK so startup does not depend on a public CDN.
window.supabase = { createClient };
