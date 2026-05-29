import { NextRequest, NextResponse } from "next/server";
import { loginSchema } from "@/lib/validations/auth";
import { verifyPassword } from "@/lib/auth/password";
import { createSession, setSessionCookie } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { checkRateLimit, RATE_LIMITS, getClientIp } from "@/lib/rate-limit";

/**
 * POST /api/auth/login
 * Authenticate user and create session
 *
 * Body:
 *   - email: string
 *   - password: string
 *   - rememberMe: boolean (optional)
 *
 * Returns:
 *   - success: boolean
 *   - token: string (JWT session token for Chrome extension)
 *   - user: object (user data)
 */
export async function POST(request: NextRequest) {
  try {
    // Rate limiting by IP address
    const clientIp = getClientIp(request);
    const rateLimitResult = checkRateLimit(
      `login:${clientIp}`,
      RATE_LIMITS.CONTACT // Using CONTACT rate limit (3 per hour)
    );

    if (!rateLimitResult.success) {
      const resetInMinutes = Math.ceil(
        (rateLimitResult.resetAt - Date.now()) / 60000
      );
      console.warn(`[LOGIN] Rate limit exceeded for IP ${clientIp}`);
      return NextResponse.json(
        {
          success: false,
          error: `Too many login attempts. Please try again in ${resetInMinutes} minutes.`,
          code: "RATE_LIMIT_EXCEEDED",
        },
        {
          status: 429,
          headers: {
            "X-RateLimit-Remaining": rateLimitResult.remaining.toString(),
            "X-RateLimit-Reset": rateLimitResult.resetAt.toString(),
          },
        }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const validationResult = loginSchema.safeParse(body);

    if (!validationResult.success) {
      console.warn(
        `[LOGIN] Validation failed:`,
        validationResult.error.issues
      );
      return NextResponse.json(
        {
          success: false,
          error: "Invalid email or password format",
          code: "VALIDATION_ERROR",
          details: validationResult.error.issues,
        },
        { status: 400 }
      );
    }

    const { email, password, rememberMe } = validationResult.data;

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      select: {
        id: true,
        email: true,
        passwordHash: true,
        role: true,
        isActive: true,
        emailVerified: true,
        subscriptionTier: true,
        subscriptionStatus: true,
        profile: {
          select: {
            firstName: true,
            lastName: true,
            profilePhotoUrl: true,
          },
        },
      },
    });

    if (!user) {
      // Don't reveal whether email exists for security
      console.warn(`[LOGIN] Failed login attempt for email: ${email}`);
      return NextResponse.json(
        {
          success: false,
          error: "Invalid email or password",
          code: "INVALID_CREDENTIALS",
        },
        { status: 401 }
      );
    }

    // Check if account is active
    if (!user.isActive) {
      console.warn(
        `[LOGIN] Inactive account login attempt: ${email} (${user.id})`
      );
      return NextResponse.json(
        {
          success: false,
          error: "Your account has been deactivated. Please contact support.",
          code: "ACCOUNT_INACTIVE",
        },
        { status: 403 }
      );
    }

    // Verify password
    const isPasswordValid = await verifyPassword(password, user.passwordHash);

    if (!isPasswordValid) {
      console.warn(
        `[LOGIN] Invalid password for user: ${email} (${user.id})`
      );
      return NextResponse.json(
        {
          success: false,
          error: "Invalid email or password",
          code: "INVALID_CREDENTIALS",
        },
        { status: 401 }
      );
    }

    // Create session
    const deviceInfo = request.headers.get("user-agent") || undefined;
    const sessionToken = await createSession(
      user.id,
      rememberMe || false,
      deviceInfo
    );

    // Update last login timestamp
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() },
    });

    console.log(
      `[LOGIN] ✅ Successful login: ${email} (${user.id}), rememberMe: ${rememberMe}`
    );

    // For web app: Set httpOnly cookie
    await setSessionCookie(sessionToken, rememberMe || false);

    // Return response with token (for Chrome extension)
    return NextResponse.json(
      {
        success: true,
        message: "Login successful",
        token: sessionToken, // For Chrome extension to store
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          emailVerified: user.emailVerified,
          subscriptionTier: user.subscriptionTier,
          subscriptionStatus: user.subscriptionStatus,
          firstName: user.profile?.firstName || null,
          lastName: user.profile?.lastName || null,
          profilePhotoUrl: user.profile?.profilePhotoUrl || null,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("[LOGIN] ❌ Unexpected error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred. Please try again.",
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
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}
