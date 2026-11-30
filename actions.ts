"use server";

import { redirect } from "next/navigation";
import { getAdminEmails, getSupabaseConfig, isAdminEmail } from "../../../lib/supabase/config";
import { createSupabaseServerClient } from "../../../lib/supabase/server";
import type { AdminSignInState } from "./types";

export async function signInAdmin(
  _previousState: AdminSignInState,
  formData: FormData,
): Promise<AdminSignInState> {
  const config = getSupabaseConfig();
  const adminEmails = getAdminEmails();
  if (!config || adminEmails.size === 0) {
    return {
      error: "Admin sign-in is not configured. Set the Supabase variables and ADMIN_EMAILS in .env.local.",
    };
  }

  const emailValue = formData.get("email");
  const passwordValue = formData.get("password");
  if (typeof emailValue !== "string" || typeof passwordValue !== "string") {
    return { error: "Enter a valid admin email and password." };
  }

  const email = emailValue.trim().toLowerCase();
  if (!email || !passwordValue || !isAdminEmail(email)) {
    return { error: "Email or password is incorrect." };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: passwordValue,
  });

  if (error || !isAdminEmail(data.user?.email)) {
    await supabase.auth.signOut();
    return { error: "Email or password is incorrect." };
  }

  redirect("/admin");
}

export async function signOutAdmin() {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error("Could not sign out of the admin workspace.");
  }

  redirect("/admin/login");
}
