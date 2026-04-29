import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Plus, Edit, Eye, Trash2, Building2 } from "lucide-react";

interface SearchParams {
  page?: string;
  status?: string;
  listingType?: string;
}

interface Props {
  searchParams: Promise<SearchParams>;
}

export default async function AdminPropertiesPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page ?? 1));
  const limit = 15;
  const skip = (page - 1) * limit;

  const where = {
    ...(params.status && { status: params.status as never }),
    ...(params.listingType && { listingType: params.listingType as never }),
  };

  const [properties, total] = await Promise.all([
    prisma.property.findMany({
      where,
      take: limit,
      skip,
      orderBy: { createdAt: "desc" },
      select: {
        id: true, title: true, city: true, price: true, listingType: true,
        status: true, featured: true, views: true, createdAt: true,
        images: { where: { isPrimary: true }, take: 1, select: { url: true } },
        _count: { select: { inquiries: true, favorites: true } },
      },
    }),
    prisma.property.count({ where }),
  ]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[var(--navy)]">Properties</h1>
          <p className="text-sm text-[var(--gray-500)]">{total} total</p>
        </div>
        <Link href="/admin/properties/new" className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" />
          Add Property
        </Link>
      </div>

      {/* Filters */}
      <form className="flex gap-3 flex-wrap">
        <select name="listingType" defaultValue={params.listingType ?? ""} className="input-base w-auto py-2 text-sm">
          <option value="">All Types</option>
          <option value="SALE">For Sale</option>
          <option value="RENT">For Rent</option>
        </select>
        <select name="status" defaultValue={params.status ?? ""} className="input-base w-auto py-2 text-sm">
          <option value="">All Status</option>
          <option value="AVAILABLE">Available</option>
          <option value="SOLD">Sold</option>
          <option value="RENTED">Rented</option>
          <option value="PENDING">Pending</option>
        </select>
        <button type="submit" className="btn-secondary text-sm py-2 px-4">Filter</button>
      </form>

      {/* Table */}
      <div className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] overflow-hidden shadow-[var(--shadow-sm)]">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[var(--surface)] border-b border-[var(--border)]">
              <tr>
                <th className="text-left px-5 py-3.5 font-semibold text-[var(--gray-600)]">Property</th>
                <th className="text-left px-4 py-3.5 font-semibold text-[var(--gray-600)]">Price</th>
                <th className="text-left px-4 py-3.5 font-semibold text-[var(--gray-600)]">Type</th>
                <th className="text-left px-4 py-3.5 font-semibold text-[var(--gray-600)]">Status</th>
                <th className="text-left px-4 py-3.5 font-semibold text-[var(--gray-600)]">Views</th>
                <th className="text-left px-4 py-3.5 font-semibold text-[var(--gray-600)]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {properties.map((p) => (
                <tr key={p.id} className="hover:bg-[var(--surface)] transition-colors">
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-medium text-[var(--navy)] max-w-52 truncate">{p.title}</p>
                      <p className="text-xs text-[var(--gray-400)] mt-0.5">{p.city}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 font-medium text-[var(--navy)]">{formatPrice(p.price)}</td>
                  <td className="px-4 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      p.listingType === "SALE" ? "bg-[var(--sky)] text-[var(--royal)]" : "bg-green-50 text-green-700"
                    }`}>
                      {p.listingType}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      p.status === "AVAILABLE" ? "bg-green-50 text-green-700" :
                      p.status === "SOLD" ? "bg-red-50 text-red-600" :
                      p.status === "RENTED" ? "bg-purple-50 text-purple-600" :
                      "bg-yellow-50 text-yellow-600"
                    }`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1 text-[var(--gray-500)]">
                      <Eye className="w-3.5 h-3.5" />
                      {p.views}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Link href={`/admin/properties/${p.id}/edit`} className="p-1.5 text-[var(--gray-500)] hover:text-[var(--royal)] hover:bg-[var(--sky)] rounded transition-colors">
                        <Edit className="w-4 h-4" />
                      </Link>
                      <form action={`/api/admin/properties/${p.id}`} method="DELETE">
                        <button type="submit" className="p-1.5 text-[var(--gray-500)] hover:text-red-500 hover:bg-red-50 rounded transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {properties.length === 0 && (
            <div className="text-center py-14 text-[var(--gray-400)]">
              <Building2 className="w-10 h-10 mx-auto mb-2 opacity-40" />
              <p>No properties found</p>
            </div>
          )}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <a
              key={p}
              href={`/admin/properties?${new URLSearchParams({ ...params, page: String(p) }).toString()}`}
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm transition-colors ${
                p === page ? "bg-[var(--royal)] text-white" : "bg-white border border-[var(--border)] text-[var(--gray-600)] hover:border-[var(--royal)]"
              }`}
            >
              {p}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
