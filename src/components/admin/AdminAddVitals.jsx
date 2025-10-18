"use client";

import { useState } from "react";
import axios from "axios";

export default function AdminAddVitals() {
  const [bp, setBp] = useState("");
  const [sugar, setSugar] = useState("");
  const [weight, setWeight] = useState("");
  const [loading, setLoading] = useState(false);

  const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

  const handleAdd = async () => {
    if (!bp || !sugar || !weight) return alert("All fields are required!");

    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/vitals/add`, {
        bp,
        sugar,
        weight,
      });
      alert(res.data.message);
      setBp(""); 
      setSugar(""); 
      setWeight("");
    } catch (err) {
      alert("Failed to add vitals");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Add Patient Vitals</h1>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="BP (e.g., 120/80)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            value={bp}
            onChange={(e) => setBp(e.target.value)}
          />
          <input
            type="text"
            placeholder="Sugar (mg/dL)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            value={sugar}
            onChange={(e) => setSugar(e.target.value)}
          />
          <input
            type="text"
            placeholder="Weight (kg)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>
        <button
          onClick={handleAdd}
          disabled={loading}
          className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-60"
        >
          {loading ? "Adding..." : "Add Vitals"}
        </button>
      </div>
    </div>
  );
}
