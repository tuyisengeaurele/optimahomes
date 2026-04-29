import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { MessageSquare, ExternalLink } from "lucide-react";

export default async function InquiriesPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const inquiries = await prisma.inquiry.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: { property: { select: { title: true, slug: true, city: true } } },
  });

  const statusColors: Record<string, string> = {
    OPEN: "bg-blue-50 text-blue-600",
    IN_PROGRESS: "bg-yellow-50 text-yellow-600",
    RESOLVED: "bg-green-50 text-green-600",
    CLOSED: "bg-gray-100 text-gray-500",
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-[var(--sky)] rounded-xl flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-[var(--royal)]" />
        </div>
        <div>
          <h2 className="font-bold text-[var(--navy)]">My Inquiries</h2>
          <p className="text-sm text-[var(--gray-500)]">{inquiries.length} total</p>
        </div>
      </div>

      {inquiries.length === 0 ? (
        <div className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-12 text-center">
          <MessageSquare className="w-12 h-12 text-[var(--gray-200)] mx-auto mb-3" />
          <h3 className="font-semibold text-[var(--navy)] mb-2">No inquiries yet</h3>
          <p className="text-sm text-[var(--gray-400)] mb-4">Submit an inquiry on any property listing.</p>
          <Link href="/buy" className="btn-primary">Browse Properties</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {inquiries.map((inq) => (
            <div key={inq.id} className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-5 shadow-[var(--shadow-sm)]">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <Link href={`/properties/${inq.property.slug}`} className="font-semibold text-[var(--navy)] hover:text-[var(--royal)] flex items-center gap-1.5">
                    {inq.property.title}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                  <p className="text-xs text-[var(--gray-400)] mt-0.5">
                    {inq.property.city} · {new Date(inq.createdAt).toLocaleDateString("en-RW", { year: "numeric", month: "short", day: "numeric" })}
                  </p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-semibold shrink-0 ${statusColors[inq.status] ?? "bg-gray-100 text-gray-500"}`}>
                  {inq.status.replace("_", " ")}
                </span>
              </div>
              <p className="text-sm text-[var(--gray-600)] bg-[var(--surface)] rounded-[var(--radius)] p-3 line-clamp-2">
                {inq.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
