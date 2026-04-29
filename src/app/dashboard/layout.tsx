import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { Heart, MessageSquare, Settings, LayoutDashboard } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/saved", label: "Saved Properties", icon: Heart },
  { href: "/dashboard/inquiries", label: "My Inquiries", icon: MessageSquare },
  { href: "/dashboard/settings", label: "Profile Settings", icon: Settings },
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      <div className="gradient-primary text-white py-10">
        <div className="container-custom">
          <h1 className="text-2xl font-bold">My Dashboard</h1>
          <p className="text-white/70 text-sm mt-1">
            Welcome back, {session.user.name?.split(" ")[0]}
          </p>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="lg:w-56 shrink-0">
            <nav className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-2 shadow-[var(--shadow-sm)]">
              {navItems.map(({ href, label, icon: Icon }) => (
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

          {/* Content */}
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}
