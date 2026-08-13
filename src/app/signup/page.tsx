"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", businessName: "", industry: "SaaS" });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      router.push("/login");
    } else {
      setError(data.error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg bg-white p-6 shadow-md">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">Create Your Account</h1>
        {error && <div className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">{error}</div>}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Full Name</label>
          <input type="text" required className="mt-1 w-full rounded border p-2" onChange={e => setForm({...form, name: e.target.value})} />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Email Address</label>
          <input type="email" required className="mt-1 w-full rounded border p-2" onChange={e => setForm({...form, email: e.target.value})} />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input type="password" required className="mt-1 w-full rounded border p-2" onChange={e => setForm({...form, password: e.target.value})} />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Business Name</label>
          <input type="text" required className="mt-1 w-full rounded border p-2" onChange={e => setForm({...form, businessName: e.target.value})} />
        </div>
        <button type="submit" className="w-full rounded bg-blue-600 p-2 text-white font-semibold hover:bg-blue-700">Sign Up</button>
      </form>
    </div>
  );
}