"use client";

import { useState, useEffect } from "react";
import { FaBox, FaShoppingCart, FaUsers, FaDollarSign } from "react-icons/fa";
import { MdOutlineVerified } from "react-icons/md";
import Image from "next/image";
import SalesChart from "./AdminSalesChart";
import SalesByCategoryPieChart from "./AdminSalesByCategoryPieChart";

// Mock data for stats (replace with real data when backend is re-added)
const mockStats = {
  userCount: 150,
  productCount: 75,
  orderCount: 200,
  revenue: 1250000,
};

export default function DashboardOverview({ userRole }) {
  const [userCount] = useState(mockStats.userCount);
  const [productCount] = useState(mockStats.productCount);
  const [orderCount] = useState(mockStats.orderCount);
  const [revenue] = useState(mockStats.revenue);
  const [timeData, setTimeData] = useState({
    hours: "00",
    minutes: "00",
    seconds: "00",
    amPm: "AM",
    day: "Sunday",
    date: 1,
    month: "January",
    year: 2025,
  });

  // Get dynamic greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      return "🌞 Good Morning, Ali Raza! Ready to rock the day? 🚀";
    } else if (hour >= 12 && hour < 17) {
      return "☀️ Good Afternoon, Ali Raza! Keep ruling the dashboard! 💪";
    } else if (hour >= 17 && hour < 22) {
      return "🌅 Good Evening, Ali Raza! Time to wrap up strong! 😎";
    } else {
      return "🌙 Good Night, Ali Raza! Dream big and conquer tomorrow! ✨";
    }
  };

  // Clock logic
  useEffect(() => {
    const daysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const updateClock = () => {
      const date = new Date();
      let hours = date.getHours();
      const minutes = date.getMinutes();
      const seconds = date.getSeconds();
      const day = daysOfWeek[date.getDay()];
      const curDate = date.getDate();
      const month = monthNames[date.getMonth()];
      const year = date.getFullYear();
      const amPm = hours >= 12 ? "PM" : "AM";

      // Convert to 12-hour format
      hours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;

      // Pad single digits with leading zero
      setTimeData({
        hours: hours < 10 ? `0${hours}` : String(hours),
        minutes: minutes < 10 ? `0${minutes}` : String(minutes),
        seconds: seconds < 10 ? `0${seconds}` : String(seconds),
        amPm,
        day,
        date: curDate,
        month,
        year,
      });
    };

    updateClock(); // Initial call
    const intervalId = setInterval(updateClock, 1000); // Update every second

    return () => clearInterval(intervalId); // Cleanup on unmount
  }, []);

  const stats = [
    {
      label: "Total Products",
      value: productCount,
      icon: <FaBox className="w-10 h-10 text-green-600 transition-transform duration-300 group-hover:scale-110" />,
    },
    {
      label: "Total Orders",
      value: orderCount,
      icon: <FaShoppingCart className="w-10 h-10 text-green-600 transition-transform duration-300 group-hover:scale-110" />,
    },
    {
      label: "Total Users",
      value: userCount,
      icon: <FaUsers className="w-10 h-10 text-green-600 transition-transform duration-300 group-hover:scale-110" />,
    },
    {
      label: "Revenue",
      value: revenue,
      icon: <FaDollarSign className="w-10 h-10 text-green-600 transition-transform duration-300 group-hover:scale-110" />,
      isCurrency: true,
    },
  ];

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 drop-shadow-sm">
          Dashboard Overview
        </h1>
      </div>

      {/* User and Time/Date Boxes */}
      <div className="flex flex-col lg:flex-row gap-6 mb-8">
        {/* User Box */}
        <div className="flex gap-6 items-center border border-gray-300 bg-gradient-to-br from-green-50 to-green-100 sm:w-[480px] p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer">
          <Image
            unoptimized
            width={160}
            height={160}
            src="/Images/user.webp"
            className="w-40 h-40 rounded-full object-cover border-2 border-gray-400"
            alt="User profile"
          />
          <div className="flex flex-col justify-start gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-2 drop-shadow-sm">
              Ali Raza <MdOutlineVerified className="text-green-600 w-6 h-6" />
            </h2>
            <p className="text-lg text-gray-800 dark:text-gray-800">{getGreeting()}</p>
          </div>
        </div>

        {/* Time/Date Box */}
        <div className="flex gap-6 items-center border border-gray-300 bg-gradient-to-br from-green-50 to-green-100 sm:w-[480px] p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer">
          <div className="w-40 h-40 rounded-full border-2 border-gray-400 flex items-center justify-center bg-gray-200">
            <svg
              className="w-28 h-28 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div className="flex flex-col justify-start gap-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 drop-shadow-sm">
              {timeData.hours}:{timeData.minutes}:{timeData.seconds}{" "}
              <span className="text-xl">{timeData.amPm}</span>
            </h2>
            <p className="text-lg text-gray-800 dark:text-gray-800">
              {timeData.day}, {timeData.month} {timeData.date}, {timeData.year}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="group bg-white p-6 rounded-2xl shadow-md border border-gray-200 hover:bg-green-50 hover:text-green-600 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center space-x-4">
              {stat.icon}
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold text-gray-900 drop-shadow-sm">
                  {stat.isCurrency ? (
                    <>PKR {stat.value.toLocaleString("en-PK")}</>
                  ) : (
                    stat.value.toLocaleString("en-PK")
                  )}
                </h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="py-6">
          <SalesChart />
        </div>
        <div className="py-6">
          <SalesByCategoryPieChart />
        </div>
      </div>
    </div>
  );
}