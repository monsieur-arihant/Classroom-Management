"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";

interface Assignment {
  _id: string;
  studentName: string;
  fileName: string;
  submittedAt: string;
  fileUrl: string;
}

export default function ProfessorDashboardClient() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAssignments() {
      const res = await fetch("/api/assignment/list");
      const data = await res.json();
      setAssignments(data);
      setLoading(false);
    }
    fetchAssignments();
  }, []);

  if (loading) return <p className="p-8">Loading assignments...</p>;

  return (
    <div>
      <Navbar role="professor" />

      <div className="p-8">
        <h1 className="text-3xl font-bold mb-6">Professor Dashboard</h1>
        <table className="min-w-full border border-gray-300 rounded overflow-hidden shadow-md">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 border">Student Name</th>
              <th className="px-4 py-2 border">File Name</th>
              <th className="px-4 py-2 border">Submitted At</th>
              <th className="px-4 py-2 border">Preview</th>
              <th className="px-4 py-2 border">Download/View</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a) => (
              <tr key={a._id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{a.studentName}</td>
                <td className="px-4 py-2 border">{a.fileName}</td>
                <td className="px-4 py-2 border">
                  {new Date(a.submittedAt).toLocaleString()}
                </td>
                <td className="px-4 py-2 border">
                  {a.fileUrl.startsWith("data:image") && (
                    <img
                      src={a.fileUrl}
                      alt={a.fileName}
                      className="max-h-24 max-w-32 object-contain border rounded"
                    />
                  )}
                  {a.fileUrl.startsWith("data:application/pdf") && (
                    <iframe
                      src={a.fileUrl}
                      className="w-48 h-32 border"
                      title={a.fileName}
                    ></iframe>
                  )}
                </td>
                <td className="px-4 py-2 border">
                  <a
                    href={a.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    View/Download
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
