import { LoginForm } from "./login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; reset?: string; next?: string }>;
}) {
  const params = await searchParams;
  return (
    <LoginForm
      error={params.error}
      resetSuccess={params.reset === "success"}
      nextPath={params.next ?? null}
    />
  );
}
