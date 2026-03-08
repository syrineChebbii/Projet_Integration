import { NextRequest, NextResponse } from "next/server"
import { getSessionCookie } from "better-auth/cookies";

const protectedRoutes = ["/dashboard", "/info"];
const authRoutes = ["/login", "/register", "/forgot-password", "/reset-password"];

export const middleware = async (req: NextRequest) => {
    const { nextUrl } = req;
    const sessionCookie = getSessionCookie(req);
    const isLoggedIn = !!sessionCookie;

    const isOnProtectedRoute = protectedRoutes.some(route => nextUrl.pathname.startsWith(route));
    const isOnAuthRoute = authRoutes.some(route => nextUrl.pathname.startsWith(route));

    // Non connecté → redirige vers login
    if (!isLoggedIn && isOnProtectedRoute) {
        return NextResponse.redirect(new URL("/login", req.url));
    }

    // Connecté → redirige hors des pages auth
    if (isLoggedIn && isOnAuthRoute) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
}