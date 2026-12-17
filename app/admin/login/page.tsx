import { adminConfigured } from "@/lib/admin-auth";
import { LoginForm } from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-5">
      <div className="w-full max-w-sm">
        <p className="text-xl font-light tracking-[0.35em] uppercase">BRICS</p>
        <h1 className="mt-6 text-3xl">Admin panel</h1>
        {adminConfigured() ? (
          <LoginForm />
        ) : (
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Giriş hələ qurulmayıb. Vercel-də ADMIN_USERNAME, ADMIN_PASSWORD və ADMIN_SESSION_SECRET dəyişənlərini əlavə
            edin və saytı yenidən yayımlayın.
          </p>
        )}
      </div>
    </main>
  );
}
