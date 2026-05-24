import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth/session";
import prisma from "@/lib/db";

export const metadata: Metadata = {
  title: "Admin Dashboard - Career Forward",
  description: "Career Forward administrative dashboard",
};

export default async function CFAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Verify authentication
  const session = await getCurrentSession();
  if (!session) {
    redirect("/");
  }

  // Verify admin role
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { role: true },
  });

  if (!user || user.role !== "ADMIN") {
    redirect("/");
  }

  return <>{children}</>;
}
