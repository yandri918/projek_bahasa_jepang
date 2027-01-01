import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const PUBLIC_EXACT_PATHS = new Set([
  "/",
  "/harga",
  "/syarat-ketentuan",
  "/kebijakan-privasi",
  "/api/health",
  "/api/admin/content",
  "/api/payments/midtrans/webhook",
  "/robots.txt",
  "/sitemap.xml",
  "/manifest.json",
  "/sw.js",
  "/ai-sensei-anime.mp4",
]);

function isPublicPath(pathname: string): boolean {
  if (PUBLIC_EXACT_PATHS.has(pathname)) return true;
  if (pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up") || pathname.startsWith("/audio/")) return true;
  return false;
}

export default clerkMiddleware(async (auth, req) => {
  const { pathname } = req.nextUrl;
  if (isPublicPath(pathname)) {
    return;
  }

  const { isAuthenticated } = await auth();
  if (!isAuthenticated) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: "Silakan masuk atau daftar terlebih dahulu untuk mengakses fitur ini." },
        { status: 401 }
      );
    }
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest|mp3|wav|ogg|m4a|glb|gltf)).*)",
    "/(api|trpc)(.*)",
  ],
};
