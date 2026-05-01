import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  MapPin, IndianRupee, Heart, Share2, Phone, MessageSquare,
  ArrowLeft, Star, Users, Calendar, GraduationCap, ChevronRight,
} from "lucide-react";
import { supabase } from "../services/supabase";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";
import { SAMPLE_LISTINGS } from "../utils/constants";
import ImageGallery from "../components/detail/ImageGallery";
import AmenityBadge from "../components/detail/AmenityBadge";
import MapEmbed from "../components/detail/MapEmbed";
import ReviewSection from "../components/detail/ReviewSection";
import LoadingSpinner from "../components/ui/LoadingSpinner";

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    async function fetchListing() {
      setLoading(true);
      try {
        // Try Supabase first
        const { data, error } = await supabase
          .from("listings")
          .select("*")
          .eq("id", id)
          .single();

        if (data) {
          setListing(data);
        } else {
          // Fall back to sample data
          const sample = SAMPLE_LISTINGS.find((l) => l.id === id);
          setListing(sample || null);
        }
      } catch (err) {
        console.warn("Supabase unavailable, using demo data");
        const sample = SAMPLE_LISTINGS.find((l) => l.id === id);
        setListing(sample || null);
      }
      setLoading(false);
    }
    fetchListing();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Listing Not Found
        </h2>
        <p className="text-gray-500 dark:text-dark-400 mb-6">
          The property you're looking for doesn't exist or has been removed.
        </p>
        <button onClick={() => navigate("/listings")} className="btn-primary">
          Browse Listings
        </button>
      </div>
    );
  }

  const genderColors = {
    boys: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    girls: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
    unisex: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  };

  function handleFavorite() {
    if (!currentUser) {
      navigate("/login");
      return;
    }
    toggleFavorite(id);
  }

  function handleShare() {
    if (navigator.share) {
      navigator.share({
        title: listing.title,
        text: `Check out ${listing.title} on HostelFinder`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-dark-400 mb-6">
          <Link to="/" className="hover:text-primary-600 dark:hover:text-primary-400">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/listings" className="hover:text-primary-600 dark:hover:text-primary-400">Listings</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 dark:text-white font-medium truncate">{listing.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column - Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <ImageGallery images={listing.images} />

            {/* Title and quick info */}
            <div className="card p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${genderColors[listing.gender]}`}>
                      {listing.gender?.charAt(0).toUpperCase() + listing.gender?.slice(1)}
                    </span>
                    {listing.status === "approved" && (
                      <span className="badge bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    {listing.title}
                  </h1>
                  <div className="flex items-center gap-1 mt-2 text-gray-500 dark:text-dark-400">
                    <MapPin className="w-4 h-4" />
                    <span>{listing.address || listing.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleFavorite}
                    className="p-2.5 rounded-xl border border-gray-200 dark:border-dark-600 
                               hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors"
                    aria-label="Toggle favorite"
                  >
                    <Heart className={`w-5 h-5 ${isFavorite(id) ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
                  </button>
                  <button
                    onClick={handleShare}
                    className="p-2.5 rounded-xl border border-gray-200 dark:border-dark-600 
                               hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors"
                    aria-label="Share listing"
                  >
                    <Share2 className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Stats row */}
              <div className="flex flex-wrap items-center gap-6 mt-4 pt-4 border-t border-gray-100 dark:border-dark-700">
                <div className="flex items-center gap-2">
                  <IndianRupee className="w-5 h-5 text-primary-500" />
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {listing.price?.toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-dark-400">/month</span>
                </div>
                {listing.rating && (
                  <div className="flex items-center gap-1.5">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-gray-900 dark:text-white">{listing.rating}</span>
                    <span className="text-sm text-gray-500 dark:text-dark-400">
                      ({listing.reviewCount} reviews)
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="card p-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">About this property</h2>
              <p className="text-gray-600 dark:text-dark-300 leading-relaxed">
                {listing.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="card p-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Amenities</h2>
              <div className="flex flex-wrap gap-3">
                {listing.amenities?.map((amenity) => (
                  <AmenityBadge key={amenity} amenity={amenity} />
                ))}
              </div>
            </div>

            {/* Nearby Colleges */}
            {listing.nearbyColleges?.length > 0 && (
              <div className="card p-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-primary-500" />
                  Nearby Colleges
                </h2>
                <div className="space-y-2">
                  {listing.nearbyColleges.map((college) => (
                    <div key={college} className="flex items-center gap-2 text-sm text-gray-600 dark:text-dark-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                      {college}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Map */}
            <div className="card p-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary-500" />
                Location
              </h2>
              <MapEmbed address={listing.address} location={listing.location} />
            </div>

            {/* Reviews */}
            <div className="card p-6">
              <ReviewSection listingId={listing.id} />
            </div>
          </div>

          {/* Right column - Contact card (sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-4">
              {/* Owner card */}
              <div className="card p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Contact Owner</h3>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 
                                  flex items-center justify-center">
                    <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                      {listing.ownerName?.charAt(0)?.toUpperCase() || "O"}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{listing.ownerName}</p>
                    <p className="text-xs text-gray-500 dark:text-dark-400">Property Owner</p>
                  </div>
                </div>

                {showContact ? (
                  <div className="p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 mb-4 animate-scale-in">
                    <p className="text-sm font-medium text-primary-700 dark:text-primary-300">
                      📞 {listing.ownerContact}
                    </p>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      if (!currentUser) {
                        navigate("/login");
                        return;
                      }
                      setShowContact(true);
                    }}
                    className="btn-primary w-full flex items-center justify-center gap-2 mb-3"
                    id="show-contact-btn"
                  >
                    <Phone className="w-4 h-4" />
                    Show Contact
                  </button>
                )}

                <button
                  onClick={() => {
                    if (!currentUser) {
                      navigate("/login");
                      return;
                    }
                    navigate(`/chat?owner=${listing.ownerId}&listing=${listing.id}`);
                  }}
                  className="btn-secondary w-full flex items-center justify-center gap-2"
                  id="chat-with-owner-btn"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat with Owner
                </button>
              </div>

              {/* Quick info */}
              <div className="card p-6">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Quick Info</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 dark:text-dark-400">Gender</span>
                    <span className="font-medium text-gray-900 dark:text-white capitalize">{listing.gender}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 dark:text-dark-400">Location</span>
                    <span className="font-medium text-gray-900 dark:text-white">{listing.location}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 dark:text-dark-400">Amenities</span>
                    <span className="font-medium text-gray-900 dark:text-white">{listing.amenities?.length || 0}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
