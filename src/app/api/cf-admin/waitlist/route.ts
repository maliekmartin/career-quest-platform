import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getCurrentSession } from "@/lib/auth/session";

/**
 * GET endpoint to fetch all waitlist entries for admin dashboard
 * PROTECTED: Admin access only
 */
export async function GET() {
  try {
    // Verify authentication
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Authentication required" },
        { status: 401 }
      );
    }

    // Verify admin role
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { role: true },
    });

    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "Forbidden - Admin access required" },
        { status: 403 }
      );
    }
    // Fetch all waitlist entries with full details
    const entries = await prisma.waitlistEntry.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        region: true,
        referralCode: true,
        referredBy: true,
        status: true,
        createdAt: true,
      },
    });

    // Get total count
    const totalCount = await prisma.waitlistEntry.count();

    // Get count by status
    const statusCounts = await prisma.waitlistEntry.groupBy({
      by: ["status"],
      _count: true,
    });

    // Get recent signups (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentCount = await prisma.waitlistEntry.count({
      where: {
        createdAt: {
          gte: sevenDaysAgo,
        },
      },
    });

    // Get today's signups
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayCount = await prisma.waitlistEntry.count({
      where: {
        createdAt: {
          gte: today,
        },
      },
    });

    // Get referral stats
    const referrals = await prisma.waitlistEntry.count({
      where: {
        referredBy: {
          not: null,
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        entries,
        stats: {
          total: totalCount,
          today: todayCount,
          last7Days: recentCount,
          referrals,
          byStatus: statusCounts.reduce((acc, item) => {
            acc[item.status] = item._count;
            return acc;
          }, {} as Record<string, number>),
        },
      },
    });
  } catch (error) {
    console.error("[CF-ADMIN] Error fetching waitlist data:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch waitlist data",
      },
      { status: 500 }
    );
  }
}
