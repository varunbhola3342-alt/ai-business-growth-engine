import { db } from "@/server/db";
import { generateBusinessAudit } from "@/server/ai";
import Link from "next/link";

export default async function DashboardPage() {
  const business = await db.business.findFirst({
    orderBy: { updatedAt: "desc" },
  });

  const monthlyRevenue = business?.monthlyRevenue || 0;
  const monthlyExpenses = business?.monthlyExpenses || 0;
  const netProfit = monthlyRevenue - monthlyExpenses;
  const profitMargin = monthlyRevenue > 0 ? Math.round((netProfit / monthlyRevenue) * 100) : 0;
  const primaryGoal = business?.primaryGoal || "Increase Revenue";
  const biggestChallenge = business?.biggestChallenge || "General Growth";
  const customerCount = business?.customerCount || 0;

  const aiAudit = await generateBusinessAudit({
    monthlyRevenue,
    monthlyExpenses,
    customerCount,
    primaryGoal,
    biggestChallenge,
  });

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between rounded-lg bg-white p-6 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">AI Business Growth Engine</h1>
            <p className="text-sm text-gray-600">
              Industry: {business?.industry || "SaaS"} | Goal: {primaryGoal}
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              href="/onboarding"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Update Metrics
            </Link>
            <Link
              href="/login"
              className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
            >
              Log Out
            </Link>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
            <p className="text-3xl font-bold text-gray-900">${monthlyRevenue.toLocaleString()}</p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-600">Monthly Expenses</p>
            <p className="text-3xl font-bold text-gray-900">${monthlyExpenses.toLocaleString()}</p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-600">Net Profit</p>
            <p className={`text-3xl font-bold ${netProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
              ${netProfit.toLocaleString()}
            </p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-600">Profit Margin</p>
            <p className="text-3xl font-bold text-blue-600">{profitMargin}%</p>
          </div>
        </div>

        <div className="rounded-lg bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-gray-900">AI Growth Engine Audit</h2>
          <div className="mb-6 rounded-lg border border-yellow-200 bg-yellow-50 p-4">
            <p className="font-semibold text-yellow-800">{aiAudit.auditTitle}</p>
            <p className="text-sm text-yellow-700 mt-1">{aiAudit.auditDescription}</p>
          </div>
          <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
            <h3 className="font-semibold text-blue-900 mb-2">Recommended Action Plan</h3>
            <ul className="list-inside list-disc space-y-1 text-sm text-blue-800">
              {aiAudit.actionPlan?.map((step: string, index: number) => (
                <li key={index}>{step}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}