import { NextRequest, NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

/**
 * GET /api/user
 * Verify authentication and return user info
 * Used by Chrome extension to check if user is authenticated
 */
export async function GET(request: NextRequest) {
  try {
    // Check authentication (supports both cookies and Authorization header)
    const session = await getSessionFromRequest(request);

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          error: "Not authenticated",
          code: "UNAUTHORIZED",
        },
        { status: 401 }
      );
    }

    // Fetch user data
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: {
        id: true,
        email: true,
        role: true,
        subscriptionTier: true,
        subscriptionStatus: true,
        createdAt: true,
        profile: {
          select: {
            firstName: true,
            lastName: true,
            profilePhotoUrl: true,
            weeklyApplicationGoal: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: "User not found",
          code: "USER_NOT_FOUND",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          subscriptionTier: user.subscriptionTier,
          subscriptionStatus: user.subscriptionStatus,
          firstName: user.profile?.firstName || null,
          lastName: user.profile?.lastName || null,
          profilePhotoUrl: user.profile?.profilePhotoUrl || null,
          weeklyApplicationGoal: user.profile?.weeklyApplicationGoal || 10,
          createdAt: user.createdAt,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("[API /user] Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
        code: "INTERNAL_ERROR",
      },
      { status: 500 }
    );
  }
}

/**
 * OPTIONS endpoint for CORS preflight requests (for Chrome extension)
 */
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}
