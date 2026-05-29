import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/auth/register
 * BLOCKED - Registration is currently closed
 *
 * All registration attempts are redirected to waitlist
 */
export async function POST(request: NextRequest) {
  return NextResponse.json(
    {
      success: false,
      error: "Registration is currently closed. Please join our waitlist.",
      code: "REGISTRATION_CLOSED",
      redirectUrl: "/waitlist",
    },
    { status: 403 }
  );
}

/**
 * OPTIONS endpoint for CORS
 */
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
