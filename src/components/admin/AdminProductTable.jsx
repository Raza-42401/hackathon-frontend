"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { FaCheck, FaEdit, FaTrash } from "react-icons/fa";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";
import Image from "next/image";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// Create a client
const queryClient = new QueryClient();

// Pagination component
const Pagination = ({ currentPage = 1, totalPages = 5, onPageChange }) => {
  const pages = useMemo(() => Array.from({ length: totalPages }, (_, i) => i + 1), [totalPages]);

  return (
    <div className="flex items-center justify-center gap-2 mx-2 my-10">
      <button
        disabled={currentPage === 1}
        className={`p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition ${
          currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
        }`}
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
      >
        <BiChevronLeft size={22} className="text-black" />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          className={`w-9 h-9 rounded-full text-sm font-medium border transition-all ${
            page === currentPage
              ? "bg-black text-white border-black"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        className={`p-2 rounded-full border border-gray-500 hover:bg-gray-100 transition ${
          currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
        }`}
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
      >
        <BiChevronRight size={22} className="text-black" />
      </button>
    </div>
  );
};

// Main component wrapped with QueryClientProvider
export default function ProductTableWrapper() {
  return (
    <QueryClientProvider client={queryClient}>
      <ProductTable />
    </QueryClientProvider>
  );
}

function ProductTable() {
  const [editProduct, setEditProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isSaving, setIsSaving] = useState(false);

  const itemsPerPage = 10;
  const queryClientInstance = useQueryClient();

  // Helper to ensure arrays
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const ensureArray = useCallback((value, defaultLength = 5, defaultValue = "") => {
    if (Array.isArray(value)) {
      return value.length >= defaultLength
        ? value.slice(0, defaultLength)
        : [...value, ...Array(defaultLength - value.length).fill(defaultValue)];
    }
    return Array(defaultLength).fill(defaultValue);
  });

  // Fetch products with caching using React Query
  const { data, isLoading: loading, error } = useQuery({
    queryKey: ["products", currentPage, searchQuery],
    queryFn: async () => {
      const token = document.cookie.split("; ").find((row) => row.startsWith("token="))?.split("=")[1];
      if (!token) {
        throw new Error("No token found");
      }
      const response = await fetch(
        `http://localhost:5000/api/products?page=${currentPage}&limit=${itemsPerPage}&search=${searchQuery}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      return response.json();
    },
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const products = data?.products || [];
  const totalPages = Math.ceil((data?.total || 0) / itemsPerPage);

  // Preprocess products for display
  const processedProducts = useMemo(() => {
    return products.map((product) => {
      const firstSizeIndex = ensureArray(product.sizes).findIndex(
        (s, i) => s && !ensureArray(product.deletedSizes)[i]
      );
      const firstSize = firstSizeIndex !== -1 ? ensureArray(product.sizePrices)[firstSizeIndex] || {} : {};
      return {
        ...product,
        firstSize: {
          value: ensureArray(product.sizes)[firstSizeIndex] || "N/A",
          price: firstSize.price ? `Rs. ${firstSize.price}` : "N/A",
          discountPrice: firstSize.discountPrice ? `Rs. ${firstSize.discountPrice}` : "-",
        },
        flavors: ensureArray(product.flavors).join(", ") || "N/A",
        servings: ensureArray(product.servings).join(", ") || "N/A",
        colors: ensureArray(product.colors).join(", ") || "N/A",
      };
    });
  }, [ensureArray, products]);

  // Reset page on search change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

 const handleEdit = useCallback((product) => {
  console.log("Editing product:", product);
  const defaultObj = { price: "", discountPrice: "", fixedPrice: "", savePercent: "" };
  const defaultBool = false;
  const defaultStr = "";

  // Handle thumbnailImages - robust parsing
  let thumbnailImagesArray = [];
  if (Array.isArray(product.thumbnailImages)) {
    thumbnailImagesArray = product.thumbnailImages;
  } else if (typeof product.thumbnailImages === "string") {
    try {
      // Handle stringified array with proper JSON parsing
      const parsed = JSON.parse(product.thumbnailImages.replace(/'/g, '"'));
      thumbnailImagesArray = Array.isArray(parsed) ? parsed : [parsed || defaultStr];
    } catch (e) {
      console.error("Failed to parse thumbnailImages:", e);
      thumbnailImagesArray = [product.thumbnailImages || defaultStr]; // Fallback to single value
    }
  } else {
    thumbnailImagesArray = [product.thumbnailImages || defaultStr]; // Fallback
  }

  // Ensure arrays have exactly 5 items, preserving values
  const sizes = ensureArray(product.sizes, 5, defaultStr);
  const deletedSizes = ensureArray(product.deletedSizes, 5, defaultBool);
  const sizePrices = ensureArray(product.sizePrices, 5, defaultObj);
  const flavorsArray = Array.isArray(product.flavors)
    ? product.flavors
    : product.flavors
    ? product.flavors.split(",").map((f) => f.trim())
    : Array(5).fill("");
  const flavors = ensureArray(flavorsArray, 5, defaultStr);
  const deletedFlavors = ensureArray(product.deletedFlavors, 5, defaultBool);
  const servingsArray = Array.isArray(product.servings)
    ? product.servings
    : product.servings
    ? product.servings.split(",").map((s) => s.trim())
    : Array(5).fill("");
  const servings = ensureArray(servingsArray, 5, defaultStr);
  const deletedServings = ensureArray(product.deletedServings, 5, defaultBool);
  const servingPrices = ensureArray(product.servingPrices, 5, defaultObj);
  const colorsArray = Array.isArray(product.colors)
    ? product.colors
    : product.colors
    ? product.colors.split(",").map((c) => c.trim())
    : Array(5).fill("");
  const colors = ensureArray(colorsArray, 5, defaultStr);
  const deletedColors = ensureArray(product.deletedColors, 5, defaultBool);
  const thumbnailImages = ensureArray(thumbnailImagesArray, 5, defaultStr);

  const copy = {
    ...product,
    sizes: sizes.map((value, i) => ({
      value: value || "",
      price: sizePrices[i]?.price?.toString() || "",
      discountPrice: sizePrices[i]?.discountPrice?.toString() || "",
      fixedPrice: sizePrices[i]?.fixedPrice?.toString() || "",
      savePercent: sizePrices[i]?.savePercent?.toString() || "",
      deleted: deletedSizes[i] || false,
    })),
    flavors: flavors.map((value, i) => ({
      value: value || "",
      deleted: deletedFlavors[i] || false,
    })),
    deletedFlavors,
    servings: servings.map((value, i) => ({
      value: value || "",
      price: servingPrices[i]?.price?.toString() || "",
      discountPrice: servingPrices[i]?.discountPrice?.toString() || "",
      fixedPrice: servingPrices[i]?.fixedPrice?.toString() || "",
      savePercent: servingPrices[i]?.savePercent?.toString() || "",
      deleted: deletedServings[i] || false,
    })),
    deletedServings,
    colors: colors.map((value, i) => ({
      value: value || "",
      deleted: deletedColors[i] || false,
    })),
    deletedColors,
    mainImageFile: null,
    thumbnailImageFiles: [],
    thumbnailImages, // Use the processed thumbnailImages array
    mainImage: product.mainImage || "/Images/placeholder.png",
    tag_color: product.tagColor || "red",
  };
  console.log("Set editProduct thumbnailImages:", copy.thumbnailImages);
  setEditProduct(copy);
}, [ensureArray, setEditProduct]);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;

    if (name.startsWith("flavor")) {
      const index = parseInt(name.replace("flavor", ""));
      setEditProduct((prev) => ({
        ...prev,
        flavors: prev.flavors.map((f, i) =>
          i === index ? { ...f, value } : f
        ),
      }));
    } else if (name.startsWith("size_")) {
      const [field, indexStr] = name.replace("size_", "").split("_");
      const index = parseInt(indexStr);
      setEditProduct((prev) => {
        const newSizes = prev.sizes.map((size, i) => {
          if (i === index) {
            const updated = {
              ...size,
              [field]: field === "value" ? value : value === "" ? "" : Number(value) || "",
            };
            if (field === "price" || field === "discountPrice") {
              updated.savePercent =
                updated.discountPrice && updated.price
                  ? Math.round(((Number(updated.discountPrice) - Number(updated.price)) / Number(updated.discountPrice)) * 100)
                  : "";
            }
            return updated;
          }
          return size;
        });
        return { ...prev, sizes: newSizes };
      });
    } else if (name.startsWith("serving_")) {
      const [field, indexStr] = name.replace("serving_", "").split("_");
      const index = parseInt(indexStr);
      setEditProduct((prev) => {
        const newServings = prev.servings.map((serving, i) => {
          if (i === index) {
            const updated = {
              ...serving,
              [field]: field === "value" ? value : value === "" ? "" : Number(value) || "",
            };
            if (field === "price" || field === "discountPrice") {
              updated.savePercent =
                updated.discountPrice && updated.price
                  ? Math.round(((Number(updated.discountPrice) - Number(updated.price)) / Number(updated.discountPrice)) * 100)
                  : "";
            }
            return updated;
          }
          return serving;
        });
        return { ...prev, servings: newServings };
      });
    } else if (name.startsWith("color")) {
      const index = parseInt(name.replace("color", ""));
      setEditProduct((prev) => ({
        ...prev,
        colors: prev.colors.map((c, i) =>
          i === index ? { ...c, value } : c
        ),
      }));
    } else {
      setEditProduct((prev) => ({
        ...prev,
        [name]: name === "stock" ? (value === "" ? "" : Number(value) || "") : value,
      }));
    }
  }, []);

  const handleDeleteSize = useCallback((index) => {
    setEditProduct((prev) => ({
      ...prev,
      sizes: prev.sizes.map((s, i) => (i === index ? { ...s, deleted: !s.deleted } : s)),
    }));
  }, []);

  const handleDeleteFlavor = useCallback((index) => {
    setEditProduct((prev) => ({
      ...prev,
      flavors: prev.flavors.map((f, i) => (i === index ? { ...f, deleted: !f.deleted } : f)),
      deletedFlavors: prev.deletedFlavors.map((d, i) => (i === index ? !d : d)),
    }));
  }, []);

  const handleDeleteServing = useCallback((index) => {
    setEditProduct((prev) => ({
      ...prev,
      servings: prev.servings.map((s, i) => (i === index ? { ...s, deleted: !s.deleted } : s)),
    }));
  }, []);

  const handleDeleteColor = useCallback((index) => {
    setEditProduct((prev) => ({
      ...prev,
      colors: prev.colors.map((c, i) => (i === index ? { ...c, deleted: !c.deleted } : c)),
      deletedColors: prev.deletedColors.map((d, i) => (i === index ? !d : d)),
    }));
  }, []);

  const handleMainImageUpload = useCallback((e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Main image must be smaller than 5MB!");
        return;
      }
      setEditProduct((prev) => ({
        ...prev,
        mainImageFile: file,
        mainImage: URL.createObjectURL(file),
      }));
    }
  }, []);

  const handleThumbnailImagesUpload = useCallback((e) => {
  const files = e.target.files;
  if (files && files.length > 0) {
    const newFiles = Array.from(files);
    if (newFiles.length + (editProduct?.thumbnailImageFiles?.length || 0) > 5) {
      toast.error("Maximum 5 thumbnail images allowed!");
      return;
    }
    for (let file of newFiles) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`Thumbnail ${file.name} must be smaller than 5MB!`);
        return;
      }
    }
    setEditProduct((prev) => ({
      ...prev,
      thumbnailImageFiles: [...(prev.thumbnailImageFiles || []), ...newFiles],
      thumbnailImages: [
        ...(prev.thumbnailImages || []),
        ...newFiles.map((f) => URL.createObjectURL(f)),
      ].slice(0, 5),
    }));
  }
}, [editProduct]);

