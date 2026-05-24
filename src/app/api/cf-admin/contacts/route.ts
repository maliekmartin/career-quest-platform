import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getCurrentSession } from "@/lib/auth/session";

/**
 * GET endpoint to fetch all contact form submissions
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
    const submissions = await prisma.contactSubmission.findMany({
      orderBy: { createdAt: "desc" },
      take: 100, // Limit to most recent 100
    });

    return NextResponse.json({
      success: true,
      data: submissions,
    });
  } catch (error) {
    console.error("[CF-ADMIN] Error fetching contacts:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch contact submissions",
      },
      { status: 500 }
    );
  }
}

/**
 * PATCH endpoint to mark a contact as responded
 * PROTECTED: Admin access only
 */
export async function PATCH(request: Request) {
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

    const { id, responded } = await request.json();

    const updated = await prisma.contactSubmission.update({
      where: { id },
      data: { responded },
    });

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    console.error("[CF-ADMIN] Error updating contact:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update contact submission",
      },
      { status: 500 }
    );
  }
}
