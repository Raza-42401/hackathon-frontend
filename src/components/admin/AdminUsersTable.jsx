"use client";

import { useState, useEffect } from "react";
import { FaTrash, FaBan, FaCheck } from "react-icons/fa";
import Pagination from "../user/Pagination"; // Assuming this is your existing Pagination component
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient(); // Create a client for QueryClientProvider

export default function UsersTableWrapper() {
  return (
    <QueryClientProvider client={queryClient}>
      <UsersTable />
    </QueryClientProvider>
  );
}

function UsersTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;
  const queryClientInstance = useQueryClient();

  // Fetch users from backend
  const { data, isLoading: loading, error } = useQuery({
    queryKey: ["users", currentPage, searchTerm, sortOrder],
    queryFn: async () => {
      const token = document.cookie.split("; ").find((row) => row.startsWith("token="))?.split("=")[1];
      if (!token) {
        throw new Error("No token found");
      }
      const response = await fetch(
        `http://localhost:5000/api/admin/users?page=${currentPage}&limit=${usersPerPage}&search=${searchTerm}&sort=${sortOrder}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || "Failed to fetch users");
      }
      return response.json();
    },
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });

  const users = data?.users || [];
  const totalUsers = data?.total || 0;
  const totalPages = Math.ceil(totalUsers / usersPerPage);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Mutation for block/unblock user
  const blockMutation = useMutation({
    mutationFn: async (id) => {
      console.log("Attempting to block user with ID:", id); // Debug log
      const token = document.cookie.split("; ").find((row) => row.startsWith("token="))?.split("=")[1];
      if (!token) {
        throw new Error("No token found");
      }
      const response = await fetch(`http://localhost:5000/api/admin/users/${id}/block`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ blocked: !users.find((u) => u._id === id)?.blocked }), // Toggle based on current state
      });
      const result = await response.json();
      console.log("Block API Response:", result); // Debug response
      if (!response.ok) {
        throw new Error(result.message || "Failed to block/unblock user");
      }
      return result;
    },
    onMutate: (id) => {
      // Optimistic update
      const previousUsers = queryClientInstance.getQueryData(["users", currentPage, searchTerm, sortOrder]);
      queryClientInstance.setQueryData(["users", currentPage, searchTerm, sortOrder], (old) => {
        if (!old) return old;
        return {
          ...old,
          users: old.users.map((user) =>
            user._id === id ? { ...user, blocked: !user.blocked } : user
          ),
        };
      });
      return { previousUsers };
    },
    onError: (err, id, context) => {
      toast.error(`Error: ${err.message}`);
      queryClientInstance.setQueryData(["users", currentPage, searchTerm, sortOrder], context.previousUsers);
    },
    onSuccess: (data) => {
      toast.success("User block status updated successfully!");
      // Update UI with backend response immediately
      queryClientInstance.setQueryData(["users", currentPage, searchTerm, sortOrder], (old) => {
        if (!old) return old;
        return {
          ...old,
          users: old.users.map((user) =>
            user._id === data.user._id ? { ...user, blocked: data.user.blocked } : user
          ),
        };
      });
    },
  });

  // Mutation for delete user
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const token = document.cookie.split("; ").find((row) => row.startsWith("token="))?.split("=")[1];
      if (!token) {
        throw new Error("No token found");
      }
      const response = await fetch(`http://localhost:5000/api/admin/users/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || "Failed to delete user");
      }
      return response.json();
    },
    onSuccess: () => {
      toast.success("User deleted successfully!");
      queryClientInstance.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`);
    },
  });

  // Current page users (from API)
  const currentUsers = users;

  return (
    <div className="max-w-4xl mx-auto text-black dark:text-black">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Manage Users</h1>

      {/* Search Input and Sort */}
      <div className="mb-4 flex items-center gap-4">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // Reset to first page on search
          }}
          className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <select
          value={sortOrder}
          onChange={(e) => {
            setSortOrder(e.target.value);
            setCurrentPage(1); // Reset to first page on sort
          }}
          className="p-2 border border-gray-300 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          <option value="">Sort by Name</option>
          <option value="asc">A to Z</option>
          <option value="desc">Z to A</option>
        </select>
      </div>

      {loading ? (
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
                    <div className="h-4 bg-gray-300 rounded w-24"></div>
                  </td>
                </tr>
              ))}
            </thead>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200 text-nowrap border border-gray-300">
            <thead className="bg-gray-200 text-black">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase border border-gray-300 tracking-wider">
                  S.No
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase border border-gray-300 tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase border border-gray-300 tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase border border-gray-300 tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentUsers.length > 0 ? (
                currentUsers.map((user, index) => (
                  <tr
                    key={user._id}
                    className="hover:bg-gray-100 cursor-pointer transition-colors duration-200"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm border border-gray-300 text-gray-900">
                      {(currentPage - 1) * usersPerPage + index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm border border-gray-300 text-gray-900">
                      {user.name || "N/A"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm border border-gray-300 text-gray-500">
                      {user.email || "N/A"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm border border-gray-300 font-medium">
                      <button
                        className={`mr-4 ${
                          user.blocked
                            ? "text-green-600 hover:text-green-900"
                            : "text-red-600 hover:text-red-900"
                        }`}
                        onClick={() => blockMutation.mutate(user._id)}
                        disabled={blockMutation.isLoading}
                      >
                        {blockMutation.isLoading ? (
                          <span className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></span>
                        ) : user.blocked ? (
                          <FaCheck className="w-5 h-5" />
                        ) : (
                          <FaBan className="w-5 h-5" />
                        )}
                      </button>
                      <button
                        className="text-red-600 hover:text-red-900"
                        onClick={() => deleteMutation.mutate(user._id)}
                        disabled={deleteMutation.isLoading}
                      >
                        {deleteMutation.isLoading ? (
                          <span className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></span>
                        ) : (
                          <FaTrash className="w-5 h-5" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
}

// ... (ToastContainer and rest remain the same)
<ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="light" />