"use client";

import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

// Mock data for sales by product category (e-commerce context)
const mockSalesData = [
  { name: "Electronics", value: 45000 },
  { name: "Clothing", value: 30000 },
  { name: "Accessories", value: 15000 },
  { name: "Home & Garden", value: 10000 },
];

// Colors for pie chart segments
const COLORS = ["#4f46e5", "#22c55e", "#f97316", "#ef4444"];

export default function SalesByCategoryPieChart() {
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
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Sales by Category</h1>
      <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-300">
        <div className="w-full h-[300px] sm:h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={mockSalesData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
              >
                {mockSalesData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `Rs ${value.toLocaleString("en-PK")}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}