import { checkAuth } from "@/lib/api/auth.functions";
import { AdminLoginForm } from "./AdminLoginForm";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { authenticated } = await checkAuth();

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
          <h1 className="mb-2 font-serif text-2xl font-semibold">Admin Login</h1>
          <p className="mb-6 text-sm text-gray-500">Enter the admin password to continue.</p>
          <AdminLoginForm />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
