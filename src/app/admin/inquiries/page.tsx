import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { MessageSquare } from "lucide-react";

interface Props {
  searchParams: Promise<{ page?: string; status?: string }>;
}

export default async function AdminInquiriesPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page ?? 1));
  const limit = 20;

  const where = params.status ? { status: params.status as never } : {};

  const [inquiries, total] = await Promise.all([
    prisma.inquiry.findMany({
      where,
      take: limit,
      skip: (page - 1) * limit,
      orderBy: { createdAt: "desc" },
      include: {
        property: { select: { title: true, slug: true } },
        user: { select: { name: true, email: true } },
      },
    }),
    prisma.inquiry.count({ where }),
  ]);

  const statusOptions = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];
  const statusColors: Record<string, string> = {
    OPEN: "bg-blue-50 text-blue-600",
    IN_PROGRESS: "bg-yellow-50 text-yellow-600",
    RESOLVED: "bg-green-50 text-green-600",
    CLOSED: "bg-gray-100 text-gray-500",
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[var(--navy)]">Inquiries</h1>
          <p className="text-sm text-[var(--gray-500)]">{total} total</p>
        </div>
      </div>

      {/* Status filter */}
      <div className="flex gap-2 flex-wrap">
        {["", ...statusOptions].map((s) => (
          <a
            key={s}
            href={s ? `/admin/inquiries?status=${s}` : "/admin/inquiries"}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
              (params.status ?? "") === s
                ? "bg-[var(--royal)] text-white"
                : "bg-white border border-[var(--border)] text-[var(--gray-600)] hover:border-[var(--royal)]"
            }`}
          >
            {s || "All"}
          </a>
        ))}
      </div>

      <div className="space-y-3">
        {inquiries.map((inq) => (
          <div key={inq.id} className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-5 shadow-[var(--shadow-sm)]">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <p className="font-semibold text-[var(--navy)]">{inq.name}</p>
                <p className="text-xs text-[var(--gray-400)]">{inq.email} · {inq.phone ?? "No phone"}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${statusColors[inq.status] ?? ""}`}>
                  {inq.status.replace("_", " ")}
                </span>
                <form action={`/api/admin/inquiries/${inq.id}/status`} method="POST">
                  <select
                    name="status"
                    defaultValue={inq.status}
                    className="text-xs border border-[var(--border)] rounded px-2 py-1"
                    onChange={(e) => {
                      (e.target.form as HTMLFormElement)?.requestSubmit();
                    }}
                  >
                    {statusOptions.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
                  </select>
                </form>
              </div>
            </div>
            <Link href={`/properties/${inq.property.slug}`} className="text-sm text-[var(--royal)] hover:underline font-medium">
              {inq.property.title}
            </Link>
            <p className="mt-2 text-sm text-[var(--gray-600)] bg-[var(--surface)] rounded-[var(--radius)] p-3">
              {inq.message}
            </p>
            <p className="mt-2 text-xs text-[var(--gray-400)]">
              {new Date(inq.createdAt).toLocaleDateString("en-RW", { year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>
        ))}

        {inquiries.length === 0 && (
          <div className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-12 text-center">
            <MessageSquare className="w-10 h-10 mx-auto mb-2 text-[var(--gray-200)]" />
            <p className="text-[var(--gray-400)]">No inquiries found</p>
          </div>
        )}
      </div>
    </div>
  );
}
