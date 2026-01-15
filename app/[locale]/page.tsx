"use client";

import { useTranslations } from "next-intl";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const { locale } = useParams() as { locale: string };
  const router = useRouter();
  const t = useTranslations();

  // Check for guest mode
  const isGuestMode =
    typeof window !== "undefined" &&
    document.cookie.includes("guest-mode=true");

  const handleLogout = async () => {
    // Redirect to login
    router.push(`/${locale}/login`);
  };

  // Sample data for dashboard
  const venueStats = [
    {
      name: "Riyadh Tennis Court",
      location: "Riyadh",
      capacity: 4,
      bookings: 142,
      revenue: "SAR 17,040",
      status: "Active",
    },
    {
      name: "Desert Tennis Court",
      location: "Jeddah",
      capacity: 2,
      bookings: 89,
      revenue: "SAR 8,900",
      status: "Active",
    },
    {
      name: "Golden Arena",
      location: "Dammam",
      capacity: 6,
      bookings: 203,
      revenue: "SAR 24,360",
      status: "Active",
    },
    {
      name: "Victory Sports Complex",
      location: "Medina",
      capacity: 3,
      bookings: 67,
      revenue: "SAR 6,700",
      status: "Maintenance",
    },
  ];

  const bookingTrends = [
    { month: "Jan", bookings: 120, revenue: 14400 },
    { month: "Feb", bookings: 145, revenue: 17400 },
    { month: "Mar", bookings: 162, revenue: 19440 },
    { month: "Apr", bookings: 178, revenue: 21360 },
    { month: "May", bookings: 201, revenue: 24120 },
    { month: "Jun", bookings: 186, revenue: 22320 },
  ];

  const topCustomers = [
    {
      name: "Ahmed Al-Rajhi",
      bookings: 15,
      totalSpent: "SAR 1,800",
      lastVisit: "2 days ago",
    },
    {
      name: "Sarah M. Al-Zahra",
      bookings: 12,
      totalSpent: "SAR 1,440",
      lastVisit: "1 week ago",
    },
    {
      name: "Khalid bin Salman",
      bookings: 10,
      totalSpent: "SAR 1,200",
      lastVisit: "3 days ago",
    },
    {
      name: "Fatima Al-Otaibi",
      bookings: 8,
      totalSpent: "SAR 960",
      lastVisit: "5 days ago",
    },
  ];

  const recentBookings = [
    {
      id: "#BK-9321",
      customer: "Ahmed Al-Rajhi",
      venue: "Riyadh Tennis Court",
      date: "Today, 16:00",
      status: "paid",
      amount: "120 SAR",
    },
    {
      id: "#BK-9320",
      customer: "Sarah M.",
      venue: "Desert Tennis Court",
      date: "Today, 14:30",
      status: "checkedIn",
      amount: "100 SAR",
    },
    {
      id: "#BK-9319",
      customer: "Guest User",
      venue: "Riyadh Tennis Court",
      date: "Tomorrow, 10:00",
      status: "pending",
      amount: "120 SAR",
    },
    {
      id: "#BK-9318",
      customer: "Omar Al-Dosari",
      venue: "Golden Arena",
      date: "Tomorrow, 15:00",
      status: "confirmed",
      amount: "120 SAR",
    },
  ];

  return (
    <div className={`flex h-screen bg-gray-50`}>
      <Sidebar locale={locale} />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <Header
          title={t("pages.dashboard.ownerDashboard")}
          locale={locale}
          onLogout={handleLogout}
          userName={"Guest User"}
        />

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                {t("pages.dashboard.totalRevenue")}
              </h3>
              <p className="text-3xl font-bold text-[#0B5E3B]">SAR 56,700</p>
              <p className="text-xs text-green-600 mt-2 flex items-center">
                ↑ 12% {t("pages.dashboard.fromLastMonth")}
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                {t("pages.dashboard.totalBookings")}
              </h3>
              <p className="text-3xl font-bold text-gray-800">501</p>
              <p className="text-xs text-green-600 mt-2 flex items-center">
                ↑ 8% {t("pages.dashboard.fromLastMonth")}
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                {t("pages.dashboard.activeVenues")}
              </h3>
              <p className="text-3xl font-bold text-gray-800">4</p>
              <p className="text-xs text-gray-400 mt-2">3 Operational</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Avg. Booking Value
              </h3>
              <p className="text-3xl font-bold text-gray-800">SAR 113</p>
              <p className="text-xs text-blue-600 mt-2 flex items-center">
                ↑ 5% {t("pages.dashboard.fromLastMonth")}
              </p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Booking Trends Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-4">
                Booking Trends (Last 6 Months)
              </h3>
              <div className="h-48 flex items-end justify-between space-x-2">
                {bookingTrends.map((trend, index) => (
                  <div
                    key={trend.month}
                    className="flex-1 flex flex-col items-center"
                  >
                    <div
                      className="w-full bg-[#0B5E3B] rounded-t-sm flex-1 min-h-[20px]"
                      style={{ height: `${(trend.bookings / 250) * 100}%` }}
                    ></div>
                    <span className="text-xs text-gray-500 mt-2">
                      {trend.month}
                    </span>
                    <span className="text-xs font-medium text-gray-700">
                      {trend.bookings}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-4">
                Revenue Growth (SAR)
              </h3>
              <div className="h-48 flex items-end justify-between space-x-2">
                {bookingTrends.map((trend, index) => (
                  <div
                    key={trend.month}
                    className="flex-1 flex flex-col items-center"
                  >
                    <div
                      className="w-full bg-blue-500 rounded-t-sm flex-1 min-h-[20px]"
                      style={{ height: `${(trend.revenue / 30000) * 100}%` }}
                    ></div>
                    <span className="text-xs text-gray-500 mt-2">
                      {trend.month}
                    </span>
                    <span className="text-xs font-medium text-gray-700">
                      {(trend.revenue / 1000).toFixed(0)}K
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tables Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Venue Performance */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-semibold text-gray-800">
                  Venue Performance
                </h3>
                <button className="text-sm text-[#0B5E3B] font-medium hover:underline">
                  View All
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                    <tr>
                      <th className="px-6 py-3 font-medium">Venue</th>
                      <th className="px-6 py-3 font-medium">Bookings</th>
                      <th className="px-6 py-3 font-medium">Revenue</th>
                      <th className="px-6 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {venueStats.slice(0, 3).map((venue, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {venue.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {venue.location}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {venue.bookings}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {venue.revenue}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2 py-1 text-xs font-semibold rounded-full ${
                              venue.status === "Active"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {venue.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top Customers */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-semibold text-gray-800">Top Customers</h3>
                <button className="text-sm text-[#0B5E3B] font-medium hover:underline">
                  View All
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                    <tr>
                      <th className="px-6 py-3 font-medium">Customer</th>
                      <th className="px-6 py-3 font-medium">Bookings</th>
                      <th className="px-6 py-3 font-medium">Total Spent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {topCustomers.map((customer, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {customer.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {customer.lastVisit}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {customer.bookings}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {customer.totalSpent}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-semibold text-gray-800">Recent Bookings</h3>
              <button className="text-sm text-[#0B5E3B] font-medium hover:underline">
                View All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    <th className="px-6 py-3 font-medium">Booking ID</th>
                    <th className="px-6 py-3 font-medium">Customer</th>
                    <th className="px-6 py-3 font-medium">Venue</th>
                    <th className="px-6 py-3 font-medium">Date & Time</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentBookings.map((booking, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {booking.id}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {booking.customer}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {booking.venue}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {booking.date}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            booking.status === "paid"
                              ? "bg-green-100 text-green-700"
                              : booking.status === "checkedIn"
                              ? "bg-blue-100 text-blue-700"
                              : booking.status === "confirmed"
                              ? "bg-purple-100 text-purple-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {booking.status === "paid"
                            ? "Paid"
                            : booking.status === "checkedIn"
                            ? "Checked In"
                            : booking.status === "confirmed"
                            ? "Confirmed"
                            : "Pending"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {booking.amount}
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
