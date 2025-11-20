"use client"; // Needed because we use dynamic links/buttons

import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black font-sans">
      <main className="flex flex-col items-center justify-center w-full max-w-4xl p-16 bg-white dark:bg-zinc-900 rounded-lg shadow-lg space-y-12">
        {/* Logo */}
        <Image src="/next.svg" alt="Logo" width={120} height={40} className="dark:invert" />

        {/* Heading */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-black dark:text-zinc-50">
            Classroom Management
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
            Students submit assignments online. Professors review and manage submissions.
          </p>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 w-full max-w-md">
          {/* Student */}
          <Link
            href="/login/student"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-center"
          >
            Student Login
          </Link>
          <Link
            href="/signup/student"
            className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-100 text-center"
          >
            Student Signup
          </Link>

          {/* Professor */}
          <Link
            href="/login/professor"
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-center"
          >
            Professor Login
          </Link>
          <Link
            href="/signup/professor"
            className="px-4 py-2 border border-green-600 text-green-600 rounded hover:bg-green-100 text-center"
          >
            Professor Signup
          </Link>
        </div>
      </main>
    </div>
  );
}
