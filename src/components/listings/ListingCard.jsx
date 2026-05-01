import { useNavigate } from "react-router-dom";
import { MapPin, Heart, Wifi, UtensilsCrossed, Car, Snowflake, Star, IndianRupee } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useFavorites } from "../../context/FavoritesContext";

// Quick amenity icons mapping (show first 4)
const amenityIcons = {
  wifi: Wifi,
  food: UtensilsCrossed,
  parking: Car,
  ac: Snowflake,
};

export default function ListingCard({ listing }) {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();

  const {
    id,
    title,
    price,
    location,
    gender,
    amenities = [],
    images = [],
    rating,
    reviewCount,
  } = listing;

  const genderColors = {
    boys: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    girls: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
    unisex: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  };

  const handleFavorite = (e) => {
    e.stopPropagation();
    if (!currentUser) {
      navigate("/login");
      return;
    }
    toggleFavorite(id);
  };

  return (
    <div
      className="card card-hover cursor-pointer group"
      onClick={() => navigate(`/listing/${id}`)}
      id={`listing-card-${id}`}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={images[0] || "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800"}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800";
          }}
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Gender badge */}
        <span className={`absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full ${genderColors[gender] || genderColors.unisex}`}>
          {gender?.charAt(0).toUpperCase() + gender?.slice(1) || "Unisex"}
        </span>

        {/* Favorite button */}
        <button
          onClick={handleFavorite}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-dark-800/80 
                     backdrop-blur-sm hover:bg-white dark:hover:bg-dark-700 transition-all 
                     duration-200 hover:scale-110 active:scale-95"
          aria-label={isFavorite(id) ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite(id)
                ? "fill-red-500 text-red-500"
                : "text-gray-600 dark:text-dark-300"
            }`}
          />
        </button>

        {/* Price badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 px-3 py-1.5 
                        bg-white/90 dark:bg-dark-800/90 backdrop-blur-sm rounded-lg">
          <IndianRupee className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
          <span className="text-sm font-bold text-gray-900 dark:text-white">
            {price?.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-gray-500 dark:text-dark-400">/mo</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title and rating */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-1 
                         group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {title}
          </h3>
          {rating && (
            <div className="flex items-center gap-1 flex-shrink-0">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-dark-200">{rating}</span>
            </div>
          )}
        </div>

        {/* Location */}
        <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-dark-400 mb-3">
          <MapPin className="w-3.5 h-3.5" />
          {location}
        </div>

        {/* Amenities */}
        <div className="flex items-center gap-2">
          {amenities.slice(0, 4).map((amenity) => {
            const Icon = amenityIcons[amenity];
            if (!Icon) return null;
            return (
              <div
                key={amenity}
                className="p-1.5 rounded-lg bg-gray-100 dark:bg-dark-700"
                title={amenity}
              >
                <Icon className="w-3.5 h-3.5 text-gray-500 dark:text-dark-400" />
              </div>
            );
          })}
          {amenities.length > 4 && (
            <span className="text-xs text-gray-400 dark:text-dark-500">
              +{amenities.length - 4} more
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
