// src/components/LoginForm.tsx
"use client";
import { useState, FormEvent } from "react";

type LoginFormProps = {
  userType: "customer" | "admin";
};

export default function LoginForm({ userType }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // For now, just log inputs
    console.log(`Logging in as ${userType}:`, { email, password });
    alert(`Logging in as ${userType}: ${email}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-6 flex flex-col gap-4"
    >
      <h3 className="text-xl font-bold">
        {userType === "customer" ? "Customer Login" : "Admin Login"}
      </h3>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 rounded"
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 rounded"
        required
      />
      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        Login
      </button>
    </form>
  );
}
