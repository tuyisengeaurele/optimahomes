import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { InquiryStatus } from "@prisma/client";

type Params = { params: Promise<{ id: string }> };

export async function POST(req: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if ((session.user as { role?: string }).role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  const formData = await req.formData();
  const status = formData.get("status") as string;

  if (!Object.values(InquiryStatus).includes(status as InquiryStatus)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  await prisma.inquiry.update({ where: { id }, data: { status: status as InquiryStatus } });

  return NextResponse.redirect(new URL("/admin/inquiries", req.url));
}
