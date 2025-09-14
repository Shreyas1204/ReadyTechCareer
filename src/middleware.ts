// src/middleware.ts
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/api/problems(.*)', // This makes your problems API public
]);

export default clerkMiddleware(async (auth, req) => {
  // If the route is not public, we need to protect it
  if (!isPublicRoute(req)) {
    // Get the userId from the auth object.
    const { userId } = await auth();
    
    // If there is no userId, the user is not signed in.
    // Return a 401 Unauthorized response.
    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }
  }
});

export const config = {
  matcher: ['/((?!.+\\.[w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};