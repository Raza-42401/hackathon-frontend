"use client";

import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

// Mock data (replace with real data when backend is re-added)
const mockCoupons = [
  { id: "1", code: "SUMMER20", discount: 20 },
  { id: "2", code: "WINTER10", discount: 10 },
];

// CouponGenerator Component
const CouponGenerator = () => {
  const [couponName, setCouponName] = useState("");
  const [discountPercentage, setDiscountPercentage] = useState("");
  const [coupon, setCoupon] = useState(null); // Current generated coupon
  const [coupons, setCoupons] = useState(mockCoupons); // Static mock coupons
  const [isGenerating, setIsGenerating] = useState(false);
  const [loading] = useState(false); // No real loading
  const [error, setError] = useState(null);
  const [editingCoupon, setEditingCoupon] = useState(null);

  // Generate a coupon (UI only)
  const generateCoupon = () => {
    if (!couponName.trim() || !discountPercentage || isNaN(Number(discountPercentage))) {
      setError("Enter valid coupon name and discount percentage!");
      alert("Invalid coupon name or discount!");
      return;
    }
    setIsGenerating(true);
    setError(null);
    const newCoupon = {
      code: couponName.toUpperCase(),
      discount: Number(discountPercentage),
      saved: false,
    };
    setCoupon(newCoupon);
    setIsGenerating(false);
    alert("Coupon generated successfully (UI only)!");
  };

  // Save coupon (UI only)
  const handleSave = () => {
    if (!coupon) {
      setError("No coupon to save!");
      alert("No coupon to save!");
      return;
    }
    setIsGenerating(true);
    setCoupons((prev) => [
      ...prev,
      { id: `mock-${Date.now()}`, code: coupon.code, discount: coupon.discount },
    ]);
    setCoupon(null);
    setCouponName("");
    setDiscountPercentage("");
    setIsGenerating(false);
    alert("Coupon saved locally (UI only)!");
  };

  // Edit coupon (UI only)
  const handleEdit = (c) => {
    setEditingCoupon(c);
    setCouponName(c.code);
    setDiscountPercentage(c.discount.toString());
    setCoupon(null);
    alert(`Editing coupon: ${c.code} (UI only)`);
  };

  // Update coupon (UI only)
  const handleUpdate = () => {
    if (!editingCoupon || !couponName.trim() || !discountPercentage || isNaN(Number(discountPercentage))) {
      setError("Enter valid coupon name and discount percentage!");
      alert("Invalid coupon name or discount!");
      return;
    }
    setIsGenerating(true);
    setCoupons((prev) =>
      prev.map((c) =>
        c.id === editingCoupon.id
          ? { ...c, code: couponName.toUpperCase(), discount: Number(discountPercentage) }
          : c
      )
    );
    setEditingCoupon(null);
    setCouponName("");
    setDiscountPercentage("");
    setIsGenerating(false);
    alert("Coupon updated locally (UI only)!");
  };

  // Delete coupon (UI only)
  const handleDelete = (id) => {
    setIsGenerating(true);
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    if (coupon && coupon.id === id) {
      setCoupon(null);
    }
    setIsGenerating(false);
    alert("Coupon deleted locally (UI only)!");
  };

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
                  <div className="h-4 bg-gray-300 rounded w-96"></div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap border border-gray-200">
                  <div className="h-4 bg-gray-300 rounded w-28"></div>
                </td>
              </tr>
            ))}
          </thead>
        </table>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-md text-black dark:text-black">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Coupons Management</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Coupon Name
          </label>
          <input
            type="text"
            value={couponName}
            onChange={(e) => setCouponName(e.target.value)}
            placeholder="Enter coupon name (e.g., SUMMER)"
            className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Discount Percentage
          </label>
          <input
            type="number"
            value={discountPercentage}
            onChange={(e) => setDiscountPercentage(e.target.value)}
            placeholder="Enter discount % (e.g., 20)"
            className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button
          onClick={editingCoupon ? handleUpdate : generateCoupon}
          disabled={isGenerating || !couponName.trim() || !discountPercentage}
          className="w-full p-2 bg-black text-white rounded-lg text-sm hover:bg-gray-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isGenerating ? "Processing..." : editingCoupon ? "Update Coupon" : "Generate Coupon"}
        </button>
        {coupon && (
          <div className="mt-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Generated Coupon</h3>
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 flex justify-between items-center">
              <span className={coupon.saved ? "text-green-600 font-medium" : "text-gray-700"}>
                {coupon.code}
              </span>
              {!coupon.saved ? (
                <button
                  onClick={handleSave}
                  className="ml-2 text-green-600 hover:text-green-800 transition-colors"
                >
                  Save
                </button>
              ) : (
                <div>
                  <button
                    onClick={() => handleEdit({ id: coupon.id, code: coupon.code, discount: coupon.discount })}
                    className="ml-2 text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    <FaEdit className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(coupon.id)}
                    className="ml-2 text-red-600 hover:text-red-800 transition-colors"
                  >
                    <FaTrash className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
        {coupons.length > 0 && (
          <div className="mt-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Saved Coupons</h3>
            <div className="space-y-2">
              {coupons.map((c) => (
                <div key={c.id} className="bg-gray-50 p-3 rounded-lg border border-gray-200 flex justify-between items-center">
                  <span className="text-gray-700">{c.code} ({c.discount}% OFF)</span>
                  <div>
                    <button
                      onClick={() => handleEdit(c)}
                      className="ml-2 text-black hover:text-green-500 transition-colors"
                    >
                      <FaEdit className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(c.id)}
                      className="ml-2 text-red-600 hover:text-red-800 transition-colors"
                    >
                      <FaTrash className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CouponGenerator;