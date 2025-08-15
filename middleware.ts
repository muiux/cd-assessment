import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  // Protect `/admin` and its children
  console.log(111111, req);
  if (req.nextUrl.pathname.startsWith("/admin")) {
    //
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
