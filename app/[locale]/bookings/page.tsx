/* eslint-disable react/no-unescaped-entities */
"use client";

import { useTranslations } from "next-intl";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Bookings() {
  const params = useParams();
  const locale = params.locale as string;
  const status = null;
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

  // Sample bookings data with comprehensive details
  const bookings = [
    {
      id: "#BK-9321",
      customer: "Ahmed Al-Rajhi",
      email: "ahmed.rajhi@email.com",
      phone: "+966501234567",
      venue: "Riyadh Tennis Court",
      court: "Court 1",
      date: "2025-12-24",
      time: "16:00 - 17:00",
      duration: 1,
      amount: "SAR 120",
      status: "paid",
      paymentMethod: "Credit Card",
      bookingType: "Individual",
      createdAt: "2025-12-20 14:30",
      notes: "Regular customer, prefers morning slots",
    },
    {
      id: "#BK-9320",
      customer: "Sarah M. Al-Zahra",
      email: "sarah.zahra@email.com",
      phone: "+966507654321",
      venue: "Desert Tennis Court",
      court: "Court 2",
      date: "2025-12-24",
      time: "14:30 - 16:00",
      duration: 1.5,
      amount: "SAR 150",
      status: "checkedIn",
      paymentMethod: "Debit Card",
      bookingType: "Group",
      createdAt: "2025-12-21 09:15",
      notes: "Birthday celebration booking",
    },
    {
      id: "#BK-9319",
      customer: "Guest User",
      email: "guest@email.com",
      phone: "+966500000000",
      venue: "Riyadh Tennis Court",
      court: "Court 3",
      date: "2025-12-25",
      time: "10:00 - 11:00",
      duration: 1,
      amount: "SAR 120",
      status: "pending",
      paymentMethod: "Cash",
      bookingType: "Individual",
      createdAt: "2025-12-22 16:45",
      notes: "First-time customer",
    },
    {
      id: "#BK-9318",
      customer: "Omar Al-Dosari",
      email: "omar.dosari@email.com",
      phone: "+966502468135",
      venue: "Golden Arena",
      court: "Court 5",
      date: "2025-12-25",
      time: "15:00 - 17:00",
      duration: 2,
      amount: "SAR 240",
      status: "confirmed",
      paymentMethod: "Digital Wallet",
      bookingType: "Tournament",
      createdAt: "2025-12-23 11:20",
      notes: "Tournament preparation",
    },
    {
      id: "#BK-9317",
      customer: "Fatima Al-Otaibi",
      email: "fatima.otaibi@email.com",
      phone: "+966509876543",
      venue: "Victory Sports Complex",
      court: "Court 1",
      date: "2025-12-26",
      time: "09:00 - 10:30",
      duration: 1.5,
      amount: "SAR 150",
      status: "cancelled",
      paymentMethod: "Credit Card",
      bookingType: "Individual",
      createdAt: "2025-12-23 13:10",
      notes: "Cancelled due to weather",
    },
  ];

  const bookingStats = {
    totalBookings: 501,
    todayBookings: 12,
    pendingBookings: 8,
    confirmedBookings: 15,
    cancelledBookings: 3,
    completionRate: "94.2%",
  };

  const statusColors: Record<string, string> = {
    paid: "bg-green-100 text-green-700",
    checkedIn: "bg-blue-100 text-blue-700",
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-purple-100 text-purple-700",
    cancelled: "bg-red-100 text-red-700",
    completed: "bg-gray-100 text-gray-700",
  };

  const statusLabels: Record<string, string> = {
    paid: "Paid",
    checkedIn: "Checked In",
    pending: "Pending",
    confirmed: "Confirmed",
    cancelled: "Cancelled",
    completed: "Completed",
  };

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
          title={t("pages.bookings.title")}
          locale={locale}
          onLogout={handleLogout}
          userName={"Guest User"}
        />

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-8">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Total Bookings
              </h3>
              <p className="text-2xl font-bold text-[#0B5E3B]">
                {bookingStats.totalBookings}
              </p>
              <p className="text-xs text-green-600 mt-1">+8% this month</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Today's Bookings
              </h3>
              <p className="text-2xl font-bold text-blue-600">
                {bookingStats.todayBookings}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Pending
              </h3>
              <p className="text-2xl font-bold text-yellow-600">
                {bookingStats.pendingBookings}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Confirmed
              </h3>
              <p className="text-2xl font-bold text-purple-600">
                {bookingStats.confirmedBookings}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Cancelled
              </h3>
              <p className="text-2xl font-bold text-red-600">
                {bookingStats.cancelledBookings}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Completion Rate
              </h3>
              <p className="text-2xl font-bold text-green-600">
                {bookingStats.completionRate}
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6">
            <div className="flex flex-wrap gap-4 items-center">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select className="border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-500">
                  <option>All Status</option>
                  <option>Paid</option>
                  <option>Pending</option>
                  <option>Confirmed</option>
                  <option>Cancelled</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Venue
                </label>
                <select className="border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-500">
                  <option>All Venues</option>
                  <option>Riyadh Tennis Court</option>
                  <option>Desert Tennis Court</option>
                  <option>Golden Arena</option>
                  <option>Victory Sports Complex</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date Range
                </label>
                <input
                  type="date"
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-500"
                  defaultValue="2025-12-24"
                />
              </div>
              <button className="bg-[#0B5E3B] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#094a2e] mt-5 cursor-pointer">
                New Booking
              </button>
            </div>
          </div>

          {/* Bookings Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-semibold text-gray-800">Recent Bookings</h3>
              <div className="flex gap-2">
                <button className="text-sm text-[#0B5E3B] font-medium hover:underline">
                  Export
                </button>
                <button className="text-sm text-[#0B5E3B] font-medium hover:underline">
                  Print
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    <th className="px-6 py-3 font-medium">Booking ID</th>
                    <th className="px-6 py-3 font-medium">Customer</th>
                    <th className="px-6 py-3 font-medium">Venue</th>
                    <th className="px-6 py-3 font-medium">Date & Time</th>
                    <th className="px-6 py-3 font-medium">Duration</th>
                    <th className="px-6 py-3 font-medium">Amount</th>
                    <th className="px-6 py-3 font-medium">Payment</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bookings.map((booking, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {booking.id}
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {booking.customer}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.email}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.phone}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm text-gray-900">
                            {booking.venue}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.court}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm text-gray-900">
                            {booking.date}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.time}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {booking.duration}h
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {booking.amount}
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm text-gray-900">
                            {booking.paymentMethod}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.bookingType}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            statusColors[booking.status]
                          }`}
                        >
                          {statusLabels[booking.status]}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button className="text-[#0B5E3B] text-xs font-medium hover:underline">
                            View
                          </button>
                          <button className="text-blue-600 text-xs font-medium hover:underline">
                            Edit
                          </button>
                          {booking.status === "pending" && (
                            <button className="text-green-600 text-xs font-medium hover:underline">
                              Confirm
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Booking Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-4">
                Booking Trends
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    Morning (6AM-12PM)
                  </span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                      <div
                        className="bg-[#0B5E3B] h-2 rounded-full"
                        style={{ width: "75%" }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-500">
                      75%
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    Afternoon (12PM-6PM)
                  </span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: "90%" }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-500">
                      90%
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    Evening (6PM-12AM)
                  </span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                      <div
                        className="bg-purple-500 h-2 rounded-full"
                        style={{ width: "60%" }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-500">
                      60%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-4">
                Popular Time Slots
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    4:00 PM - 5:00 PM
                  </span>
                  <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                    <div
                      className="bg-[#0B5E3B] h-2 rounded-full"
                      style={{ width: "75%" }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-500">75%</span>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-4">
                Popular Time Slots
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    4:00 PM - 5:00 PM
                  </span>
                  <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                    <div
                      className="bg-[#0B5E3B] h-2 rounded-full"
                      style={{ width: "75%" }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-500">75%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
