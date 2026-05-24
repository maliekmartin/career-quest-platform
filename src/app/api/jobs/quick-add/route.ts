import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth/session";
import { quickAddJobSchema } from "@/lib/validations/jobs";
import { prisma } from "@/lib/db";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  try {
    // Authenticate user
    const session = await getCurrentSession();
    if (!session) {
      console.warn("[QUICK-ADD-JOB] Unauthorized attempt: no session");
      return NextResponse.json(
        {
          success: false,
          error: true,
          code: "UNAUTHORIZED",
          message: "Authentication required. Please log in to add jobs.",
        },
        { status: 401 }
      );
    }

    const userId = session.userId;
    console.log(`[QUICK-ADD-JOB] User ${userId} attempting to add job`);

    // Rate limiting by user ID
    const rateLimitResult = checkRateLimit(`job-quick-add:${userId}`, RATE_LIMITS.JOB_QUICK_ADD);

    if (!rateLimitResult.success) {
      const resetInMinutes = Math.ceil((rateLimitResult.resetAt - Date.now()) / 60000);
      console.warn(`[QUICK-ADD-JOB] Rate limit exceeded for user ${userId}`);
      return NextResponse.json(
        {
          success: false,
          error: true,
          code: "RATE_LIMIT_EXCEEDED",
          message: `You've reached the hourly limit for adding jobs. Please try again in ${resetInMinutes} minutes.`,
        },
        {
          status: 429,
          headers: {
            "X-RateLimit-Remaining": rateLimitResult.remaining.toString(),
            "X-RateLimit-Reset": rateLimitResult.resetAt.toString(),
          }
        }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const validationResult = quickAddJobSchema.safeParse(body);

    if (!validationResult.success) {
      console.error(
        `[QUICK-ADD-JOB] Validation failed for user ${userId}:`,
        validationResult.error.issues
      );
      return NextResponse.json(
        {
          success: false,
          error: true,
          code: "VALIDATION_ERROR",
          message: "Please check your input and try again.",
          details: validationResult.error.issues,
        },
        { status: 400 }
      );
    }

    const { title, company, location, salary, description, url, source } =
      validationResult.data;

    // Check for duplicate: same user, same company, same job title within last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const existingJob = await prisma.jobApplication.findFirst({
      where: {
        userId,
        company: company,
        jobTitle: title,
        createdAt: {
          gte: thirtyDaysAgo,
        },
      },
    });

    if (existingJob) {
      console.warn(
        `[QUICK-ADD-JOB] Duplicate job detected for user ${userId}: ${company} - ${title}`
      );
      return NextResponse.json(
        {
          success: false,
          error: true,
          code: "DUPLICATE_JOB",
          message:
            "You already added this job recently. Check your job tracker to avoid duplicates.",
          existingJobId: existingJob.id,
        },
        { status: 409 }
      );
    }

    // Create job application
    let createdJob;
    let retries = 0;
    const maxRetries = 3;

    while (retries < maxRetries) {
      try {
        createdJob = await prisma.jobApplication.create({
          data: {
            userId,
            company: company.trim(),
            jobTitle: title.trim(),
            location: location.trim(),
            salary: salary ? salary.trim() : null,
            jobDescription: description ? description.trim() : null,
            jobUrl: url || null,
            applicationSource: source || "EXTENSION",
            status: "GREEN", // Default to active status
            priority: "MEDIUM", // Default priority
            dateSaved: new Date(),
          },
          select: {
            id: true,
            company: true,
            jobTitle: true,
            location: true,
            salary: true,
            jobDescription: true,
            jobUrl: true,
            applicationSource: true,
            status: true,
            priority: true,
            dateSaved: true,
            createdAt: true,
          },
        });

        console.log(
          `[QUICK-ADD-JOB] ✅ Job created successfully for user ${userId}: ${createdJob.id}`
        );
        break;
      } catch (dbError: any) {
        retries++;
        console.error(
          `[QUICK-ADD-JOB] Database error on attempt ${retries}/${maxRetries}:`,
          dbError
        );

        if (retries >= maxRetries) {
          console.error(
            `[QUICK-ADD-JOB] ❌ Failed to create job after ${maxRetries} attempts for user ${userId}`
          );
          return NextResponse.json(
            {
              success: false,
              error: true,
              code: "DATABASE_ERROR",
              message:
                "Failed to save the job. Please try again or contact support.",
            },
            { status: 500 }
          );
        }

        // Exponential backoff: 100ms, 200ms, 400ms
        await new Promise((resolve) =>
          setTimeout(resolve, 100 * Math.pow(2, retries - 1))
        );
      }
    }

    if (!createdJob) {
      console.error(
        `[QUICK-ADD-JOB] ❌ Job creation failed unexpectedly for user ${userId}`
      );
      return NextResponse.json(
        {
          success: false,
          error: true,
          code: "UNKNOWN_ERROR",
          message: "Failed to save the job. Please try again.",
        },
        { status: 500 }
      );
    }

    console.log(
      `[QUICK-ADD-JOB] ✅ Successfully added job for user ${userId}: ${company} - ${title}`
    );

    return NextResponse.json(
      {
        success: true,
        message: "Job added successfully!",
        job: createdJob,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("[QUICK-ADD-JOB] ❌ Unexpected error:", error);
    return NextResponse.json(
      {
        success: false,
        error: true,
        code: "INTERNAL_ERROR",
        message: "An unexpected error occurred. Please try again.",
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
