import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/PasswordResetForms";

export const metadata: Metadata = { title: "Forgot password", robots: { index: false } };

export default function ForgotPassword() {
  return (
    <div className="bg-surface px-4 py-16">
      <div className="mx-auto max-w-md rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <h1 className="font-display text-3xl font-bold">Forgot your password?</h1>
        <p className="mt-1 mb-6 text-sm text-muted">We&apos;ll email you a link to choose a new one.</p>
        <ForgotPasswordForm />
      </div>
    </div>
  );
}
