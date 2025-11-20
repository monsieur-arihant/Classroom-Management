"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
  role: "student" | "professor";
}

export default function Navbar({ role }: NavbarProps) {
  const pathname = usePathname();

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <div className="text-xl font-bold">Assignment System</div>

      <div className="space-x-4">
        {role === "student" && (
          <Link
            href="/dashboard/student"
            className={`hover:underline ${pathname === "/dashboard/student" ? "underline" : ""}`}
          >
            Dashboard
          </Link>
        )}

        {role === "professor" && (
          <Link
            href="/dashboard/professor"
            className={`hover:underline ${pathname === "/dashboard/professor" ? "underline" : ""}`}
          >
            Dashboard
          </Link>
        )}

        <Link
          href="/login"
          className="hover:underline text-red-200"
          onClick={() => {
            // Clear token on logout
            document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
          }}
        >
          Logout
        </Link>
      </div>
    </nav>
  );
}
