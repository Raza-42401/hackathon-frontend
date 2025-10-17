"use client";

import { useState, useEffect } from "react";
import { FaCheck, FaTrash, FaEdit } from "react-icons/fa";
import Image from "next/image";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AddProductForm() {
  const initialFormData = {
    category: "",
    brand: "",
    name: "",
    description: "",
    sizes: ["", "", "", "", ""],
    deletedSizes: [false, false, false, false, false],
    sizePrices: [
      { price: "", discountPrice: "", fixedPrice: "", savePercent: "" },
      { price: "", discountPrice: "", fixedPrice: "", savePercent: "" },
      { price: "", discountPrice: "", fixedPrice: "", savePercent: "" },
      { price: "", discountPrice: "", fixedPrice: "", savePercent: "" },
      { price: "", discountPrice: "", fixedPrice: "", savePercent: "" },
    ],
    flavors: ["", "", "", "", ""],
    deletedFlavors: [false, false, false, false, false],
    stock: "",
    mainImage: null,
    thumbnailImages: [],
    certified: "",
    servings: ["", "", "", "", ""],
    deletedServings: [false, false, false, false, false],
    servingPrices: [
      { price: "", discountPrice: "", fixedPrice: "", savePercent: "" },
      { price: "", discountPrice: "", fixedPrice: "", savePercent: "" },
      { price: "", discountPrice: "", fixedPrice: "", savePercent: "" },
      { price: "", discountPrice: "", fixedPrice: "", savePercent: "" },
      { price: "", discountPrice: "", fixedPrice: "", savePercent: "" },
    ],
    tag: "",
    tagColor: "red",
    colors: ["", "", "", "", ""],
    deletedColors: [false, false, false, false, false],
  };

  const [formData, setFormData] = useState(initialFormData);
  const [previewData, setPreviewData] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [selectedServingIndex, setSelectedServingIndex] = useState(0);
  const [selectedFlavorIndex, setSelectedFlavorIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [isSizePriority, setIsSizePriority] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Set default selections for preview
  useEffect(() => {
    if (previewData) {
      const firstValidSizeIndex = previewData.sizes.findIndex(
        (size, index) => size && !previewData.deletedSizes[index]
      );
      setSelectedSizeIndex(firstValidSizeIndex !== -1 ? firstValidSizeIndex : 0);

      const firstValidServingIndex = previewData.servings.findIndex(
        (serving, index) => serving && !previewData.deletedServings[index]
      );
      setSelectedServingIndex(firstValidServingIndex !== -1 ? firstValidServingIndex : 0);

      const firstValidFlavorIndex = previewData.flavors.findIndex(
        (flavor, index) => flavor && !previewData.deletedFlavors[index]
      );
      setSelectedFlavorIndex(firstValidFlavorIndex !== -1 ? firstValidFlavorIndex : 0);

      const firstValidColorIndex = previewData.colors.findIndex(
        (color, index) => color && !previewData.deletedColors[index]
      );
      setSelectedColorIndex(firstValidColorIndex !== -1 ? firstValidColorIndex : 0);

      setIsSizePriority(previewData.sizes.some((size, index) => size && !previewData.deletedSizes[index]));
      setSelectedImage(previewData.mainImage || previewData.thumbnailImages[0] || null);
    }
  }, [previewData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("size_")) {
      const [field, indexStr] = name.replace("size_", "").split("_");
      const index = parseInt(indexStr);
      if (field === "value") {
        setFormData((prev) => ({
          ...prev,
          sizes: prev.sizes.map((size, i) => (i === index ? value : size)),
        }));
      } else {
        setFormData((prev) => {
          const newSizePrices = prev.sizePrices.map((priceObj, i) => {
            if (i === index) {
              const updatedPriceObj = {
                ...priceObj,
                [field]: value === "" ? "" : Number(value) || "",
              };
              if (field === "price" || field === "discountPrice") {
                updatedPriceObj.savePercent =
                  updatedPriceObj.discountPrice && updatedPriceObj.price
                    ? Math.round(((updatedPriceObj.discountPrice - updatedPriceObj.price) / updatedPriceObj.discountPrice) * 100)
                    : "";
              }
              return updatedPriceObj;
            }
            return priceObj;
          });
          return { ...prev, sizePrices: newSizePrices };
        });
      }
    } else if (name.startsWith("serving_")) {
      const [field, indexStr] = name.replace("serving_", "").split("_");
      const index = parseInt(indexStr);
      if (field === "value") {
        setFormData((prev) => ({
          ...prev,
          servings: prev.servings.map((serving, i) => (i === index ? value : serving)),
        }));
      } else {
        setFormData((prev) => {
          const newServingPrices = prev.servingPrices.map((priceObj, i) => {
            if (i === index) {
              const updatedPriceObj = {
                ...priceObj,
                [field]: value === "" ? "" : Number(value) || "",
              };
              if (field === "price" || field === "discountPrice") {
                updatedPriceObj.savePercent =
                  updatedPriceObj.discountPrice && updatedPriceObj.price
                    ? Math.round(((updatedPriceObj.discountPrice - updatedPriceObj.price) / updatedPriceObj.discountPrice) * 100)
                    : "";
              }
              return updatedPriceObj;
            }
            return priceObj;
          });
          return { ...prev, servingPrices: newServingPrices };
        });
      }
    } else if (name.startsWith("flavor")) {
      const index = parseInt(name.replace("flavor", ""));
      setFormData((prev) => ({
        ...prev,
        flavors: prev.flavors.map((flavor, i) => (i === index ? value : flavor)),
      }));
    } else if (name.startsWith("color")) {
      const index = parseInt(name.replace("color", ""));
      setFormData((prev) => ({
        ...prev,
        colors: prev.colors.map((color, i) => (i === index ? value : color)),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: name === "stock" ? (value === "" ? "" : Number(value) || "") : value,
      }));
    }
  };

  const handleDeleteSize = (index) => {
    setFormData((prev) => ({
      ...prev,
      deletedSizes: prev.deletedSizes.map((deleted, i) => (i === index ? !deleted : deleted)),
    }));
  };

  const handleDeleteServing = (index) => {
    setFormData((prev) => ({
      ...prev,
      deletedServings: prev.deletedServings.map((deleted, i) => (i === index ? !deleted : deleted)),
    }));
  };

  const handleDeleteFlavor = (index) => {
    setFormData((prev) => ({
      ...prev,
      deletedFlavors: prev.deletedFlavors.map((deleted, i) => (i === index ? !deleted : deleted)),
    }));
  };

  const handleDeleteColor = (index) => {
    setFormData((prev) => ({
      ...prev,
      deletedColors: prev.deletedColors.map((deleted, i) => (i === index ? !deleted : deleted)),
    }));
  };

  const handleMainImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Bhai, main image 5MB se chhoti honi chahiye!");
        return;
      }
      setFormData((prev) => ({
        ...prev,
        mainImage: file,
      }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleThumbnailImagesUpload = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newFiles = Array.from(files);
      if (newFiles.length + formData.thumbnailImages.length > 5) {
        toast.error("Bhai, maximum 5 thumbnail images allowed!");
        return;
      }
      for (let file of newFiles) {
        if (file.size > 5 * 1024 * 1024) {
          toast.error(`Bhai, thumbnail ${file.name} 5MB se chhoti honi chahiye!`);
          return;
        }
      }
      setFormData((prev) => ({
        ...prev,
        thumbnailImages: [...prev.thumbnailImages, ...newFiles],
      }));
      const reader = new FileReader();
      reader.onloadend = () => {
        if (!selectedImage) {
          setSelectedImage(reader.result);
        }
      };
      reader.readAsDataURL(newFiles[0]);
    }
  };

  const handlePreview = (e) => {
    e.preventDefault();
    if (!formData.category) {
      toast.error("Category toh daal, bhai!");
      return;
    }
    // For preview, use formData directly without saving to MongoDB
    setPreviewData({
      ...formData,
      mainImage: formData.mainImage ? URL.createObjectURL(formData.mainImage) : "",
      thumbnailImages: formData.thumbnailImages.map((img) => (img instanceof File ? URL.createObjectURL(img) : img)),
    });
  };

  const handleSubmit = async () => {
    setIsSaving(true);
    let token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("token="))
      ?.split("=")[1];

    if (!token) {
      console.log("Cookie mein token nahi mila:", document.cookie);
      toast.error("Token nahi mila, bhai. Browser ke cookies check karo ya dobara login karo!");
      setIsSaving(false);
      return;
    }

    const formDataToSend = new FormData();
    formDataToSend.append("category", formData.category || "");
    formDataToSend.append("brand", formData.brand || "");
    formDataToSend.append("name", formData.name || "");
    formDataToSend.append("description", formData.description || "");
    formDataToSend.append("sizes", JSON.stringify(formData.sizes));
    formDataToSend.append("deletedSizes", JSON.stringify(formData.deletedSizes));
    formDataToSend.append("sizePrices", JSON.stringify(formData.sizePrices));
    formDataToSend.append("flavors", JSON.stringify(formData.flavors));
    formDataToSend.append("deletedFlavors", JSON.stringify(formData.deletedFlavors));
    formDataToSend.append("stock", formData.stock || "");
    if (formData.mainImage && formData.mainImage instanceof File) {
      formDataToSend.append("mainImage", formData.mainImage);
    }
    formData.thumbnailImages.forEach((img) => {
      if (img instanceof File) {
        formDataToSend.append("thumbnailImages", img);
      }
    });
    formDataToSend.append("certified", formData.certified || "");
    formDataToSend.append("servings", JSON.stringify(formData.servings));
    formDataToSend.append("deletedServings", JSON.stringify(formData.deletedServings));
    formDataToSend.append("servingPrices", JSON.stringify(formData.servingPrices));
    formDataToSend.append("tag", formData.tag || "");
    formDataToSend.append("tagColor", formData.tagColor || "red");
    formDataToSend.append("colors", JSON.stringify(formData.colors));
    formDataToSend.append("deletedColors", JSON.stringify(formData.deletedColors));

    console.log("FormData content:");
    for (let [key, value] of formDataToSend.entries()) {
      console.log(`${key}: ${value}`);
    }

    try {
      const response = await fetch("http://localhost:5000/api/products/add", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formDataToSend,
      });

      const text = await response.text();
      console.log("Response text:", text);

      let data;
      try {
        data = JSON.parse(text);
      } catch (error) {
        console.error("JSON parse error:", error);
        toast.error(`Backend se JSON nahi mila: ${text.substring(0, 200)}...`);
        setIsSaving(false);
        return;
      }

      if (response.ok) {
        toast.success("Product upload ho gaya, boss!");
        setPreviewData(null);
        setFormData(initialFormData);
        setSelectedImage(null);
      } else {
        toast.error(`Kuch gadbad hai: ${data.message || "Product upload nahi hua"}`);
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error(`Koi error aa gaya, bhai: ${error.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = () => {
    if (previewData) {
      setFormData({
        ...previewData,
        mainImage: previewData.mainImage instanceof File ? previewData.mainImage : null, // Reset if URL
        thumbnailImages: previewData.thumbnailImages.filter(img => img instanceof File), // Keep only files
      });
      setPreviewData(null);
      setSelectedImage(null);
      setSelectedSizeIndex(0);
      setSelectedServingIndex(0);
      setSelectedFlavorIndex(0);
      setSelectedColorIndex(0);
      setIsSizePriority(true);
    }
  };

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const handleSizeSelect = (index) => {
    setSelectedSizeIndex(index);
    setIsSizePriority(true);
  };

  const handleServingSelect = (index) => {
    setSelectedServingIndex(index);
    setIsSizePriority(false);
  };

  const handleFlavorSelect = (index) => {
    setSelectedFlavorIndex(index);
  };

  const handleColorSelect = (index) => {
    setSelectedColorIndex(index);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-black dark:text-black bg-gray-50">
      <h2 className="text-3xl font-bold mb-8 text-gray-900">Add Product</h2>
      <form onSubmit={handlePreview} className="space-y-8">
        {/* Category */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Category <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="category"
            value={formData.category}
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
            value={formData.brand}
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
            value={formData.name}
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
            value={formData.description}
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
            value={formData.stock}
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
            name="mainImage"
            onChange={handleMainImageUpload}
            className="w-full p-3 border border-gray-300 rounded-lg text-base file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-green-100 file:text-green-700 hover:file:bg-green-200 transition duration-200"
          />
          {formData.mainImage && (
            <div className="flex gap-3 mt-3 flex-wrap">
              <Image
                width={60}
                height={60}
                src={typeof formData.mainImage === "string" ? formData.mainImage : URL.createObjectURL(formData.mainImage)}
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
            name="thumbnailImages"
            multiple
            onChange={handleThumbnailImagesUpload}
            className="w-full p-3 border border-gray-300 rounded-lg text-base file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-green-100 file:text-green-700 hover:file:bg-green-200 transition duration-200"
          />
          <div className="flex gap-3 mt-3 flex-wrap">
            {formData.thumbnailImages.map((img, idx) => (
              <Image
                width={60}
                height={60}
                key={idx}
                src={typeof img === "string" ? img : URL.createObjectURL(img)}
                style={{ width: "60px", height: "60px" }}
                className="w-[60px] h-[60px] object-cover border rounded-lg shadow-sm"
                alt={`Thumbnail ${idx}`}
              />
            ))}
          </div>
        </div>

        {/* Sizes */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Sizes (Optional)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {formData.sizes.map((size, index) => (
              <div key={index} className="flex flex-col gap-4 border p-6 rounded-lg bg-white shadow-sm">
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    name={`size_value_${index}`}
                    value={size}
                    onChange={handleInputChange}
                    placeholder={`Size ${index + 1} (e.g., 2lb)`}
                    className={`w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200 ${
                      formData.deletedSizes[index] ? "line-through text-gray-500" : ""
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteSize(index)}
                    className="p-2 text-red-600 hover:text-red-800 transition duration-200"
                    title={formData.deletedSizes[index] ? "Restore" : "Delete"}
                  >
                    <FaTrash className="w-5 h-5" />
                  </button>
                  {formData.deletedSizes[index] && (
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
                      value={formData.sizePrices[index].price}
                      onChange={handleInputChange}
                      placeholder="Enter price"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Del Price (Rs.)
                    </label>
                    <input
                      type="number"
                      name={`size_discountPrice_${index}`}
                      value={formData.sizePrices[index].discountPrice}
                      onChange={handleInputChange}
                      placeholder="Enter del price"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Fixed Price (Rs.)
                    </label>
                    <input
                      type="number"
                      name={`size_fixedPrice_${index}`}
                      value={formData.sizePrices[index].fixedPrice}
                      onChange={handleInputChange}
                      placeholder="Enter fixed price"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Save (%)
                    </label>
                    <input
                      type="number"
                      value={formData.sizePrices[index].savePercent}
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
            {formData.flavors.map((flavor, index) => (
              <div key={index} className="flex items-center gap-3">
                <input
                  type="text"
                  name={`flavor${index}`}
                  value={flavor}
                  onChange={handleInputChange}
                  placeholder={`Flavor ${index + 1} (e.g., Chocolate)`}
                  className={`w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200 ${
                    formData.deletedFlavors[index] ? "line-through text-gray-500" : ""
                  }`}
                />
                <button
                  type="button"
                  onClick={() => handleDeleteFlavor(index)}
                  className="p-2 text-red-600 hover:text-red-800 transition duration-200"
                  title={formData.deletedFlavors[index] ? "Restore" : "Delete"}
                >
                  <FaTrash className="w-5 h-5" />
                </button>
                {formData.deletedFlavors[index] && (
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
            {formData.servings.map((serving, index) => (
              <div key={index} className="flex flex-col gap-4 border p-6 rounded-lg bg-white shadow-sm">
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    name={`serving_value_${index}`}
                    value={serving}
                    onChange={handleInputChange}
                    placeholder={`Serving ${index + 1} (e.g., 4-6)`}
                    className={`w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200 ${
                      formData.deletedServings[index] ? "line-through text-gray-500" : ""
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteServing(index)}
                    className="p-2 text-red-600 hover:text-red-800 transition duration-200"
                    title={formData.deletedServings[index] ? "Restore" : "Delete"}
                  >
                    <FaTrash className="w-5 h-5" />
                  </button>
                  {formData.deletedServings[index] && (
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
                      value={formData.servingPrices[index].price}
                      onChange={handleInputChange}
                      placeholder="Enter price"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Del Price (Rs.)
                    </label>
                    <input
                      type="number"
                      name={`serving_discountPrice_${index}`}
                      value={formData.servingPrices[index].discountPrice}
                      onChange={handleInputChange}
                      placeholder="Enter del price"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Fixed Price (Rs.)
                    </label>
                    <input
                      type="number"
                      name={`serving_fixedPrice_${index}`}
                      value={formData.servingPrices[index].fixedPrice}
                      onChange={handleInputChange}
                      placeholder="Enter fixed price"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Save (%)
                    </label>
                    <input
                      type="number"
                      value={formData.servingPrices[index].savePercent}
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
            value={formData.certified}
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
            value={formData.tag}
            onChange={handleInputChange}
            placeholder="Enter any tag (e.g., trending, bestseller, new)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200"
          />
        </div>

        {/* Colors */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Colors (Optional)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {formData.colors.map((color, index) => (
              <div key={index} className="flex items-center gap-3">
                <input
                  type="text"
                  name={`color${index}`}
                  value={color}
                  onChange={handleInputChange}
                  placeholder={`Color ${index + 1} (e.g., Red)`}
                  className={`w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-base transition duration-200 ${
                    formData.deletedColors[index] ? "line-through text-gray-500" : ""
                  }`}
                />
                <button
                  type="button"
                  onClick={() => handleDeleteColor(index)}
                  className="p-2 text-red-600 hover:text-red-800 transition duration-200"
                  title={formData.deletedColors[index] ? "Restore" : "Delete"}
                >
                  <FaTrash className="w-5 h-5" />
                </button>
                {formData.deletedColors[index] && (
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

        {/* Preview Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-lg text-white bg-green-500 hover:bg-green-700 text-base font-semibold transition duration-200"
        >
          Preview Product
        </button>
      </form>

      {/* Preview Section */}
      {previewData && (
        <div className="mt-10 p-6 border border-gray-200 rounded-lg bg-white shadow-lg">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 sm:mb-0">
              Product Preview
            </h3>
            <div className="flex gap-3">
              <button
                onClick={handleEdit}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-base font-semibold transition duration-200"
              >
                <FaEdit /> Edit
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSaving}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-base font-semibold transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? "Saving..." : <><FaCheck /> Save Product</>}
              </button>
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-6">
            {/* Images Section (Left) */}
            <div className="w-full md:w-1/3 flex flex-col">
              {(previewData.mainImage || previewData.thumbnailImages.length > 0) && (
                <div className="w-full max-w-[350px] relative">
                  {(isSizePriority
                    ? previewData.sizePrices[selectedSizeIndex]?.savePercent
                    : previewData.servingPrices[selectedServingIndex]?.savePercent) && (
                    <span className="absolute z-10 top-3 left-3 px-3 py-1 rounded-lg text-sm font-semibold text-white bg-yellow-500 shadow-sm">
                      {Math.round(Number(
                        isSizePriority
                          ? previewData.sizePrices[selectedSizeIndex]?.savePercent
                          : previewData.servingPrices[selectedServingIndex]?.savePercent
                      ))}% Off
                    </span>
                  )}
                  {previewData.tag && (
                    <span className="absolute z-10 top-14 left-3 px-3 py-1 rounded-lg text-sm font-semibold text-white bg-red-500 shadow-sm">
                      {previewData.tag}
                    </span>
                  )}
                  {previewData.certified && (
                    <span className="absolute z-10 top-3 right-3 px-3 py-1 rounded-lg text-sm font-semibold text-white bg-green-500 shadow-sm">
                      {previewData.certified}
                    </span>
                  )}
                  <Image
                    src={
                      selectedImage ||
                      (previewData.mainImage
                        ? previewData.mainImage
                        : previewData.thumbnailImages[0] || "/Images/placeholder.png")
                    }
                    alt={previewData.name || "Product"}
                    width={350}
                    height={350}
                    style={{ width: "auto", height: "auto" }}
                    className="w-full h-auto object-contain rounded-xl drop-shadow-md border border-gray-200"
                  />
                </div>
              )}
              {previewData.thumbnailImages.length > 0 && (
                <div className="flex gap-2 mt-4 flex-wrap">
                  {previewData.thumbnailImages.map((img, idx) => (
                    <Image
                      key={idx}
                      src={img || "/Images/placeholder.png"}
                      alt={`Thumbnail ${idx}`}
                      width={80}
                      height={80}
                      style={{ width: "80px", height: "80px" }}
                      className={`object-cover border rounded-lg cursor-pointer w-12 h-12 ${
                        selectedImage === img ? "border-green-500 border-2" : "border-gray-300"
                      } hover:border-green-500 transition duration-200`}
                      onClick={() => handleImageClick(img)}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Details Section (Right) */}
            <div className="w-full md:w-2/3 p-4">
              {previewData.category && (
                <p className="text-sm font-semibold px-3 py-1 bg-gray-500 rounded-lg text-white mb-2 inline-block">
                  {previewData.category}
                </p>
              )}
              {previewData.brand && (
                <p className="text-sm font-semibold text-gray-600 mb-2">
                  {previewData.brand}
                </p>
              )}
              {previewData.name && (
                <h1 className="text-2xl font-bold text-gray-900 mb-3">
                  {previewData.name}
                </h1>
              )}
              {previewData.stock && (
                <p className="text-sm text-green-600 mb-3 font-bold">
                  Stock: <span className="font-bold text-gray-900">{previewData.stock}</span>
                </p>
              )}
              {previewData.description && (
                <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                  {previewData.description}
                </p>
              )}
              {/* Prices (based on selected size or serving) */}
              {(isSizePriority && previewData.sizes[selectedSizeIndex]) ||
              (!isSizePriority && previewData.servings[selectedServingIndex]) ? (
                <div className="flex flex-col sm:flex-row gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    {(isSizePriority
                      ? previewData.sizePrices[selectedSizeIndex]?.price
                      : previewData.servingPrices[selectedServingIndex]?.price) && (
                      <span className="text-xl font-bold text-green-500">
                        Rs. {Math.floor(Number(
                          isSizePriority
                            ? previewData.sizePrices[selectedSizeIndex]?.price
                            : previewData.servingPrices[selectedServingIndex]?.price
                        ))}
                      </span>
                    )}
                    {(isSizePriority
                      ? previewData.sizePrices[selectedSizeIndex]?.discountPrice
                      : previewData.servingPrices[selectedServingIndex]?.discountPrice) && (
                      <span className="text-sm text-gray-500 line-through">
                        Rs. {Math.floor(Number(
                          isSizePriority
                            ? previewData.sizePrices[selectedSizeIndex]?.discountPrice
                            : previewData.servingPrices[selectedServingIndex]?.discountPrice
                        ))}
                      </span>
                    )}
                  </div>
                  {(isSizePriority
                    ? previewData.sizePrices[selectedSizeIndex]?.fixedPrice
                    : previewData.servingPrices[selectedServingIndex]?.fixedPrice) && (
                    <div className="text-sm text-gray-500 font-medium">
                      Fixed: Rs. {Math.floor(Number(
                        isSizePriority
                          ? previewData.sizePrices[selectedSizeIndex]?.fixedPrice
                          : previewData.servingPrices[selectedServingIndex]?.fixedPrice
                      ))}
                    </div>
                  )}
                </div>
              ) : null}
              {previewData.sizes.some((size) => size) && (
                <div className="mb-5">
                  <span className="text-sm font-semibold text-gray-700 mb-2 block">
                    Size: {previewData.sizes[selectedSizeIndex] || "Select a size"}
                  </span>
                  <div className="flex gap-2 flex-wrap">
                    {previewData.sizes.map(
                      (size, index) =>
                        size && (
                          <button
                            key={index}
                            onClick={() => handleSizeSelect(index)}
                            className={`px-3 py-1 border rounded-lg text-sm font-medium transition duration-200 ${
                              previewData.deletedSizes[index]
                                ? "line-through text-gray-500"
                                : selectedSizeIndex === index && isSizePriority
                                ? "bg-green-500 text-white border-green-500"
                                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                            }`}
                          >
                            {size}
                          </button>
                        )
                    )}
                  </div>
                </div>
              )}
              {previewData.servings.some((serving) => serving) && (
                <div className="mb-5">
                  <span className="text-sm font-semibold text-gray-700 mb-2 block">
                    Serving: {previewData.servings[selectedServingIndex] || "Select a serving"}
                  </span>
                  <div className="flex gap-2 flex-wrap">
                    {previewData.servings.map(
                      (serving, index) =>
                        serving && (
                          <button
                            key={index}
                            onClick={() => handleServingSelect(index)}
                            className={`px-3 py-1 border rounded-lg text-sm font-medium transition duration-200 ${
                              previewData.deletedServings[index]
                                ? "line-through text-gray-500"
                                : selectedServingIndex === index && !isSizePriority
                                ? "bg-green-500 text-white border-green-500"
                                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                            }`}
                          >
                            {serving}
                          </button>
                        )
                    )}
                  </div>
                </div>
              )}
              {previewData.flavors.some((flavor, index) => flavor && !previewData.deletedFlavors[index]) && (
                <div className="mb-5">
                  <span className="text-sm font-semibold text-gray-700 mb-2 block">
                    Flavor: {previewData.flavors[selectedFlavorIndex] || "Select a flavor"}
                  </span>
                  <div className="flex gap-2 flex-wrap">
                    {previewData.flavors.map(
                      (flavor, index) =>
                        flavor && (
                          <button
                            key={index}
                            onClick={() => handleFlavorSelect(index)}
                            className={`px-3 py-1 border rounded-lg text-sm font-medium transition duration-200 ${
                              previewData.deletedFlavors[index]
                                ? "line-through text-gray-500"
                                : selectedFlavorIndex === index
                                ? "bg-green-500 text-white border-green-500"
                                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                            }`}
                          >
                            {flavor}
                          </button>
                        )
                    )}
                  </div>
                </div>
              )}
              {previewData.colors.some((color, index) => color && !previewData.deletedColors[index]) && (
                <div className="mb-5">
                  <span className="text-sm font-semibold text-gray-700 mb-2 block">
                    Color: {previewData.colors[selectedColorIndex] || "Select a color"}
                  </span>
                  <div className="flex gap-2 flex-wrap">
                    {previewData.colors.map(
                      (color, index) =>
                        color && (
                          <button
                            key={index}
                            onClick={() => handleColorSelect(index)}
                            className={`px-3 py-1 border rounded-lg text-sm font-medium transition duration-200 ${
                              previewData.deletedColors[index]
                                ? "line-through text-gray-500"
                                : selectedColorIndex === index
                                ? "bg-green-500 text-white border-green-500"
                                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                            }`}
                          >
                            {color}
                          </button>
                        )
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="light" />
    </div>
  );
}