// Update the rendering section for thumbnail images
<div className="flex gap-3 mt-3 flex-wrap">
  {editProduct && editProduct.thumbnailImages && editProduct.thumbnailImages.map((img, idx) => (
    typeof img === "string" && img.trim() && ( // Ensure img is a valid string URL
      <Image
        key={idx}
        src={img}
        width={60}
        height={60}
        style={{ width: "60px", height: "60px" }}
        className="w-[60px] h-[60px] object-cover border rounded-lg shadow-sm"
        alt={`Thumbnail ${idx + 1}`}
      />
    )
  ))}
</div>

  // Mutation for save (update)
  const saveMutation = useMutation({
  mutationFn: async () => {
    if (!editProduct.category) {
      throw new Error("Category is required!");
    }
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("token="))
      ?.split("=")[1];
    if (!token) {
      throw new Error("No token found. Please log in again!");
    }
    const formData = new FormData();

    // Append all fields as they are
    formData.append("category", editProduct.category || "");
    formData.append("brand", editProduct.brand || "");
    formData.append("name", editProduct.name || "");
    formData.append("description", editProduct.description || "");
    formData.append("sizes", JSON.stringify(editProduct.sizes.map((s) => s.value)));
    formData.append("deletedSizes", JSON.stringify(editProduct.sizes.map((s) => s.deleted)));
    formData.append("sizePrices", JSON.stringify(editProduct.sizes.map((s) => ({
      price: s.price,
      discountPrice: s.discountPrice,
      fixedPrice: s.fixedPrice,
      savePercent: s.savePercent,
    }))));
    formData.append("flavors", JSON.stringify(editProduct.flavors.map((f) => f.value)));
    formData.append("deletedFlavors", JSON.stringify(editProduct.flavors.map((f) => f.deleted)));
    formData.append("stock", editProduct.stock || "");
    formData.append("certified", editProduct.certified || "");
    formData.append("servings", JSON.stringify(editProduct.servings.map((s) => s.value)));
    formData.append("deletedServings", JSON.stringify(editProduct.servings.map((s) => s.deleted)));
    formData.append("servingPrices", JSON.stringify(editProduct.servings.map((s) => ({
      price: s.price,
      discountPrice: s.discountPrice,
      fixedPrice: s.fixedPrice,
      savePercent: s.savePercent,
    }))));
    formData.append("tag", editProduct.tag || "");
    formData.append("tagColor", editProduct.tag_color || "red");
    formData.append("colors", JSON.stringify(editProduct.colors.map((c) => c.value)));
    formData.append("deletedColors", JSON.stringify(editProduct.colors.map((c) => c.deleted)));

    // Handle main image - send existing URL if no new file
    if (editProduct.mainImageFile) {
      formData.append("mainImage", editProduct.mainImageFile);
    } else {
      formData.append("mainImage", editProduct.mainImage || ""); // Send existing URL
    }

    // Handle thumbnail images - send existing array if no new files
    if (editProduct.thumbnailImageFiles?.length > 0) {
      editProduct.thumbnailImageFiles.forEach((img) => {
        formData.append("thumbnailImages", img);
      });
    } else {
      // Send existing thumbnailImages as an array of strings
      const existingThumbnails = Array.isArray(editProduct.thumbnailImages)
        ? editProduct.thumbnailImages
        : [editProduct.thumbnailImages || ""];
      existingThumbnails.forEach((img, index) => {
        formData.append(`thumbnailImages[${index}]`, img); // Append as individual fields
      });
    }

    const response = await fetch(`http://localhost:5000/api/products/${editProduct._id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.message || "Failed to update product");
    }
    return response.json();
  },
  onSuccess: () => {
    toast.success("Product updated successfully!");
    setEditProduct(null);
    queryClientInstance.invalidateQueries({ queryKey: ["products"] });
  },
  onError: (error) => {
    toast.error(`Error: ${error.message}`);
  },
  onSettled: () => {
    setIsSaving(false);
  },
});

  const handleSave = useCallback(() => {
  setIsSaving(true);
  saveMutation.mutate();
}, [saveMutation]);

  // Mutation for delete
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const token = document.cookie.split("; ").find((row) => row.startsWith("token="))?.split("=")[1];
      if (!token) {
        throw new Error("No token found");
      }
      const response = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || "Failed to delete product");
      }
      return response.json();
    },
    onSuccess: () => {
      toast.success("Product deleted successfully!");
      queryClientInstance.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`);
    },
  });

  const handleDelete = useCallback(
    (id) => {
      if (window.confirm("Are you sure you want to delete this product?")) {
        deleteMutation.mutate(id);
      }
    },
    [deleteMutation]
  );

  if (loading) {
    return (
      <div className="shadow-lg">
        <table className="w-full border border-gray-300 rounded-xl overflow-hidden">
          <thead className="bg-white">
            {Array.from({ length: 3 }).map((_, i) => (
              <tr key={i} className="animate-pulse">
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

  if (error) {
    return <div className="text-center p-4 text-red-600">Error: {error.message}</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Manage Products</h1>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name or category..."
          className="w-full p-3 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
        />
      </div>

      {/* Table */}
      <div className="rounded-xl shadow-sm border border-gray-300 overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 text-nowrap">
          <thead className="bg-gray-100 text-xs uppercase text-gray-600">
            <tr>
              <th className="px-6 py-3 border border-gray-300">S.No</th>
              <th className="px-6 py-3 border border-gray-300">Image</th>
              <th className="px-6 py-3 border border-gray-300">Name</th>
              <th className="px-6 py-3 border border-gray-300">Category</th>
              <th className="px-6 py-3 border border-gray-300">Brand</th>
              <th className="px-6 py-3 border border-gray-300">Description</th>
              <th className="px-6 py-3 border border-gray-300">Price</th>
              <th className="px-6 py-3 border border-gray-300">Discount Price</th>
              <th className="px-6 py-3 border border-gray-300">Size</th>
              <th className="px-6 py-3 border border-gray-300">Flavors</th>
              <th className="px-6 py-3 border border-gray-300">Stock</th>
              <th className="px-6 py-3 border border-gray-300">Certified</th>
              <th className="px-6 py-3 border border-gray-300">Servings</th>
              <th className="px-6 py-3 border border-gray-300">Tag</th>
              <th className="px-6 py-3 border border-gray-300">Tag Color</th>
              <th className="px-6 py-3 border border-gray-300">Colors</th>
              <th className="px-6 py-3 border border-gray-300">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {processedProducts.map((product, idx) => (
              <tr key={product._id} className="hover:bg-gray-100 transition-colors">
                <td className="px-6 py-4 border border-gray-300 font-semibold">
                  {idx + 1 + (currentPage - 1) * itemsPerPage}
                </td>
                <td className="px-6 py-4 border border-gray-300">
                  <Image
                    src={product.mainImage || "/Images/placeholder.png"}
                    alt={product.name || "Product"}
                    width={50}
                    height={50}
                    className="object-cover rounded"
                  />
                </td>
                <td className="px-6 py-4 font-medium text-gray-900 border border-gray-300">
                  {product.name || "N/A"}
                </td>
                <td className="px-6 py-4 border border-gray-300">{product.category || "N/A"}</td>
                <td className="px-6 py-4 border border-gray-300">{product.brand || "N/A"}</td>
                <td className="px-6 py-4 border border-gray-300">
                  {product.description ? product.description.slice(0, 50) + (product.description.length > 50 ? "..." : "") : "N/A"}
                </td>
                <td className="px-6 py-4 border border-gray-300">{product.firstSize.price}</td>
                <td className="px-6 py-4 border border-gray-300">{product.firstSize.discountPrice}</td>
                <td className="px-6 py-3 border border-gray-300">{product.firstSize.value}</td>
                <td className="px-6 py-4 border border-gray-300">{product.flavors}</td>
                <td className="px-6 py-4 border border-gray-300">{product.stock || "N/A"}</td>
                <td className="px-6 py-4 border border-gray-300">{product.certified || "N/A"}</td>
                <td className="px-6 py-4 border border-gray-300">{product.servings}</td>
                <td className="px-6 py-4 border border-gray-300">{product.tag || "N/A"}</td>
                <td className="px-6 py-4 border border-gray-300">{product.tagColor || "N/A"}</td>
                <td className="px-6 py-4 border border-gray-300">{product.colors}</td>
                <td className="px-6 py-4 flex gap-4 border border-gray-300">
                  <button className="text-green-600 hover:text-green-900" onClick={() => handleEdit(product)}>
                    <FaEdit className="w-5 h-5" />
                  </button>
                  <button className="text-red-600 hover:text-red-900" onClick={() => handleDelete(product._id)}>
                    <FaTrash className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />

      {/* Edit Form */}
      {editProduct && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-gray-50 mt-10">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Edit Product</h2>
          <form className="space-y-8">
            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="category"
                value={editProduct.category || ""}
                onChange={handleInputChange}
                placeholder="Enter category (e.g., Cakes, Pastries)"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
              />
            </div>

            {/* Brand */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Brand (Optional)
              </label>
              <input
                type="text"
                name="brand"
                value={editProduct.brand || ""}
                onChange={handleInputChange}
                placeholder="Enter brand name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
              />
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Product Name (Optional)
              </label>
              <input
                type="text"
                name="name"
                value={editProduct.name || ""}
                onChange={handleInputChange}
                placeholder="Enter product name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description (Optional)
              </label>
              <textarea
                name="description"
                value={editProduct.description || ""}
                onChange={handleInputChange}
                placeholder="Enter product description"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
                rows={5}
              />
            </div>

            {/* Stock */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Stock (Optional)
              </label>
              <input
                type="number"
                name="stock"
                value={editProduct.stock || ""}
                onChange={handleInputChange}
                placeholder="Enter stock quantity"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
              />
            </div>

            {/* Main Image */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Main Image (Optional, 1 Image Only)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleMainImageUpload}
                className="w-full p-3 border border-gray-300 rounded-lg text-base file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-green-100 file:text-green-700 hover:file:bg-green-200 transition duration-200"
              />
              {editProduct.mainImage && (
                <div className="flex gap-3 mt-3 flex-wrap">
                  <Image
                    width={60}
                    height={60}
                    src={editProduct.mainImage}
                    style={{ width: "60px", height: "60px" }}
                    className="w-[60px] h-[60px] object-cover border rounded-lg shadow-sm"
                    alt="Main Preview"
                  />
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Thumbnail Images (Optional, Max 5)
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleThumbnailImagesUpload}
                className="w-full p-3 border border-gray-300 rounded-lg text-base file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-green-100 file:text-green-700 hover:file:bg-green-200 transition duration-200"
              />
              <div className="flex gap-3 mt-3 flex-wrap">
                {editProduct.thumbnailImages.map((img, idx) => (
                  img && (
                    <Image
                      width={60}
                      height={60}
                      key={idx}
                      src={img || "/Images/placeholder.png"}
                      style={{ width: "60px", height: "60px" }}
                      className="w-[60px] h-[60px] object-cover border rounded-lg shadow-sm"
                      alt={`Thumbnail ${idx}`}
                    />
                  )
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Sizes (Optional)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {editProduct.sizes.map((size, index) => (
                  <div key={index} className="flex flex-col gap-4 border p-6 rounded-lg bg-white shadow-sm">
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        name={`size_value_${index}`}
                        value={size.value || ""}
                        onChange={handleInputChange}
                        placeholder={`Size ${index + 1} (e.g., 2lb)`}
                        className={`w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200 ${
                          size.deleted ? "line-through text-gray-500" : ""
                        }`}
                        disabled={size.deleted}
                      />
                      <button
                        type="button"
                        onClick={() => handleDeleteSize(index)}
                        className="p-2 text-red-600 hover:text-red-800 transition duration-200"
                        title={size.deleted ? "Restore" : "Delete"}
                      >
                        <FaTrash className="w-5 h-5" />
                      </button>
                      {size.deleted && (
                        <button
                          type="button"
                          onClick={() => handleDeleteSize(index)}
                          className="p-2 text-green-600 hover:text-green-800 transition duration-200"
                          title="Restore"
                        >
                          <FaCheck className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Price (Rs.)
                        </label>
                        <input
                          type="number"
                          name={`size_price_${index}`}
                          value={size.price || ""}
                          onChange={handleInputChange}
                          placeholder="Enter price"
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
                          disabled={size.deleted}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Del Price (Rs.)
                        </label>
                        <input
                          type="number"
                          name={`size_discountPrice_${index}`}
                          value={size.discountPrice || ""}
                          onChange={handleInputChange}
                          placeholder="Enter del price"
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
                          disabled={size.deleted}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Fixed Price (Rs.)
                        </label>
                        <input
                          type="number"
                          name={`size_fixedPrice_${index}`}
                          value={size.fixedPrice || ""}
                          onChange={handleInputChange}
                          placeholder="Enter fixed price"
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
                          disabled={size.deleted}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Save (%)
                        </label>
                        <input
                          type="number"
                          value={size.savePercent || ""}
                          readOnly
                          placeholder="Auto-calculated"
                          className="w-full p-3 border border-gray-300 rounded-lg bg-gray-100 text-base cursor-not-allowed"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Flavors */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Flavors (Optional)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {editProduct.flavors.map((flavor, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <input
                      type="text"
                      name={`flavor${index}`}
                      value={flavor.value || ""}
                      onChange={handleInputChange}
                      placeholder={`Flavor ${index + 1} (e.g., Chocolate)`}
                      className={`w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200 ${
                        flavor.deleted ? "line-through text-gray-500" : ""
                      }`}
                      disabled={flavor.deleted}
                    />
                    <button
                      type="button"
                      onClick={() => handleDeleteFlavor(index)}
                      className="p-2 text-red-600 hover:text-red-800 transition duration-200"
                      title={flavor.deleted ? "Restore" : "Delete"}
                    >
                      <FaTrash className="w-5 h-5" />
                    </button>
                    {flavor.deleted && (
                      <button
                        type="button"
                        onClick={() => handleDeleteFlavor(index)}
                        className="p-2 text-green-600 hover:text-green-800 transition duration-200"
                        title="Restore"
                      >
                        <FaCheck className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Servings */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Servings (Optional)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {editProduct.servings.map((serving, index) => (
                  <div key={index} className="flex flex-col gap-4 border p-6 rounded-lg bg-white shadow-sm">
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        name={`serving_value_${index}`}
                        value={serving.value || ""}
                        onChange={handleInputChange}
                        placeholder={`Serving ${index + 1} (e.g., 4-6)`}
                        className={`w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200 ${
                          serving.deleted ? "line-through text-gray-500" : ""
                        }`}
                        disabled={serving.deleted}
                      />
                      <button
                        type="button"
                        onClick={() => handleDeleteServing(index)}
                        className="p-2 text-red-600 hover:text-red-800 transition duration-200"
                        title={serving.deleted ? "Restore" : "Delete"}
                      >
                        <FaTrash className="w-5 h-5" />
                      </button>
                      {serving.deleted && (
                        <button
                          type="button"
                          onClick={() => handleDeleteServing(index)}
                          className="p-2 text-green-600 hover:text-green-800 transition duration-200"
                          title="Restore"
                        >
                          <FaCheck className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Price (Rs.)
                        </label>
                        <input
                          type="number"
                          name={`serving_price_${index}`}
                          value={serving.price || ""}
                          onChange={handleInputChange}
                          placeholder="Enter price"
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
                          disabled={serving.deleted}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Del Price (Rs.)
                        </label>
                        <input
                          type="number"
                          name={`serving_discountPrice_${index}`}
                          value={serving.discountPrice || ""}
                          onChange={handleInputChange}
                          placeholder="Enter del price"
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
                          disabled={serving.deleted}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Fixed Price (Rs.)
                        </label>
                        <input
                          type="number"
                          name={`serving_fixedPrice_${index}`}
                          value={serving.fixedPrice || ""}
                          onChange={handleInputChange}
                          placeholder="Enter fixed price"
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
                          disabled={serving.deleted}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Save (%)
                        </label>
                        <input
                          type="number"
                          value={serving.savePercent || ""}
                          readOnly
                          placeholder="Auto-calculated"
                          className="w-full p-3 border border-gray-300 rounded-lg bg-gray-100 text-base cursor-not-allowed"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certified */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Certified (Optional)
              </label>
              <input
                type="text"
                name="certified"
                value={editProduct.certified || ""}
                onChange={handleInputChange}
                placeholder="Enter certification (e.g., ISO, Organic)"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
              />
            </div>

            {/* Tag */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Tag (Optional)
              </label>
              <input
                type="text"
                name="tag"
                value={editProduct.tag || ""}
                onChange={handleInputChange}
                placeholder="Enter any tag (e.g., trending, bestseller, new)"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
              />
            </div>

            {/* Tag Color */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Tag Color (Optional)
              </label>
              <input
                type="text"
                name="tag_color"
                value={editProduct.tag_color || ""}
                onChange={handleInputChange}
                placeholder="Enter tag color (e.g., red, blue)"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
              />
            </div>

            {/* Colors */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Colors (Optional)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {editProduct.colors.map((color, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <input
                      type="text"
                      name={`color${index}`}
                      value={color.value || ""}
                      onChange={handleInputChange}
                      placeholder={`Color ${index + 1} (e.g., Red)`}
                      className={`w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200 ${
                        color.deleted ? "line-through text-gray-500" : ""
                      }`}
                      disabled={color.deleted}
                    />
                    <button
                      type="button"
                      onClick={() => handleDeleteColor(index)}
                      className="p-2 text-red-600 hover:text-red-800 transition duration-200"
                      title={color.deleted ? "Restore" : "Delete"}
                    >
                      <FaTrash className="w-5 h-5" />
                    </button>
                    {color.deleted && (
                      <button
                        type="button"
                        onClick={() => handleDeleteColor(index)}
                        className="p-2 text-green-600 hover:text-green-800 transition duration-200"
                        title="Restore"
                      >
                        <FaCheck className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Save and Cancel Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving || saveMutation.isLoading}
                className="w-full py-3 rounded-lg text-white bg-green-500 hover:bg-green-600 text-base font-semibold transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving || saveMutation.isLoading ? "Saving..." : "Save Product"}
              </button>
              <button
                type="button"
                onClick={() => setEditProduct(null)}
                className="w-full py-3 rounded-lg text-white bg-gray-500 hover:bg-gray-600 text-base font-semibold transition duration-200"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="light" />
    </div>
  );
}