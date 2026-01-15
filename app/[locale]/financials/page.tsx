"use client";

import { useTranslations } from "next-intl";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Financials() {
  const params = useParams();
  const locale = params.locale as string;
  const status = null;
  const router = useRouter();
  const t = useTranslations();

  const handleLogout = async () => {
    // Redirect to login
    router.push(`/${locale}/login`);
  };

  // Sample financial data
  const monthlyRevenue = [
    { month: "Jan", revenue: 45600, bookings: 380, profit: 18240 },
    { month: "Feb", revenue: 52300, bookings: 436, profit: 20920 },
    { month: "Mar", revenue: 48900, bookings: 408, profit: 19560 },
    { month: "Apr", revenue: 56700, bookings: 473, profit: 22680 },
    { month: "May", revenue: 61200, bookings: 510, profit: 24480 },
    { month: "Jun", revenue: 58900, bookings: 491, profit: 23560 },
  ];

  const venueRevenue = [
    { venue: "Golden Arena", revenue: 24360, bookings: 203, percentage: 43.5 },
    {
      venue: "Riyadh Tennis Court",
      revenue: 17040,
      bookings: 142,
      percentage: 30.4,
    },
    {
      venue: "Desert Tennis Court",
      revenue: 8900,
      bookings: 89,
      percentage: 15.9,
    },
    {
      venue: "Victory Sports Complex",
      revenue: 6700,
      bookings: 67,
      percentage: 12.0,
    },
  ];

  const paymentMethods = [
    {
      method: "Credit Card",
      amount: 32100,
      percentage: 57.3,
      transactions: 281,
    },
    {
      method: "Debit Card",
      amount: 15800,
      percentage: 28.2,
      transactions: 142,
    },
    { method: "Cash", amount: 5600, percentage: 10.0, transactions: 48 },
    {
      method: "Digital Wallet",
      amount: 2500,
      percentage: 4.5,
      transactions: 20,
    },
  ];

  const expenses = [
    { category: "Staff Salaries", amount: 15000, percentage: 45.5 },
    { category: "Maintenance", amount: 5800, percentage: 17.6 },
    { category: "Utilities", amount: 3200, percentage: 9.7 },
    { category: "Marketing", amount: 2800, percentage: 8.5 },
    { category: "Equipment", amount: 2200, percentage: 6.7 },
    { category: "Insurance", amount: 1800, percentage: 5.5 },
    { category: "Other", amount: 2200, percentage: 6.7 },
  ];

  const financialStats = {
    totalRevenue: "SAR 56,900",
    totalBookings: 501,
    netProfit: "SAR 22,680",
    profitMargin: "39.9%",
    averageBookingValue: "SAR 113",
    monthlyGrowth: "+8.2%",
  };
  // Check for guest mode
  const isGuestMode =
    typeof window !== "undefined" &&
    document.cookie.includes("guest-mode=true");

  // Show loading while checking authentication
  if (status === "loading" && !isGuestMode) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0B5E3B] mx-auto"></div>
          <p className="mt-4 text-gray-600">{t("loading")}</p>
        </div>
      </div>
    );
  }

  // Don't render if not authenticated and not in guest mode
  if (status === "unauthenticated" && !isGuestMode) {
    return null;
  }

  return (
    <div className={`flex h-screen bg-gray-50`}>
      {/* Sidebar */}
      <Sidebar locale={locale} />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <Header
          title={t("pages.financials.title")}
          locale={locale}
          onLogout={handleLogout}
          userName={"Guest User"}
        />

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-8">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Total Revenue
              </h3>
              <p className="text-2xl font-bold text-[#0B5E3B]">
                {financialStats.totalRevenue}
              </p>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                ↑ {financialStats.monthlyGrowth}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Total Bookings
              </h3>
              <p className="text-2xl font-bold text-gray-800">
                {financialStats.totalBookings}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Net Profit
              </h3>
              <p className="text-2xl font-bold text-green-600">
                {financialStats.netProfit}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Profit Margin
              </h3>
              <p className="text-2xl font-bold text-blue-600">
                {financialStats.profitMargin}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Avg. Booking
              </h3>
              <p className="text-2xl font-bold text-purple-600">
                {financialStats.averageBookingValue}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Growth Rate
              </h3>
              <p className="text-2xl font-bold text-yellow-600">
                {financialStats.monthlyGrowth}
              </p>
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
            <h3 className="font-semibold text-gray-800 mb-4">
              Monthly Revenue & Profit Trend
            </h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {monthlyRevenue.map((data, index) => (
                <div
                  key={data.month}
                  className="flex-1 flex flex-col items-center"
                >
                  <div className="w-full flex flex-col items-center mb-2">
                    <div
                      className="w-full bg-[#0B5E3B] rounded-t-sm"
                      style={{ height: `${(data.revenue / 70000) * 180}px` }}
                    ></div>
                    <div
                      className="w-full bg-green-500 rounded-b-sm"
                      style={{ height: `${(data.profit / 30000) * 180}px` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">{data.month}</span>
                  <span className="text-xs font-medium text-gray-700">
                    {(data.revenue / 1000).toFixed(0)}K
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-[#0B5E3B] rounded-sm mr-2"></div>
                <span className="text-sm text-gray-600">Revenue</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-sm mr-2"></div>
                <span className="text-sm text-gray-600">Profit</span>
              </div>
            </div>
          </div>

          {/* Tables Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Revenue by Venue */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-semibold text-gray-800">
                  Revenue by Venue
                </h3>
                <button className="text-sm text-[#0B5E3B] font-medium hover:underline">
                  View Details
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                    <tr>
                      <th className="px-6 py-3 font-medium">Venue</th>
                      <th className="px-6 py-3 font-medium">Revenue</th>
                      <th className="px-6 py-3 font-medium">Bookings</th>
                      <th className="px-6 py-3 font-medium">Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {venueRevenue.map((venue, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {venue.venue}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {venue.revenue}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {venue.bookings}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                              <div
                                className="bg-[#0B5E3B] h-2 rounded-full"
                                style={{ width: `${venue.percentage}%` }}
                              ></div>
                            </div>
                            {venue.percentage}%
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-semibold text-gray-800">Payment Methods</h3>
                <button className="text-sm text-[#0B5E3B] font-medium hover:underline">
                  Payment Report
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                    <tr>
                      <th className="px-6 py-3 font-medium">Method</th>
                      <th className="px-6 py-3 font-medium">Amount</th>
                      <th className="px-6 py-3 font-medium">Transactions</th>
                      <th className="px-6 py-3 font-medium">Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {paymentMethods.map((method, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {method.method}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {method.amount}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {method.transactions}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                              <div
                                className="bg-blue-500 h-2 rounded-full"
                                style={{ width: `${method.percentage}%` }}
                              ></div>
                            </div>
                            {method.percentage}%
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Expenses Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-semibold text-gray-800">
                Monthly Expenses Breakdown
              </h3>
              <button className="text-sm text-[#0B5E3B] font-medium hover:underline">
                Expense Report
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    <th className="px-6 py-3 font-medium">Category</th>
                    <th className="px-6 py-3 font-medium">Amount</th>
                    <th className="px-6 py-3 font-medium">Percentage</th>
                    <th className="px-6 py-3 font-medium">Visual</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {expenses.map((expense, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {expense.category}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {expense.amount}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {expense.percentage}%
                      </td>
                      <td className="px-6 py-4">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-red-500 h-2 rounded-full"
                            style={{ width: `${expense.percentage * 2}%` }}
                          ></div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
