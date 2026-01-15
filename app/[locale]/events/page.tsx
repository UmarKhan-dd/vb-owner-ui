"use client";

import { useTranslations } from "next-intl";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Events() {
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

  // Sample events data
  const upcomingEvents = [
    {
      id: "#EVT-001",
      title: "Riyadh Padel Championship",
      venue: "Riyadh Tennis Court",
      date: "2025-01-15",
      time: "14:00 - 18:00",
      participants: 32,
      status: "upcoming",
      prize: "SAR 5,000",
    },
    {
      id: "#EVT-002",
      title: "Jeddah Open Tournament",
      venue: "Desert Tennis Court",
      date: "2025-01-20",
      time: "09:00 - 17:00",
      participants: 64,
      status: "upcoming",
      prize: "SAR 10,000",
    },
    {
      id: "#EVT-003",
      title: "Golden Arena Cup",
      venue: "Golden Arena",
      date: "2025-01-10",
      time: "15:00 - 19:00",
      participants: 16,
      status: "ongoing",
      prize: "SAR 3,000",
    },
  ];

  const eventHistory = [
    {
      id: "#EVT-000",
      title: "Dammam Winter Open",
      venue: "Golden Arena",
      date: "2024-12-15",
      participants: 48,
      winner: "Ahmed Al-Rajhi",
      revenue: "SAR 7,200",
    },
    {
      id: "#EVT-00-1",
      title: "Medina Padel Masters",
      venue: "Victory Sports Complex",
      date: "2024-12-08",
      participants: 24,
      winner: "Sarah M. Al-Zahra",
      revenue: "SAR 3,600",
    },
  ];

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
      <Sidebar locale={locale} />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <Header
          title="Events Management"
          locale={locale}
          onLogout={handleLogout}
          userName={"Guest User"}
        />

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Total Events
              </h3>
              <p className="text-3xl font-bold text-[#0B5E3B]">24</p>
              <p className="text-xs text-green-600 mt-2 flex items-center">
                ↑ 20% This Month
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Upcoming Events
              </h3>
              <p className="text-3xl font-bold text-gray-800">8</p>
              <p className="text-xs text-blue-600 mt-2">Next: Jan 10</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Total Participants
              </h3>
              <p className="text-3xl font-bold text-gray-800">156</p>
              <p className="text-xs text-purple-600 mt-2">Across all events</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Event Revenue
              </h3>
              <p className="text-3xl font-bold text-gray-800">SAR 32K</p>
              <p className="text-xs text-green-600 mt-2 flex items-center">
                ↑ 15% This Month
              </p>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-semibold text-gray-800">Upcoming Events</h3>
              <button className="text-sm text-[#0B5E3B] font-medium hover:underline">
                Create New Event
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    <th className="px-6 py-3 font-medium">Event ID</th>
                    <th className="px-6 py-3 font-medium">Event Name</th>
                    <th className="px-6 py-3 font-medium">Venue</th>
                    <th className="px-6 py-3 font-medium">Date & Time</th>
                    <th className="px-6 py-3 font-medium">Participants</th>
                    <th className="px-6 py-3 font-medium">Prize Pool</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {upcomingEvents.map((event, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {event.id}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {event.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {event.venue}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <div>
                          <div>{event.date}</div>
                          <div className="text-xs text-gray-500">
                            {event.time}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {event.participants}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {event.prize}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            event.status === "upcoming"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {event.status === "upcoming" ? "Upcoming" : "Ongoing"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Event History */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-semibold text-gray-800">
                Recent Event History
              </h3>
              <button className="text-sm text-[#0B5E3B] font-medium hover:underline">
                View All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    <th className="px-6 py-3 font-medium">Event ID</th>
                    <th className="px-6 py-3 font-medium">Event Name</th>
                    <th className="px-6 py-3 font-medium">Venue</th>
                    <th className="px-6 py-3 font-medium">Date</th>
                    <th className="px-6 py-3 font-medium">Participants</th>
                    <th className="px-6 py-3 font-medium">Winner</th>
                    <th className="px-6 py-3 font-medium">Revenue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {eventHistory.map((event, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {event.id}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {event.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {event.venue}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {event.date}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {event.participants}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {event.winner}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {event.revenue}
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
