import { prisma } from "@/lib/prisma";
import Image from "next/image";
import { Users, Shield } from "lucide-react";

interface Props {
  searchParams: Promise<{ page?: string }>;
}

export default async function AdminUsersPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page ?? 1));
  const limit = 20;

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      take: limit,
      skip: (page - 1) * limit,
      orderBy: { createdAt: "desc" },
      select: {
        id: true, name: true, email: true, image: true, role: true, createdAt: true,
        _count: { select: { favorites: true, inquiries: true, properties: true } },
      },
    }),
    prisma.user.count(),
  ]);

  const roleColors: Record<string, string> = {
    ADMIN: "bg-[var(--royal)] text-white",
    AGENT: "bg-amber-50 text-amber-700",
    USER: "bg-[var(--gray-100)] text-[var(--gray-600)]",
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[var(--navy)]">Users</h1>
          <p className="text-sm text-[var(--gray-500)]">{total} registered</p>
        </div>
      </div>

      <div className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] overflow-hidden shadow-[var(--shadow-sm)]">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[var(--surface)] border-b border-[var(--border)]">
              <tr>
                <th className="text-left px-5 py-3.5 font-semibold text-[var(--gray-600)]">User</th>
                <th className="text-left px-4 py-3.5 font-semibold text-[var(--gray-600)]">Role</th>
                <th className="text-left px-4 py-3.5 font-semibold text-[var(--gray-600)]">Inquiries</th>
                <th className="text-left px-4 py-3.5 font-semibold text-[var(--gray-600)]">Saved</th>
                <th className="text-left px-4 py-3.5 font-semibold text-[var(--gray-600)]">Joined</th>
                <th className="text-left px-4 py-3.5 font-semibold text-[var(--gray-600)]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-[var(--surface)] transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {user.image ? (
                        <Image src={user.image} alt={user.name ?? ""} width={32} height={32} className="rounded-full" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-[var(--royal)] flex items-center justify-center text-white text-xs font-bold">
                          {user.name?.[0]?.toUpperCase() ?? "U"}
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-[var(--navy)]">{user.name}</p>
                        <p className="text-xs text-[var(--gray-400)]">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${roleColors[user.role] ?? ""}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-[var(--gray-600)]">{user._count.inquiries}</td>
                  <td className="px-4 py-4 text-[var(--gray-600)]">{user._count.favorites}</td>
                  <td className="px-4 py-4 text-[var(--gray-500)] text-xs">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-4">
                    <form action={`/api/admin/users/${user.id}/role`} method="POST" className="flex gap-1">
                      <select name="role" defaultValue={user.role} className="text-xs border border-[var(--border)] rounded px-2 py-1">
                        <option value="USER">User</option>
                        <option value="AGENT">Agent</option>
                        <option value="ADMIN">Admin</option>
                      </select>
                      <button type="submit" className="p-1 text-[var(--royal)] hover:bg-[var(--sky)] rounded">
                        <Shield className="w-4 h-4" />
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {users.length === 0 && (
            <div className="text-center py-14 text-[var(--gray-400)]">
              <Users className="w-10 h-10 mx-auto mb-2 opacity-40" />
              <p>No users found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
