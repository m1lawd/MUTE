import { createClient } from "@supabase/supabase-js";

// این دو مقدار عمومی هستند. هرگز کلید secret یا service_role را اینجا نگذار
export const supabase = createClient(
  "https://dydceujquzwqujklyysa.supabase.co",
  "sb_publishable_9UPvYpIOzvzf-TOBfyaBWQ_VotQwl9m",
);
