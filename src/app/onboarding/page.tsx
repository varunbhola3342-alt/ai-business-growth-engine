"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    website: "",
    monthlyRevenue: "",
    monthlyExpenses: "",
    customerCount: "",
    primaryGoal: "Increase Revenue",
    biggestChallenge: "Lead Generation",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let businessId = "";
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);
          businessId = user?.businesses?.[0]?.id || "";
        } catch (err) {
          console.error("Failed to parse user session", err);
        }
      }

      const res = await fetch("/api/business/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ businessId, ...form }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push("/dashboard");
        router.refresh();
      } else {
        setError(data.error || "Something went wrong.");
        setLoading(false);
      }
    } catch (err) {
      console.error("Submission error:", err);
      setError("An unexpected error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-lg rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">Tell Us About Your Business</h1>
        <p className="mb-6 text-sm text-gray-600">Provide basic metrics so our engine can analyze revenue leaks and growth opportunities.</p>

        {error && <div className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">{error}</div>}

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Website URL</label>
          <input
            type="url"
            placeholder="https://example.com"
            className="mt-1 w-full rounded border p-2 text-gray-900"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Monthly Revenue ($)</label>
            <input
              type="number"
              placeholder="10000"
              className="mt-1 w-full rounded border p-2 text-gray-900"
              value={form.monthlyRevenue}
              onChange={(e) => setForm({ ...form, monthlyRevenue: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Monthly Expenses ($)</label>
            <input
              type="number"
              placeholder="5000"
              className="mt-1 w-full rounded border p-2 text-gray-900"
              value={form.monthlyExpenses}
              onChange={(e) => setForm({ ...form, monthlyExpenses: e.target.value })}
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Total Active Customers / Clients</label>
          <input
            type="number"
            placeholder="50"
            className="mt-1 w-full rounded border p-2 text-gray-900"
            value={form.customerCount}
            onChange={(e) => setForm({ ...form, customerCount: e.target.value })}
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Primary Goal</label>
          <select
            className="mt-1 w-full rounded border p-2 text-gray-900"
            value={form.primaryGoal}
            onChange={(e) => setForm({ ...form, primaryGoal: e.target.value })}
          >
            <option value="Increase Revenue">Increase Revenue</option>
            <option value="Reduce Customer Churn">Reduce Customer Churn</option>
            <option value="Automate Operations">Automate Operations</option>
            <option value="Improve Website Conversion">Improve Website Conversion</option>
          </select>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700">Biggest Challenge</label>
          <select
            className="mt-1 w-full rounded border p-2 text-gray-900"
            value={form.biggestChallenge}
            onChange={(e) => setForm({ ...form, biggestChallenge: e.target.value })}
          >
            <option value="Lead Generation">Lead Generation</option>
            <option value="Follow-up & Sales Closing">Follow-up & Sales Closing</option>
            <option value="High Operational Costs">High Operational Costs</option>
            <option value="Customer Retention">Customer Retention</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-blue-600 p-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Saving Profile..." : "Complete Onboarding"}
        </button>
      </form>
    </div>
  );
}