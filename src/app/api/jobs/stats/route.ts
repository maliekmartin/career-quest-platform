import { NextRequest, NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

/**
 * GET /api/jobs/stats
 * Get job application statistics for the current user
 * Used by Chrome extension to show badge count
 */
export async function GET(request: NextRequest) {
  try {
    // Check authentication (supports both cookies and Authorization header)
    const session = await getSessionFromRequest(request);

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          error: "Authentication required",
          code: "UNAUTHORIZED",
        },
        { status: 401 }
      );
    }

    const userId = session.userId;

    // Get counts by status
    const statusCounts = await prisma.jobApplication.groupBy({
      by: ["status"],
      where: {
        userId,
        isArchived: false,
      },
      _count: {
        status: true,
      },
    });

    // Get total count of non-archived jobs
    const totalCount = await prisma.jobApplication.count({
      where: {
        userId,
        isArchived: false,
      },
    });

    // Get count of jobs with upcoming follow-ups (next 7 days)
    const now = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);

    const upcomingFollowUps = await prisma.jobApplication.count({
      where: {
        userId,
        isArchived: false,
        nextFollowUpDate: {
          gte: now,
          lte: nextWeek,
        },
      },
    });

    // Get count of jobs applied to in last 7 days
    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);

    const recentApplications = await prisma.jobApplication.count({
      where: {
        userId,
        isArchived: false,
        dateApplied: {
          gte: lastWeek,
        },
      },
    });

    // Get count of jobs applied to this week (Monday to today)
    const today = new Date();
    const dayOfWeek = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1)); // Get Monday
    monday.setHours(0, 0, 0, 0);

    const thisWeekApplications = await prisma.jobApplication.count({
      where: {
        userId,
        isArchived: false,
        dateApplied: {
          gte: monday,
        },
      },
    });

    // Build stats object
    const green = statusCounts.find((s) => s.status === "GREEN")?._count.status || 0;
    const yellow = statusCounts.find((s) => s.status === "YELLOW")?._count.status || 0;
    const red = statusCounts.find((s) => s.status === "RED")?._count.status || 0;

    return NextResponse.json(
      {
        success: true,
        total: totalCount,
        byStatus: {
          green,
          yellow,
          red,
        },
        active: green, // For extension compatibility (GREEN = active jobs)
        upcomingFollowUps,
        recentApplications,
        thisWeekApplications,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("[API /jobs/stats] Error:", error);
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
