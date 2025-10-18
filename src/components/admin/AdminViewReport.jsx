"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function ViewReport() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

    const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get(`${API_BASE}/upload`);
        setReports(res.data);
      } catch (err) {
        alert("Failed to fetch reports");
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, [API_BASE]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-700 text-lg">Loading reports...</p>
      </div>
    );
  }

  if (!reports.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-700 text-lg">No reports uploaded yet.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-2xl font-bold mb-6">View Medical Reports</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <div key={report._id} className="bg-white p-4 rounded-xl shadow-md">
            <p className="text-gray-700 font-medium">{report.filename}</p>
            <iframe
              src={report.url}
              title={report.filename}
              className="w-full h-64 mt-2 rounded-lg"
            ></iframe>
            <p className="text-gray-500 mt-2 text-sm">
              Uploaded at: {new Date(report.uploadedAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
