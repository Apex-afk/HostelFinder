import { useState } from "react";
import {
  Shield, Building2, Users, Star, Eye, Check, X, Trash2,
  BarChart3, TrendingUp, AlertCircle,
} from "lucide-react";
import { SAMPLE_LISTINGS, SAMPLE_REVIEWS } from "../utils/constants";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [listings, setListings] = useState(SAMPLE_LISTINGS);

  // Mock stats
  const stats = [
    { label: "Total Listings", value: listings.length, icon: Building2, color: "text-primary-500", bg: "bg-primary-100 dark:bg-primary-900/30" },
    { label: "Active Users", value: "245", icon: Users, color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-900/30" },
    { label: "Total Reviews", value: SAMPLE_REVIEWS.length, icon: Star, color: "text-yellow-500", bg: "bg-yellow-100 dark:bg-yellow-900/30" },
    { label: "Pending Approval", value: "3", icon: AlertCircle, color: "text-orange-500", bg: "bg-orange-100 dark:bg-orange-900/30" },
  ];

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "listings", label: "Listings", icon: Building2 },
    { id: "users", label: "Users", icon: Users },
    { id: "reviews", label: "Reviews", icon: Star },
  ];

  function handleApproveListing(id) {
    setListings((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: "approved" } : l))
    );
  }

  function handleRejectListing(id) {
    setListings((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: "rejected" } : l))
    );
  }

  function handleDeleteListing(id) {
    setListings((prev) => prev.filter((l) => l.id !== id));
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950">
      {/* Header */}
      <div className="bg-white dark:bg-dark-900 border-b border-gray-200 dark:border-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-red-100 dark:bg-red-900/30">
              <Shield className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
              <p className="text-sm text-gray-500 dark:text-dark-400">Manage listings, users, and reviews</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-6">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl transition-all
                  ${activeTab === id
                    ? "bg-primary-600 text-white shadow-md"
                    : "text-gray-500 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-800"
                  }`}
                id={`admin-tab-${id}`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map(({ label, value, icon: Icon, color, bg }) => (
                <div key={label} className="card p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-dark-400">{label}</p>
                      <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
                    </div>
                    <div className={`p-3 rounded-xl ${bg}`}>
                      <Icon className={`w-6 h-6 ${color}`} />
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-3 text-xs text-emerald-600 dark:text-emerald-400">
                    <TrendingUp className="w-3 h-3" />
                    <span>+12% from last month</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {SAMPLE_LISTINGS.slice(0, 5).map((listing) => (
                  <div key={listing.id} className="flex items-center justify-between p-3 rounded-xl 
                                                    bg-gray-50 dark:bg-dark-700/50">
                    <div className="flex items-center gap-3">
                      <img
                        src={listing.images[0]}
                        alt={listing.title}
                        className="w-10 h-10 rounded-lg object-cover"
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=100";
                        }}
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{listing.title}</p>
                        <p className="text-xs text-gray-500 dark:text-dark-400">by {listing.ownerName}</p>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full 
                      ${listing.status === "approved" 
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                        : listing.status === "rejected"
                        ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300"}`}
                    >
                      {listing.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Listings Management */}
        {activeTab === "listings" && (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-dark-700 bg-gray-50 dark:bg-dark-800">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase">Property</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase">Owner</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase">Price</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase">Status</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-dark-700">
                  {listings.map((listing) => (
                    <tr key={listing.id} className="hover:bg-gray-50 dark:hover:bg-dark-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={listing.images?.[0]}
                            alt={listing.title}
                            className="w-10 h-10 rounded-lg object-cover"
                            onError={(e) => {
                              e.target.src = "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=100";
                            }}
                          />
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{listing.title}</p>
                            <p className="text-xs text-gray-500 dark:text-dark-400">{listing.location}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-dark-300">{listing.ownerName}</td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                        ₹{listing.price?.toLocaleString('en-IN')}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full 
                          ${listing.status === "approved"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                            : listing.status === "rejected"
                            ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                            : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300"}`}
                        >
                          {listing.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleApproveListing(listing.id)}
                            className="p-1.5 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors"
                            title="Approve"
                          >
                            <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                          </button>
                          <button
                            onClick={() => handleRejectListing(listing.id)}
                            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                            title="Reject"
                          >
                            <X className="w-4 h-4 text-red-600 dark:text-red-400" />
                          </button>
                          <button
                            onClick={() => handleDeleteListing(listing.id)}
                            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="card p-8 text-center">
            <Users className="w-16 h-16 text-gray-300 dark:text-dark-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 dark:text-dark-300 mb-2">User Management</h3>
            <p className="text-gray-500 dark:text-dark-400">
              User data will appear here once Supabase is connected and users register.
            </p>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === "reviews" && (
          <div className="space-y-4">
            {SAMPLE_REVIEWS.map((review) => (
              <div key={review.id} className="card p-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 
                                  flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
                      {review.userName?.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{review.userName}</p>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i}
                            className={`w-3 h-3 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-dark-300">{review.comment}</p>
                    <p className="text-xs text-gray-400 dark:text-dark-500 mt-1">
                      Listing: {review.listingId}
                    </p>
                  </div>
                </div>
                <button className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex-shrink-0">
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
