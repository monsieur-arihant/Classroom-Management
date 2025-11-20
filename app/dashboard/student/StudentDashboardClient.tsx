"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function StudentDashboardClient() {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/assignment/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Assignment uploaded successfully!");
        setFile(null);
      } else {
        setMessage(data.message || "Upload failed");
      }
    } catch (error) {
      console.error(error);
      setMessage("Server error");
    }
  };

  return (
    <div>
      <Navbar role="student" />
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">Student Dashboard</h1>
        <p className="mb-6">Upload your assignments here.</p>

        <div className="mb-4">
          <input type="file" onChange={handleFileChange} className="border p-2 rounded" />
        </div>
        <button
          onClick={handleUpload}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Upload Assignment
        </button>

        {message && <p className="mt-4 text-green-600">{message}</p>}
      </div>
    </div>
  );
}
