import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // This is a simple client-side auth check
  // In a real app, you'd validate JWT tokens here
  const isAuthPage = request.nextUrl.pathname.startsWith("/login") || request.nextUrl.pathname.startsWith("/signup")

  const isDashboard = request.nextUrl.pathname.startsWith("/dashboard")

  // For demo purposes, we'll let the client handle auth redirects
  // In production, you'd check for valid tokens here

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/signup"],
}
