import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth/session";
import prisma from "@/lib/db";
import { z } from "zod";

// Validation schema for profile update
const profileUpdateSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(100),
  lastName: z.string().min(1, "Last name is required").max(100),
  phone: z.string().optional(),
  gender: z.enum(["MALE", "FEMALE", "NON_BINARY", "PREFER_NOT_TO_SAY"]).optional().nullable(),
  yearsInIndustry: z.number().int().min(0).max(50).optional().nullable(),
  currentIndustry: z.string().max(100).optional().nullable(),
  careerGoal: z.enum(["SAME_INDUSTRY", "NEW_INDUSTRY", "CERTIFICATION"]).optional().nullable(),
  profileCompleted: z.boolean().optional(),
});

// Combined schema for the full onboarding update
const onboardingUpdateSchema = z.object({
  profile: profileUpdateSchema,
});

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Get user
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Get profile separately
    const profile = await prisma.profile.findUnique({
      where: { userId: session.userId },
    });

    return NextResponse.json({
      success: true,
      profile: profile ? {
        ...profile,
        email: user.email,
      } : null,
    });
  } catch (error) {
    console.error("Get profile error:", error);
    return NextResponse.json(
      { error: "Failed to fetch profile" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  let currentStep = "initializing";

  try {
    currentStep = "checking session";
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    currentStep = "parsing request body";
    const body = await request.json();

    currentStep = "validating input";
    const validationResult = onboardingUpdateSchema.safeParse(body);
    if (!validationResult.success) {
      const errors = validationResult.error.flatten();
      console.error("Validation errors:", errors);
      return NextResponse.json(
        { error: "Invalid input", details: errors },
        { status: 400 }
      );
    }

    const { profile: profileData } = validationResult.data;

    currentStep = "finding existing profile";
    let profile = await prisma.profile.findUnique({
      where: { userId: session.userId },
    });

    if (profile) {
      currentStep = "updating profile";
      profile = await prisma.profile.update({
        where: { userId: session.userId },
        data: {
          firstName: profileData.firstName,
          lastName: profileData.lastName,
          phone: profileData.phone || null,
          gender: profileData.gender || null,
          yearsInIndustry: profileData.yearsInIndustry ?? null,
          currentIndustry: profileData.currentIndustry || null,
          careerGoal: profileData.careerGoal || null,
          profileCompleted: profileData.profileCompleted ?? true,
        },
      });
    } else {
      currentStep = "creating profile";
      profile = await prisma.profile.create({
        data: {
          userId: session.userId,
          firstName: profileData.firstName,
          lastName: profileData.lastName,
          phone: profileData.phone || null,
          gender: profileData.gender || null,
          yearsInIndustry: profileData.yearsInIndustry ?? null,
          currentIndustry: profileData.currentIndustry || null,
          careerGoal: profileData.careerGoal || null,
          profileCompleted: profileData.profileCompleted ?? true,
        },
      });
    }

    return NextResponse.json({
      success: true,
      profile,
    });
  } catch (error: unknown) {
    console.error(`Profile update error at step "${currentStep}":`, error);

    // Extract error message
    let errorMessage = "Unknown error";
    if (error instanceof Error) {
      errorMessage = error.message;
    } else if (typeof error === "object" && error !== null) {
      const err = error as Record<string, unknown>;
      errorMessage = String(err.message || err.code || JSON.stringify(err));
    } else if (typeof error === "string") {
      errorMessage = error;
    }

    return NextResponse.json(
      {
        error: `Failed at ${currentStep}: ${errorMessage}`,
        step: currentStep,
      },
      { status: 500 }
    );
  }
}
