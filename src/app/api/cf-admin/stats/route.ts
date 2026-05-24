import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getCurrentSession } from "@/lib/auth/session";

/**
 * GET endpoint to fetch platform statistics for admin dashboard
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
    // Get current date for time-based queries
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    // Fetch all statistics in parallel
    const [
      totalUsers,
      usersToday,
      usersThisWeek,
      usersThisMonth,
      totalJobApplications,
      jobApplicationsThisWeek,
      totalContactSubmissions,
      unrespondedContacts,
      contactsThisWeek,
      totalPricingLeads,
      pricingLeadsThisWeek,
      totalSuccessStories,
      waitlistTotal,
    ] = await Promise.all([
      // User stats
      prisma.user.count(),
      prisma.user.count({ where: { createdAt: { gte: today } } }),
      prisma.user.count({ where: { createdAt: { gte: sevenDaysAgo } } }),
      prisma.user.count({ where: { createdAt: { gte: thirtyDaysAgo } } }),

      // Job application stats
      prisma.jobApplication.count(),
      prisma.jobApplication.count({ where: { createdAt: { gte: sevenDaysAgo } } }),

      // Contact form stats
      prisma.contactSubmission.count(),
      prisma.contactSubmission.count({ where: { responded: false } }),
      prisma.contactSubmission.count({ where: { createdAt: { gte: sevenDaysAgo } } }),

      // Pricing leads
      prisma.pricingLead.count(),
      prisma.pricingLead.count({ where: { createdAt: { gte: sevenDaysAgo } } }),

      // Success stories
      prisma.successStory.count(),

      // Waitlist
      prisma.waitlistEntry.count(),
    ]);

    // Get user breakdown by role
    const usersByRole = await prisma.user.groupBy({
      by: ["role"],
      _count: true,
    });

    // Get job application status breakdown
    const jobsByStatus = await prisma.jobApplication.groupBy({
      by: ["status"],
      _count: true,
    });

    return NextResponse.json({
      success: true,
      data: {
        users: {
          total: totalUsers,
          today: usersToday,
          thisWeek: usersThisWeek,
          thisMonth: usersThisMonth,
          byRole: usersByRole.reduce((acc, item) => {
            acc[item.role] = item._count;
            return acc;
          }, {} as Record<string, number>),
        },
        jobApplications: {
          total: totalJobApplications,
          thisWeek: jobApplicationsThisWeek,
          byStatus: jobsByStatus.reduce((acc, item) => {
            acc[item.status] = item._count;
            return acc;
          }, {} as Record<string, number>),
        },
        contacts: {
          total: totalContactSubmissions,
          unresponded: unrespondedContacts,
          thisWeek: contactsThisWeek,
        },
        pricingLeads: {
          total: totalPricingLeads,
          thisWeek: pricingLeadsThisWeek,
        },
        successStories: {
          total: totalSuccessStories,
        },
        waitlist: {
          total: waitlistTotal,
        },
      },
    });
  } catch (error) {
    console.error("[CF-ADMIN] Error fetching platform stats:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch platform statistics",
      },
      { status: 500 }
    );
  }
}
