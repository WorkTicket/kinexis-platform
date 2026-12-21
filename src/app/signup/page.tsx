"use client";
import Link from "next/link";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { AuthNotice, AuthShell } from "@/components/auth/AuthShell";
import { createSupabaseBrowserClient } from "@/lib/db/supabase-browser";

export default function SignupPage() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const name = String(form.get("name") ?? "");
    const business = String(form.get("organization") ?? "");
    const supabase = createSupabaseBrowserClient();
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name, business_name: business },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/onboarding`,
      },
    });
    if (signUpError) { setError(signUpError.message); setLoading(false); return; }
    if (data.session) {
      window.location.assign("/onboarding");
      return;
    }
    setSuccess(true);
    setLoading(false);
  }

  return (
    <AuthShell eyebrow="Get started" title="Turn missed calls into conversations" description="Create your account, choose a plan, and connect your business phone.">
      {success ? (
        <div className="auth-success">
          <Image src="/assets/connect/onboarding/verify-email.svg" alt="Email verification sent" width={480} height={360} />
          <AuthNotice tone="success"><strong>Check your email.</strong><br />Use the verification link we sent to finish setting up your business.</AuthNotice>
        </div>
      ) : (
        <>
          {error && <AuthNotice tone="error">{error}</AuthNotice>}
          <form
            action="/signup"
            method="post"
            onSubmit={submit}
            className="auth-form"
            toolname="signup"
            tooldescription="Create a KINEXIS Connect account with a name, business, email, and password."
          >
            <div className="auth-field">
              <label htmlFor="signup-name">Full name</label>
              <input id="signup-name" name="name" autoComplete="name" required toolparamdescription="Account holder full name" />
            </div>
            <div className="auth-field">
              <label htmlFor="signup-organization">Business name</label>
              <input id="signup-organization" name="organization" autoComplete="organization" required toolparamdescription="Business name" />
            </div>
            <div className="auth-field">
              <label htmlFor="signup-email">Email address</label>
              <input id="signup-email" name="email" type="email" autoComplete="email" required toolparamdescription="Account email address" />
            </div>
            <div className="auth-field">
              <label htmlFor="signup-password">Password</label>
              <input id="signup-password" name="password" type="password" autoComplete="new-password" minLength={8} required toolparamdescription="New account password, at least 8 characters" />
              <span className="field-hint">Use at least 8 characters.</span>
            </div>
            <button className="brand-button" type="submit" disabled={loading}>{loading ? "Creating account…" : "Create account"}</button>
          </form>
          <p className="auth-legal">By continuing, you agree to the <Link href="/terms">Terms</Link>, <Link href="/privacy">Privacy Policy</Link>, and <Link href="/sms-policy">SMS Policy</Link>.</p>
        </>
      )}
      <p className="auth-switch">Already have an account? <Link href="/login">Log in</Link></p>
    </AuthShell>
  );
}
