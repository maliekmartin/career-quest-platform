import { NextRequest, NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

/**
 * GET /api/jobs
 * Get user's job applications with filtering and sorting
 * Query params:
 *   - limit: number of jobs to return (default: 10, max: 100)
 *   - offset: pagination offset (default: 0)
 *   - sort: "recent" | "oldest" | "applied" (default: "recent")
 *   - status: "GREEN" | "YELLOW" | "RED" (optional)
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

    // Parse query parameters
    const searchParams = request.nextUrl.searchParams;
    const limit = Math.min(parseInt(searchParams.get("limit") || "10", 10), 100);
    const offset = parseInt(searchParams.get("offset") || "0", 10);
    const sort = searchParams.get("sort") || "recent";
    const statusFilter = searchParams.get("status");

    // Build where clause
    const where: any = {
      userId,
      isArchived: false,
    };

    if (statusFilter && ["GREEN", "YELLOW", "RED"].includes(statusFilter)) {
      where.status = statusFilter;
    }

    // Build orderBy clause
    let orderBy: any = {};
    switch (sort) {
      case "oldest":
        orderBy = { createdAt: "asc" };
        break;
      case "applied":
        orderBy = [
          { dateApplied: "desc" },
          { createdAt: "desc" },
        ];
        break;
      case "recent":
      default:
        orderBy = { createdAt: "desc" };
        break;
    }

    // Fetch jobs
    const jobs = await prisma.jobApplication.findMany({
      where,
      orderBy,
      take: limit,
      skip: offset,
      select: {
        id: true,
        company: true,
        jobTitle: true,
        location: true,
        salary: true,
        status: true,
        priority: true,
        jobUrl: true,
        dateApplied: true,
        dateSaved: true,
        applicationSource: true,
        nextFollowUpDate: true,
        nextAction: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    // Get total count for pagination
    const totalCount = await prisma.jobApplication.count({
      where,
    });

    // Get status counts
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

    const stats = {
      total: totalCount,
      green: statusCounts.find((s) => s.status === "GREEN")?._count.status || 0,
      yellow: statusCounts.find((s) => s.status === "YELLOW")?._count.status || 0,
      red: statusCounts.find((s) => s.status === "RED")?._count.status || 0,
      active: statusCounts.find((s) => s.status === "GREEN")?._count.status || 0, // For extension compatibility
    };

    return NextResponse.json(
      {
        success: true,
        jobs: jobs.map((job) => ({
          id: job.id,
          title: job.jobTitle,
          company: job.company,
          location: job.location,
          salary: job.salary,
          status: job.status.toLowerCase(),
          priority: job.priority.toLowerCase(),
          url: job.jobUrl,
          appliedAt: job.dateApplied || job.dateSaved,
          source: job.applicationSource || "MANUAL",
          nextFollowUp: job.nextFollowUpDate,
          nextAction: job.nextAction,
          createdAt: job.createdAt,
          updatedAt: job.updatedAt,
        })),
        stats,
        pagination: {
          limit,
          offset,
          total: totalCount,
          hasMore: offset + limit < totalCount,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("[API /jobs] Error:", error);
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
