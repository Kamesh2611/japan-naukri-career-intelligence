"use client";

import { useActionState } from "react";
import { signInAdmin } from "./actions";
import type { AdminSignInState } from "./types";

const initialState: AdminSignInState = {};

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const [state, action, pending] = useActionState(signInAdmin, initialState);

  return (
    <form action={action} className="admin-auth-card">
      {!configured && (
        <p className="admin-auth-notice" role="status">
          Admin sign-in is not configured yet. Add the Supabase URL, publishable
          key and authorized admin email to <code>.env.local</code>.
        </p>
      )}
      {state.error && <p className="admin-auth-error" role="alert">{state.error}</p>}
      <label htmlFor="admin-email">
        Admin email
        <input
          autoComplete="username"
          id="admin-email"
          name="email"
          placeholder="name@example.com"
          required
          type="email"
        />
      </label>
      <label htmlFor="admin-password">
        Password
        <input
          autoComplete="current-password"
          id="admin-password"
          name="password"
          required
          type="password"
        />
      </label>
      <button disabled={pending} type="submit">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
