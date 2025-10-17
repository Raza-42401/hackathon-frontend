"use client";

import { useState } from "react";

// Mock data (replace with real data when backend is re-added)
const mockSubmissions = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    phone: "03001234567",
    subject: "Inquiry",
    message: "I have a question about your products.",
    created_at: "2025-10-01T10:00:00Z",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "03109876543",
    subject: "Support",
    message: "Need help with my order.",
    created_at: "2025-10-02T12:30:00Z",
  },
];

export default function ContactSubmissions() {
  const [submissions] = useState(mockSubmissions); // Static mock data
  const [loading] = useState(false); // No real loading

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto shadow-lg">
        <table className="w-full border border-gray-300 rounded-xl overflow-hidden">
          <thead className="bg-white">
            {[1, 2, 3].map((_, index) => (
              <tr key={index} className="animate-pulse">
                <td className="px-6 py-4 whitespace-nowrap border border-gray-200">
                  <div className="h-4 bg-gray-300 rounded w-12"></div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap border border-gray-200">
                  <div className="h-4 bg-gray-300 rounded w-24"></div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap border border-gray-200">
                  <div className="h-4 bg-gray-300 rounded w-48"></div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap border border-gray-200">
                  <div className="h-4 bg-gray-300 rounded w-28"></div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap border border-gray-200">
                  <div className="h-4 bg-gray-300 rounded w-96"></div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap border border-gray-200">
                  <div className="h-4 bg-gray-300 rounded w-32"></div>
                </td>
              </tr>
            ))}
          </thead>
        </table>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Contact Data</h1>

      <div className="rounded-xl shadow-sm border border-gray-300 overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 text-nowrap">
          <thead className="bg-gray-100 text-xs uppercase text-gray-600">
            <tr>
              <th className="px-6 py-3 border border-gray-300">S.No</th>
              <th className="px-6 py-3 border border-gray-300">Name</th>
              <th className="px-6 py-3 border border-gray-300">Email</th>
              <th className="px-6 py-3 border border-gray-300">Phone</th>
              <th className="px-6 py-3 border border-gray-300">Subject</th>
              <th className="px-6 py-3 border border-gray-300">Message</th>
              <th className="px-6 py-3 border border-gray-300">Submitted At</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {submissions.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                  No submissions found. 😊
                </td>
              </tr>
            ) : (
              submissions.map((submission, index) => (
                <tr
                  key={submission.id}
                  className="hover:bg-gray-100 cursor-pointer transition-colors duration-200"
                >
                  <td className="px-6 py-4 border border-gray-300 font-semibold">{index + 1}</td>
                  <td className="px-6 py-4 font-medium text-gray-900 border border-gray-300">{submission.name}</td>
                  <td className="px-6 py-4 border border-gray-300">{submission.email}</td>
                  <td className="px-6 py-4 border border-gray-300">{submission.phone}</td>
                  <td className="px-6 py-4 border border-gray-300">
                    {submission.subject.charAt(0).toUpperCase() + submission.subject.slice(1)}
                  </td>
                  <td className="px-6 py-4 border border-gray-300">
                    <div className="max-w-xs truncate">{submission.message}</div>
                  </td>
                  <td className="px-6 py-4 border border-gray-300">
                    {new Date(submission.created_at).toLocaleString("en-PK", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}