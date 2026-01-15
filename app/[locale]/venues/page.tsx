"use client";

import { useTranslations } from "next-intl";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Venues() {
  const params = useParams();
  const locale = params.locale as string;
  const status = null;
  const router = useRouter();
  const t = useTranslations();

  const handleLogout = async () => {
    // Redirect to login
    router.push(`/${locale}/login`);
  };

  // Sample venues data with detailed information
  const venues = [
    {
      id: "V-001",
      name: "Riyadh Tennis Court",
      location: "Riyadh",
      address: "King Fahd District, Riyadh 12345",
      capacity: 4,
      courts: 4,
      surface: "Artificial Grass",
      bookingRate: "SAR 120/hour",
      monthlyRevenue: "SAR 17,040",
      utilization: "78%",
      status: "Active",
      rating: 4.8,
      amenities: ["Parking", "Pro Shop", "Cafe", "Equipment Rental"],
      manager: "Ahmed Al-Mansouri",
      lastMaintenance: "2024-12-20",
      image: "/api/placeholder/300/200",
    },
    {
      id: "V-002",
      name: "Desert Tennis Court",
      location: "Jeddah",
      address: "Corniche Road, Jeddah 23456",
      capacity: 2,
      courts: 2,
      surface: "Hard Court",
      bookingRate: "SAR 100/hour",
      monthlyRevenue: "SAR 8,900",
      utilization: "65%",
      status: "Active",
      rating: 4.5,
      amenities: ["Parking", "Water Fountain", "Changing Rooms"],
      manager: "Sarah Al-Zahra",
      lastMaintenance: "2024-12-18",
      image: "/api/placeholder/300/200",
    },
    {
      id: "V-003",
      name: "Golden Arena",
      location: "Dammam",
      address: "King Abdullah Street, Dammam 34567",
      capacity: 6,
      courts: 6,
      surface: "Hybrid Surface",
      bookingRate: "SAR 120/hour",
      monthlyRevenue: "SAR 24,360",
      utilization: "85%",
      status: "Active",
      rating: 4.9,
      amenities: [
        "Parking",
        "Pro Shop",
        "Cafe",
        "Equipment Rental",
        "Tournament Hall",
        "VIP Lounges",
      ],
      manager: "Khalid bin Salman",
      lastMaintenance: "2024-12-22",
      image: "/api/placeholder/300/200",
    },
    {
      id: "V-004",
      name: "Victory Sports Complex",
      location: "Medina",
      address: "Prince Abdul Majeed Road, Medina 45678",
      capacity: 3,
      courts: 3,
      surface: "Artificial Grass",
      bookingRate: "SAR 100/hour",
      monthlyRevenue: "SAR 6,700",
      utilization: "45%",
      status: "Maintenance",
      rating: 4.2,
      amenities: ["Parking", "Equipment Rental"],
      manager: "Fatima Al-Otaibi",
      lastMaintenance: "2024-12-15",
      image: "/api/placeholder/300/200",
    },
  ];

  const venueStats = {
    totalVenues: 4,
    activeVenues: 3,
    totalCourts: 15,
    averageUtilization: "68%",
    monthlyRevenue: "SAR 56,000",
    averageRating: 4.6,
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
          title={t("pages.venues.title")}
          locale={locale}
          onLogout={handleLogout}
          userName={"Guest User"}
        />

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-8">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Total Venues
              </h3>
              <p className="text-2xl font-bold text-[#0B5E3B]">
                {venueStats.totalVenues}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Active Venues
              </h3>
              <p className="text-2xl font-bold text-green-600">
                {venueStats.activeVenues}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Total Courts
              </h3>
              <p className="text-2xl font-bold text-gray-800">
                {venueStats.totalCourts}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Avg Utilization
              </h3>
              <p className="text-2xl font-bold text-blue-600">
                {venueStats.averageUtilization}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Monthly Revenue
              </h3>
              <p className="text-2xl font-bold text-purple-600">
                {venueStats.monthlyRevenue}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Avg Rating
              </h3>
              <p className="text-2xl font-bold text-yellow-600">
                {venueStats.averageRating}★
              </p>
            </div>
          </div>

          {/* Venue Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {venues.map((venue, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {venue.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {venue.location} • {venue.address}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        venue.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {venue.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs text-gray-500">Capacity</p>
                      <p className="text-lg font-semibold">
                        {venue.capacity} players
                      </p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs text-gray-500">Courts</p>
                      <p className="text-lg font-semibold">{venue.courts}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs text-gray-500">Rate</p>
                      <p className="text-lg font-semibold">
                        {venue.bookingRate}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs text-gray-500">Utilization</p>
                      <p className="text-lg font-semibold">
                        {venue.utilization}
                      </p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Monthly Performance
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-[#0B5E3B]">
                        {venue.monthlyRevenue}
                      </span>
                      <div className="flex items-center">
                        <span className="text-yellow-500 mr-1">★</span>
                        <span className="text-sm font-medium">
                          {venue.rating}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Amenities
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {venue.amenities.map((amenity, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>Manager: {venue.manager}</span>
                      <span>Surface: {venue.surface}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-600 mt-1">
                      <span>Last Maintenance: {venue.lastMaintenance}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Venue Performance Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-semibold text-gray-800">
                Detailed Performance Metrics
              </h3>
              <button className="text-sm text-[#0B5E3B] font-medium hover:underline">
                Export Report
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    <th className="px-6 py-3 font-medium">Venue ID</th>
                    <th className="px-6 py-3 font-medium">Name</th>
                    <th className="px-6 py-3 font-medium">Location</th>
                    <th className="px-6 py-3 font-medium">Courts</th>
                    <th className="px-6 py-3 font-medium">Capacity</th>
                    <th className="px-6 py-3 font-medium">Rate/Hour</th>
                    <th className="px-6 py-3 font-medium">Monthly Revenue</th>
                    <th className="px-6 py-3 font-medium">Utilization</th>
                    <th className="px-6 py-3 font-medium">Rating</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {venues.map((venue, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {venue.id}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {venue.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {venue.location}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {venue.courts}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {venue.capacity}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {venue.bookingRate}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {venue.monthlyRevenue}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {venue.utilization}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <span className="text-yellow-500 mr-1">★</span>
                          {venue.rating}
                        </div>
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
        </div>
      </main>
    </div>
  );
}
