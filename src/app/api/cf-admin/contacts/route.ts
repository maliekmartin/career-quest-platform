import { NextResponse } from "next/server";
import prisma from "@/lib/db";

/**
 * GET endpoint to fetch all contact form submissions
 */
export async function GET() {
  try {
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
 */
export async function PATCH(request: Request) {
  try {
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
