import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { isAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Staff login", robots: { index: false, follow: false } };

// The admin's own login page (customers log in at /login).
export default async function AdminLogin() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="bg-surface px-4 py-16">
      <div className="mx-auto max-w-md rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <h1 className="font-display text-3xl font-bold">Staff login</h1>
        <p className="mt-1 mb-6 text-sm text-muted">PlatedUp admin. Password, then the code from your authenticator app.</p>
        <AdminLoginForm />
      </div>
    </div>
  );
}
