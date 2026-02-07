// src/app/login/page.tsx
"use client";
import { useState } from "react";
import LoginForm from "../../components/LoginForm";

export default function LoginPage() {
  const [userType, setUserType] = useState<"customer" | "admin">("customer");

  return (
    <div className="max-w-3xl mx-auto mt-8 p-6 border rounded shadow">
      {/* Tabs */}
      <div className="flex mb-6 border-b">
        <button
          className={`px-4 py-2 font-semibold ${userType === "customer" ? "border-b-2 border-blue-500" : ""}`}
          onClick={() => setUserType("customer")}
        >
          Customer
        </button>
        <button
          className={`px-4 py-2 font-semibold ${userType === "admin" ? "border-b-2 border-blue-500" : ""}`}
          onClick={() => setUserType("admin")}
        >
          Admin
        </button>
      </div>

      {/* Login Form */}
      <LoginForm userType={userType} />
    </div>
  );
}
