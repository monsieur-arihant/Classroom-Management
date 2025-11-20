// app/dashboard/professor/page.tsx
import { getUserFromToken } from "@/utils/auth";
import ProfessorDashboardClient from "@/app/dashboard/professor/ProfessorDashboardClient";

import { redirect } from "next/navigation";

export default function ProfessorDashboardPage() {
  const user = getUserFromToken();

  if (!user) redirect("/login");
  if (user.role !== "professor") redirect("/dashboard/student");

  return <ProfessorDashboardClient />;
}
