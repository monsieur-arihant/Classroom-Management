// Server component
import { getUserFromToken } from "@/utils/auth";
import { redirect } from "next/navigation";
import StudentDashboardClient from "@/app/dashboard/student/StudentDashboardClient";

export default function StudentDashboardPage() {
  const user = getUserFromToken();

  if (!user) redirect("/login");
  if (user.role !== "student") redirect("/dashboard/professor");

  return <StudentDashboardClient />;
}
