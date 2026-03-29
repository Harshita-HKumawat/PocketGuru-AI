import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isProtected = createRouteMatcher([
  "/dashboard(.*)",
  "/transactions(.*)",
  "/goals(.*)",
  "/learn(.*)",
  "/ai-coach(.*)",
  "/insights(.*)",
  "/chat(.*)",
  "/settings(.*)",
  "/simulation(.*)",
  "/onboarding(.*)",
]);

export default clerkMiddleware(async (auth, request) => {
  if (!isProtected(request)) return;

  const { userId } = await auth();
  const guest = request.cookies.get("pg_demo_guest")?.value === "1";

  if (userId || guest) return;

  const signIn = new URL("/sign-in", request.url);
  signIn.searchParams.set("redirect_url", request.nextUrl.pathname);
  return NextResponse.redirect(signIn);
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
