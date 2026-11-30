import "server-only";

import { createSupabaseServerClient } from "./supabase/server";
import { getAdminEmails, getSupabaseConfig, isAdminEmail } from "./supabase/config";

export async function getCurrentAdmin() {
  if (!getSupabaseConfig() || getAdminEmails().size === 0) return null;

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error) return null;

  const email = data?.claims?.email;
  if (typeof email !== "string" || !isAdminEmail(email)) return null;

  return { email };
}
