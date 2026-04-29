import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { LayoutDashboard, Building2, Users, MessageSquare, Settings, BarChart3, Shield } from "lucide-react";

const adminNav = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/properties", label: "Properties", icon: Building2 },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/settings", label: "Site Settings", icon: Settings },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session?.user) redirect("/login");
  if ((session.user as { role?: string }).role !== "ADMIN") redirect("/dashboard");

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      <div className="bg-[var(--navy-dark)] text-white py-4 px-6 flex items-center gap-3">
        <Shield className="w-5 h-5 text-[var(--royal-light)]" />
        <span className="font-bold">Admin Panel</span>
        <span className="text-white/40 mx-2">·</span>
        <span className="text-white/60 text-sm">OptimaHomes</span>
      </div>

      <div className="container-custom py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="lg:w-56 shrink-0">
            <nav className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-2 shadow-[var(--shadow-sm)] sticky top-6">
              {adminNav.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-3 px-4 py-3 rounded-[var(--radius)] text-sm font-medium text-[var(--gray-700)] hover:bg-[var(--sky)] hover:text-[var(--royal)] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              ))}
            </nav>
          </aside>

          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
