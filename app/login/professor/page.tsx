"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfessorLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      setMessage("Please fill in all fields.");
      return;
    }

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: "professor" }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push("/dashboard/professor"); // redirect after login
      } else {
        setMessage(data.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-900 font-sans">
      <div className="bg-white dark:bg-zinc-800 p-8 rounded-lg shadow-md w-full max-w-md space-y-6">
        <h1 className="text-2xl font-bold text-center text-black dark:text-zinc-50">Professor Login</h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border rounded bg-zinc-50 dark:bg-zinc-700 text-black dark:text-white"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border rounded bg-zinc-50 dark:bg-zinc-700 text-black dark:text-white"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-green-600 text-white p-3 rounded hover:bg-green-700 transition"
        >
          Login
        </button>

        {message && <p className="text-red-500 text-center">{message}</p>}
      </div>
    </div>
  );
}
