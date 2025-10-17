"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// Mock data for monthly sales (replace with real data when backend is re-added)
const mockMonthlySales = [
  { month: "Jan", sales: 50000 },
  { month: "Feb", sales: 60000 },
  { month: "Mar", sales: 45000 },
  { month: "Apr", sales: 70000 },
  { month: "May", sales: 80000 },
  { month: "Jun", sales: 65000 },
  { month: "Jul", sales: 90000 },
  { month: "Aug", sales: 55000 },
  { month: "Sep", sales: 75000 },
  { month: "Oct", sales: 85000 },
  { month: "Nov", sales: 60000 },
  { month: "Dec", sales: 95000 },
];

export default function AdminSalesChart() {
  const [loading] = useState(false); // No real loading

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <div className="animate-pulse bg-gray-300 h-[350px] rounded-xl"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Monthly Sales Overview</h1>
      <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md">
        <div className="w-full h-[300px] sm:h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={mockMonthlySales}
              margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="#8884d8" />
              <YAxis tickFormatter={(value) => `Rs ${value}`} />
              <Tooltip formatter={(value) => [`Rs ${value}`, "Sales"]} />
              <Bar dataKey="sales" fill="#4f46e5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}