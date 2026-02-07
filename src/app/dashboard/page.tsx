// src/app/dashboard/page.tsx
"use client";
import { useState, useEffect } from "react";

type DashboardStats = {
  totalProductsSold: number;
  totalRevenueMonth: number;
  totalRevenueYear: number;
  totalOrders: number;
};

// Mock statistics
const mockStats: DashboardStats = {
  totalProductsSold: 120,
  totalRevenueMonth: 450,
  totalRevenueYear: 5400,
  totalOrders: 80,
};

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    // Simulate fetching data
    setStats(mockStats);
  }, []);

  if (!stats) return <p>Loading dashboard...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="border p-4 rounded shadow bg-blue-50">
          <p className="text-gray-500">Total Products Sold</p>
          <p className="text-2xl font-bold">{stats.totalProductsSold}</p>
        </div>
        <div className="border p-4 rounded shadow bg-green-50">
          <p className="text-gray-500">Revenue This Month</p>
          <p className="text-2xl font-bold">
            ${stats.totalRevenueMonth.toFixed(2)}
          </p>
        </div>
        <div className="border p-4 rounded shadow bg-yellow-50">
          <p className="text-gray-500">Revenue This Year</p>
          <p className="text-2xl font-bold">
            ${stats.totalRevenueYear.toFixed(2)}
          </p>
        </div>
        <div className="border p-4 rounded shadow bg-purple-50">
          <p className="text-gray-500">Total Orders</p>
          <p className="text-2xl font-bold">{stats.totalOrders}</p>
        </div>
      </div>
    </div>
  );
}
