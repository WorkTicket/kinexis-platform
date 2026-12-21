"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { AuthNotice, AuthShell } from "@/components/auth/AuthShell";
import { safeNextPath } from "@/lib/auth/paths";
import { createSupabaseBrowserClient } from "@/lib/db/supabase-browser";

export function LoginForm({
  error: initialError,
  resetSuccess,
  nextPath,
}: {
  error?: string;
  resetSuccess: boolean;
  nextPath: string | null;
}) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const { error: signInError } = await createSupabaseBrowserClient().auth.signInWithPassword({ email, password });
    if (signInError) {
      setError(signInError.message === "Invalid login credentials" ? "The email or password is incorrect." : signInError.message);
      setLoading(false);
      return;
    }
    window.location.assign(safeNextPath(nextPath, "/app"));
  }

  return (
    <AuthShell eyebrow="Welcome back" title="Log in to Connect" description="Open your inbox, review missed calls, and keep customer conversations moving.">
      {initialError && <AuthNotice tone="error">{initialError}</AuthNotice>}
      {resetSuccess && <AuthNotice tone="success">Your password was updated. You can log in now.</AuthNotice>}
      {error && <AuthNotice tone="error">{error}</AuthNotice>}
      <form
        action="/login"
        method="post"
        onSubmit={submit}
        className="auth-form"
        toolname="login"
        tooldescription="Log in to KINEXIS Connect with an email address and password."
      >
        <div className="auth-field">
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            toolparamdescription="Account email address"
          />
        </div>
        <div className="auth-field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            toolparamdescription="Account password"
          />
        </div>
        <div className="auth-form__row"><Link href="/forgot-password">Forgot password?</Link></div>
        <button className="brand-button" type="submit" disabled={loading}>{loading ? "Logging in…" : "Log in"}</button>
      </form>
      <p className="auth-switch">New to Connect? <Link href="/signup">Create an account</Link></p>
    </AuthShell>
  );
}
