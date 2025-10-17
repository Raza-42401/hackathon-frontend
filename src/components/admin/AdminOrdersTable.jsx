"use client";

import React from "react";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";
import { useState, useCallback } from "react";

// Mock data (replace with real data when backend is re-added)
const mockOrders = [
  {
    id: "1",
    name: "John Doe",
    phone: "03001234567",
    address: "123 Main St",
    city: "Karachi",
    instructions: "Leave at doorstep",
    created_at: "2025-10-01T10:00:00Z",
    total: "3500",
    status: "Pending",
    items: [
      {
        id: "item1",
        name: "Whey Protein",
        size: "1kg",
        image: "/Images/placeholder.png",
        price: 3000,
        flavour: "Chocolate",
        serving: "30 servings",
        quantity: 1,
      },
      {
        id: "item2",
        name: "Creatine",
        size: "300g",
        image: "/Images/placeholder.png",
        price: 500,
        flavour: null,
        serving: null,
        quantity: 2,
      },
    ],
    user_id: "user1",
    subtotal: "3500",
    discount: "0",
    payment_method: "cash_on_delivery",
  },
  {
    id: "2",
    name: "Jane Smith",
    phone: "03109876543",
    address: "456 Elm St",
    city: "Lahore",
    instructions: null,
    created_at: "2025-10-02T12:30:00Z",
    total: "800",
    status: "Approved",
    items: [
      {
        id: "item3",
        name: "Vitamin C",
        size: "100 tabs",
        image: "/Images/placeholder.png",
        price: 800,
        flavour: null,
        serving: null,
        quantity: 1,
      },
    ],
    user_id: "user2",
    subtotal: "800",
    discount: "0",
    payment_method: "credit_card",
  },
];

// Utility to mimic cn() for conditional class names
const cn = (...classes) => classes.filter(Boolean).join(" ");

// Pagination Component
const Pagination = ({ currentPage = 1, totalPages = 5, onPageChange }) => {
  return (
    <div className="flex items-center justify-center gap-2 mx-2 my-10">
      {/* Prev Button */}
      <button
        disabled={currentPage === 1}
        className={`p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition ${
          currentPage === 1 ? "opacity-50 cursor-not-allowed dark:bg-white" : ""
        }`}
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
      >
        <BiChevronLeft size={22} className="text-black" />
      </button>

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          className={`w-9 h-9 rounded-full text-sm font-medium border transition-all ${
            page === currentPage
              ? "bg-black text-white border-black dark:border-white"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
          }`}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}

      {/* Next Button */}
      <button
        disabled={currentPage === totalPages}
        className={`p-2 rounded-full border border-gray-500 hover:bg-gray-100 transition ${
          currentPage === totalPages ? "opacity-50 cursor-not-allowed dark:bg-white" : ""
        }`}
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
      >
        <BiChevronRight size={22} className="text-black" />
      </button>
    </div>
  );
};

