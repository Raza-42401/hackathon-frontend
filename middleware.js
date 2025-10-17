import { NextResponse } from "next/server";
import { jwtVerify } from "jose"; // jose use kar, kyuki jwt.verify client-side safe nahi

export async function middleware(req) {
  const url = req.nextUrl.clone();
  const token = req.cookies.get("token")?.value;

  // Protect admin routes
  if (req.nextUrl.pathname.startsWith("/admin")) {
    // No token → redirect to login
    if (!token) {
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }

    try {
      // Decode and verify token server-side
      const secret = new TextEncoder().encode(process.env.NEXT_PUBLIC_JWT_SECRET); // server-side secret
      const { payload } = await jwtVerify(token, secret);

      // Check role
      if (payload.role !== "admin") {
        url.pathname = payload.role === "user" ? "/shop" : "/login";
        return NextResponse.redirect(url);
      }

      // Admin verified
      return NextResponse.next();
    } catch (error) {
      console.error("Middleware JWT error:", error.message);
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }
  }

  // Public routes allowed
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"], // protect all /admin routes
};