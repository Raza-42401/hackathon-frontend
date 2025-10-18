"use client";

import { useState, useEffect } from "react";
import axios from "axios";

export default function AdminUploadReport() {
  const [file, setFile] = useState(null);
  const [reports, setReports] = useState([]);

  const fetchReports = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/upload`);
      setReports(res.data);
    } catch (err) {
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleUpload = async () => {
    if (!file) return alert("Please select a file first!");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(`Uploaded: ${res.data.filename}`);
      setFile(null);
      fetchReports();
    } catch (err) {
      alert("Upload failed");
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-6">Upload Medical Report</h1>
        <input
          type="file"
          accept=".pdf,.jpg,.png"
          onChange={(e) => setFile(e.target.files[0])}
          className="mb-4 w-full"
        />
        <button
          onClick={handleUpload}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors mb-6"
        >
          Upload
        </button>

        <h2 className="text-xl font-semibold mb-4">Uploaded Reports</h2>
        {reports.length === 0 && <p>No reports uploaded yet.</p>}
        {reports.map((r) => (
          <div key={r._id} className="bg-white p-4 rounded-xl shadow-md mb-2">
            <p className="font-medium">{r.filename}</p>
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
              View
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