// Main Component
export default function AdminOrdersTable() {
  const [orders] = useState(mockOrders); // Static mock data
  const [loading] = useState(false); // No real loading
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.ceil(orders.length / pageSize); // Simple client-side calc

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const handleStatusChange = useCallback((orderId, newStatus) => {
    // UI-only state update (no persistence)
    alert(`Order #${orderId} status changed to ${newStatus} (UI only).`);
  }, []);

  const formattedOrders = orders.map((order) => {
    const subtotal = parseFloat(order.subtotal?.toString().replace(/,/g, "")) || 0;
    const discount = parseFloat(order.discount?.toString().replace(/,/g, "")) || 0;
    const total = parseFloat(order.total?.toString().replace(/,/g, "")) || 0;

    return {
      ...order,
      // Format date
      formattedDate: new Date(order.created_at).toLocaleDateString("en-PK"),
      // Format subtotal
      formattedSubtotal: new Intl.NumberFormat("en-PK", {
        style: "currency",
        currency: "PKR",
        maximumFractionDigits: 0,
      }).format(subtotal),
      // Format discount
      formattedDiscount: new Intl.NumberFormat("en-PK", {
        style: "currency",
        currency: "PKR",
        maximumFractionDigits: 0,
      }).format(discount),
      // Format total
      formattedTotal: new Intl.NumberFormat("en-PK", {
        style: "currency",
        currency: "PKR",
        maximumFractionDigits: 0,
      }).format(total),
      // Format payment method
      formattedPaymentMethod: order.payment_method
        ? order.payment_method
            .split("_")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")
        : "N/A",
      // Join item names
      itemNames:
        order.items && order.items.length > 0
          ? order.items.map((item) => item.name).join(", ")
          : "N/A",
      // Join item flavours
      formattedFlavours:
        order.items && order.items.length > 0
          ? order.items.map((item) => item.flavour?.trim() || "N/A").join(", ")
          : "N/A",
      // Join item servings
      formattedServings:
        order.items && order.items.length > 0
          ? order.items.map((item) => item.serving || "N/A").join(", ")
          : "N/A",
      // Join item sizes
      formattedSizes:
        order.items && order.items.length > 0
          ? order.items.map((item) => item.size?.trim() || "N/A").join(", ")
          : "N/A",
      // Join item quantities
      formattedQuantities:
        order.items && order.items.length > 0
          ? order.items.map((item) => item.quantity).join(", ")
          : "N/A",
    };
  });

  if (loading) {
    return (
      <div className="shadow-lg">
        <table className="w-full border border-gray-300 rounded-xl overflow-hidden">
          <thead className="bg-white">
            {[1, 2, 3].map((_, index) => (
              <tr key={index} className="animate-pulse">
                <td className="px-6 py-4 whitespace-nowrap border border-gray-200">
                  <div className="h-4 bg-gray-300 rounded w-24"></div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap border border-gray-200">
                  <div className="h-4 bg-gray-300 rounded w-48"></div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap border border-gray-200">
                  <div className="h-4 bg-gray-300 rounded w-48"></div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap border border-gray-200">
                  <div className="h-4 bg-gray-300 rounded w-96"></div>
                </td>
              </tr>
            ))}
          </thead>
        </table>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Manage Orders</h1>
      {formattedOrders.length === 0 ? (
        <p className="text-gray-500">No orders found.</p>
      ) : (
        <>
          <div className="bg-white rounded-xl shadow-sm overflow-x-auto text-nowrap">
            <table className="w-full divide-y divide-gray-200">
              <thead className="bg-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">S No</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Product Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Flavour</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Serving</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Size</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Quantity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Phone</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Address</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">City</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Instructions</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Ordered At</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Subtotal</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Discount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Payment Method</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 border border-gray-300 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {formattedOrders.map((order, index) => (
                  <tr key={order.id} className="hover:bg-gray-100 cursor-pointer transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border border-gray-300">{((currentPage - 1) * pageSize) + index + 1}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.itemNames}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.formattedFlavours}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.formattedServings}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.formattedSizes}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.formattedQuantities}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.phone}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.address}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.city}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.instructions || "N/A"}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">
                      {new Date(order.created_at).toLocaleString("en-PK", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.formattedSubtotal}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.formattedDiscount}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.formattedTotal}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border border-gray-300">{order.formattedPaymentMethod}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <select
                        value={order.status || "Pending"}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={cn(
                          "px-2 py-1 rounded-full cursor-pointer text-xs font-medium border border-gray-300 focus:ring-2 focus:ring-indigo-300",
                          order.status === "Approved" ? "bg-green-100 text-green-800" : 
                          order.status === "Rejected" ? "bg-red-100 text-red-800" : 
                          order.status === "Dispatched" ? "bg-blue-100 text-blue-800" :
                          order.status === "Delivered" ? "bg-purple-100 text-purple-800" :
                          "bg-yellow-100 text-yellow-800"
                        )}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
}