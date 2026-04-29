import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function rateLimit(ip: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (entry.count >= limit) return true;

  entry.count++;
  return false;
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anonymous";

  // Rate limit auth endpoints
  if (pathname.startsWith("/api/auth/") || pathname.startsWith("/api/inquiries")) {
    const limited = rateLimit(ip, 20, 60_000);
    if (limited) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }
  }

  // Rate limit upload endpoint more strictly
  if (pathname.startsWith("/api/upload")) {
    const limited = rateLimit(`upload:${ip}`, 10, 60_000);
    if (limited) {
      return NextResponse.json({ error: "Too many upload requests" }, { status: 429 });
    }
  }

  // Protect dashboard routes
  if (pathname.startsWith("/dashboard")) {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // Protect admin routes
  if (pathname.startsWith("/admin")) {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    if ((session.user as { role?: string }).role !== "ADMIN") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  // Redirect authenticated users away from auth pages
  if (pathname === "/login" || pathname === "/signup") {
    const session = await auth();
    if (session?.user) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  const response = NextResponse.next();

  // Additional security headers
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-XSS-Protection", "1; mode=block");

  return response;
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/login",
    "/signup",
    "/api/auth/:path*",
    "/api/inquiries/:path*",
    "/api/upload/:path*",
    "/api/admin/:path*",
  ],
};
