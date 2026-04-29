import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Heart, MessageSquare, Eye, User } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const [favCount, inquiryCount] = await Promise.all([
    prisma.favorite.count({ where: { userId: session.user.id } }),
    prisma.inquiry.count({ where: { userId: session.user.id } }),
  ]);

  const recentInquiries = await prisma.inquiry.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 5,
    include: { property: { select: { title: true, slug: true } } },
  });

  const stats = [
    { icon: Heart, label: "Saved Properties", value: favCount, href: "/dashboard/saved", color: "text-red-500 bg-red-50" },
    { icon: MessageSquare, label: "My Inquiries", value: inquiryCount, href: "/dashboard/inquiries", color: "text-[var(--royal)] bg-[var(--sky)]" },
    { icon: Eye, label: "Profile Views", value: 0, href: "/dashboard/settings", color: "text-amber-600 bg-amber-50" },
    { icon: User, label: "Account Status", value: "Active", href: "/dashboard/settings", color: "text-emerald-600 bg-emerald-50" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="card-elevated p-5 flex items-center gap-4">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--navy)]">{stat.value}</p>
              <p className="text-xs text-[var(--gray-500)]">{stat.label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-6 shadow-[var(--shadow-sm)]">
        <h2 className="font-bold text-[var(--navy)] mb-4">Recent Inquiries</h2>
        {recentInquiries.length === 0 ? (
          <p className="text-sm text-[var(--gray-400)] py-4 text-center">
            No inquiries yet.{" "}
            <Link href="/buy" className="text-[var(--royal)] hover:underline">Browse properties</Link>
          </p>
        ) : (
          <div className="space-y-3">
            {recentInquiries.map((inq) => (
              <div key={inq.id} className="flex items-center justify-between p-3 bg-[var(--surface)] rounded-[var(--radius)] text-sm">
                <div>
                  <Link href={`/properties/${inq.property.slug}`} className="font-medium text-[var(--navy)] hover:text-[var(--royal)]">
                    {inq.property.title}
                  </Link>
                  <p className="text-xs text-[var(--gray-400)] mt-0.5">
                    {new Date(inq.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  inq.status === "OPEN" ? "bg-blue-50 text-blue-600" :
                  inq.status === "RESOLVED" ? "bg-green-50 text-green-600" :
                  "bg-gray-100 text-gray-500"
                }`}>
                  {inq.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
