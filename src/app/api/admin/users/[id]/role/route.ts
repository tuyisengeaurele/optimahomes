import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { Role } from "@prisma/client";

type Params = { params: Promise<{ id: string }> };

export async function POST(req: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if ((session.user as { role?: string }).role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  const formData = await req.formData();
  const role = formData.get("role") as string;

  if (!Object.values(Role).includes(role as Role)) {
    return NextResponse.json({ error: "Invalid role" }, { status: 400 });
  }

  await prisma.user.update({ where: { id }, data: { role: role as Role } });

  await prisma.auditLog.create({
    data: {
      userId: session.user.id,
      action: "ROLE_CHANGE",
      entity: "User",
      entityId: id,
      newData: { role },
    },
  });

  return NextResponse.redirect(new URL("/admin/users", req.url));
}
