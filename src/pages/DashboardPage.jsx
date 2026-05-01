import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, Building2, Star, Trash2, Edit, PlusCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";
import { SAMPLE_LISTINGS } from "../utils/constants";
import ListingCard from "../components/listings/ListingCard";

export default function DashboardPage() {
  const { currentUser, getDisplayName } = useAuth();
  const { favorites } = useFavorites();
  const [activeTab, setActiveTab] = useState("favorites");
  const navigate = useNavigate();

  // Get favorited listings from sample data
  const favoritedListings = SAMPLE_LISTINGS.filter((l) =>
    favorites.includes(l.id)
  );

  // Demo: user's posted listings
  const myListings = SAMPLE_LISTINGS.filter(
    (l) => l.ownerId === currentUser?.id
  );

  const tabs = [
    { id: "favorites", label: "My Favorites", icon: Heart, count: favorites.length },
    { id: "listings", label: "My Listings", icon: Building2, count: myListings.length },
    { id: "reviews", label: "My Reviews", icon: Star, count: 0 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950">
      {/* Header */}
      <div className="bg-white dark:bg-dark-900 border-b border-gray-200 dark:border-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-100 dark:bg-primary-900/30 
                            flex items-center justify-center overflow-hidden">
              {currentUser?.user_metadata?.avatar_url ? (
                <img src={currentUser.user_metadata.avatar_url} alt="" className="w-full h-full object-cover" />
              ) : (
                <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {getDisplayName(currentUser)?.charAt(0)?.toUpperCase() || "U"}
                </span>
              )}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {getDisplayName(currentUser)}
              </h1>
              <p className="text-sm text-gray-500 dark:text-dark-400">
                {currentUser?.email}
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-6 -mb-px">
            {tabs.map(({ id, label, icon: Icon, count }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-t-xl transition-all
                  ${
                    activeTab === id
                      ? "bg-gray-50 dark:bg-dark-950 text-primary-600 dark:text-primary-400 border-b-2 border-primary-600"
                      : "text-gray-500 dark:text-dark-400 hover:text-gray-700 dark:hover:text-dark-200"
                  }`}
                id={`tab-${id}`}
              >
                <Icon className="w-4 h-4" />
                {label}
                {count > 0 && (
                  <span className="px-2 py-0.5 text-xs rounded-full bg-primary-100 dark:bg-primary-900/30 
                                   text-primary-600 dark:text-primary-400">
                    {count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Favorites Tab */}
        {activeTab === "favorites" && (
          <div>
            {favoritedListings.length === 0 ? (
              <div className="text-center py-16">
                <Heart className="w-16 h-16 text-gray-300 dark:text-dark-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 dark:text-dark-300 mb-2">
                  No favorites yet
                </h3>
                <p className="text-gray-500 dark:text-dark-400 mb-6">
                  Start exploring and save PGs that interest you!
                </p>
                <Link to="/listings" className="btn-primary inline-flex items-center gap-2">
                  Browse Listings
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoritedListings.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* My Listings Tab */}
        {activeTab === "listings" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Your Properties
              </h2>
              <button
                onClick={() => navigate("/add-listing")}
                className="btn-primary flex items-center gap-2 text-sm !px-4 !py-2"
              >
                <PlusCircle className="w-4 h-4" />
                Add New
              </button>
            </div>

            {myListings.length === 0 ? (
              <div className="text-center py-16">
                <Building2 className="w-16 h-16 text-gray-300 dark:text-dark-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 dark:text-dark-300 mb-2">
                  No listings yet
                </h3>
                <p className="text-gray-500 dark:text-dark-400 mb-6">
                  List your PG or hostel to reach thousands of seekers.
                </p>
                <Link to="/add-listing" className="btn-primary inline-flex items-center gap-2">
                  <PlusCircle className="w-4 h-4" />
                  Add Your First Listing
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myListings.map((listing) => (
                  <div key={listing.id} className="relative">
                    <ListingCard listing={listing} />
                    <div className="absolute top-3 left-3 flex gap-1">
                      <button className="p-1.5 rounded-lg bg-white/90 dark:bg-dark-800/90 hover:bg-white">
                        <Edit className="w-3.5 h-3.5 text-gray-600" />
                      </button>
                      <button className="p-1.5 rounded-lg bg-white/90 dark:bg-dark-800/90 hover:bg-white">
                        <Trash2 className="w-3.5 h-3.5 text-red-500" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === "reviews" && (
          <div className="text-center py-16">
            <Star className="w-16 h-16 text-gray-300 dark:text-dark-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 dark:text-dark-300 mb-2">
              No reviews yet
            </h3>
            <p className="text-gray-500 dark:text-dark-400">
              Your reviews on different properties will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
