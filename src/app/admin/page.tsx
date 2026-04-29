import { prisma } from "@/lib/prisma";
import { Building2, Users, MessageSquare, Eye, TrendingUp, AlertCircle } from "lucide-react";

async function getAdminStats() {
  try {
    const [
      totalProperties,
      availableProperties,
      totalUsers,
      totalInquiries,
      openInquiries,
      featuredCount,
    ] = await Promise.all([
      prisma.property.count(),
      prisma.property.count({ where: { status: "AVAILABLE" } }),
      prisma.user.count(),
      prisma.inquiry.count(),
      prisma.inquiry.count({ where: { status: "OPEN" } }),
      prisma.property.count({ where: { featured: true } }),
    ]);

    const recentProperties = await prisma.property.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: { id: true, title: true, city: true, price: true, listingType: true, status: true, createdAt: true },
    });

    const recentInquiries = await prisma.inquiry.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { property: { select: { title: true } } },
    });

    return {
      totalProperties, availableProperties, totalUsers, totalInquiries,
      openInquiries, featuredCount, recentProperties, recentInquiries,
    };
  } catch {
    return null;
  }
}

export default async function AdminDashboard() {
  const stats = await getAdminStats();

  const cards = [
    { icon: Building2, label: "Total Properties", value: stats?.totalProperties ?? 0, sub: `${stats?.availableProperties ?? 0} available`, color: "bg-[var(--sky)] text-[var(--royal)]" },
    { icon: Users, label: "Total Users", value: stats?.totalUsers ?? 0, sub: "Registered accounts", color: "bg-green-50 text-green-600" },
    { icon: MessageSquare, label: "Inquiries", value: stats?.totalInquiries ?? 0, sub: `${stats?.openInquiries ?? 0} open`, color: "bg-amber-50 text-amber-600" },
    { icon: TrendingUp, label: "Featured", value: stats?.featuredCount ?? 0, sub: "Premium listings", color: "bg-purple-50 text-purple-600" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--navy)]">Admin Overview</h1>
        <p className="text-sm text-[var(--gray-500)] mt-1">Platform metrics at a glance</p>
      </div>

      {/* Alert for open inquiries */}
      {(stats?.openInquiries ?? 0) > 0 && (
        <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-[var(--radius-lg)] px-4 py-3 text-sm text-amber-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          You have {stats?.openInquiries} open inquiries that need attention.
        </div>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-5 shadow-[var(--shadow-sm)]">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${card.color}`}>
              <card.icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-[var(--navy)]">{card.value}</p>
            <p className="text-sm font-medium text-[var(--gray-700)]">{card.label}</p>
            <p className="text-xs text-[var(--gray-400)] mt-0.5">{card.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Properties */}
        <div className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-5 shadow-[var(--shadow-sm)]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[var(--navy)]">Recent Properties</h3>
            <a href="/admin/properties" className="text-xs text-[var(--royal)] hover:underline">View all</a>
          </div>
          <div className="space-y-3">
            {(stats?.recentProperties ?? []).map((p) => (
              <div key={p.id} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-[var(--navy)] truncate max-w-48">{p.title}</p>
                  <p className="text-xs text-[var(--gray-400)]">{p.city}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${p.listingType === "SALE" ? "bg-[var(--sky)] text-[var(--royal)]" : "bg-green-50 text-green-600"}`}>
                  {p.listingType}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Inquiries */}
        <div className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-5 shadow-[var(--shadow-sm)]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[var(--navy)]">Recent Inquiries</h3>
            <a href="/admin/inquiries" className="text-xs text-[var(--royal)] hover:underline">View all</a>
          </div>
          <div className="space-y-3">
            {(stats?.recentInquiries ?? []).map((inq) => (
              <div key={inq.id} className="flex items-start justify-between text-sm gap-2">
                <div className="min-w-0">
                  <p className="font-medium text-[var(--navy)] truncate">{inq.name}</p>
                  <p className="text-xs text-[var(--gray-400)] truncate">{inq.property.title}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${
                  inq.status === "OPEN" ? "bg-blue-50 text-blue-600" : "bg-green-50 text-green-600"
                }`}>
                  {inq.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
