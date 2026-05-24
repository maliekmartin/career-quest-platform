import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard - Career Forward",
  description: "Career Forward administrative dashboard",
};

export default function CFAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
