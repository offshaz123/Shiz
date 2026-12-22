import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/PasswordResetForms";

export const metadata: Metadata = { title: "Choose a new password", robots: { index: false } };

export default async function ResetPassword(props: PageProps<"/reset-password">) {
  const { t } = await props.searchParams;
  const token = typeof t === "string" ? t.slice(0, 64) : "";
  return (
    <div className="bg-surface px-4 py-16">
      <div className="mx-auto max-w-md rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <h1 className="font-display text-3xl font-bold">Choose a new password</h1>
        <p className="mt-1 mb-6 text-sm text-muted">You&apos;ll be logged in once it&apos;s saved.</p>
        <ResetPasswordForm token={token} />
      </div>
    </div>
  );
}
