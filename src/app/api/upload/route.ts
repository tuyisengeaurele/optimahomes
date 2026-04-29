import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { cloudinary } from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const role = (session.user as { role?: string }).role;
  if (role !== "ADMIN" && role !== "AGENT") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];
    const propertyId = formData.get("propertyId") as string;

    if (!files.length) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 });
    }

    const results = [];
    for (const file of files) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const base64 = `data:${file.type};base64,${buffer.toString("base64")}`;

      const result = await cloudinary.uploader.upload(base64, {
        folder: "optimahomes/properties",
        transformation: [{ width: 1200, height: 800, crop: "fill", quality: "auto", fetch_format: "auto" }],
      });

      if (propertyId) {
        await prisma.propertyImage.create({
          data: {
            propertyId,
            url: result.secure_url,
            publicId: result.public_id,
            alt: file.name.replace(/\.[^.]+$/, ""),
            order: results.length,
          },
        });
      }

      results.push({ url: result.secure_url, publicId: result.public_id });
    }

    return NextResponse.json({ success: true, data: results });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
