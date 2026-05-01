import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ListingCard from "../listings/ListingCard";
import { SAMPLE_LISTINGS } from "../../utils/constants";

export default function FeaturedListings() {
  const navigate = useNavigate();

  // Show top 3 rated listings
  const featured = [...SAMPLE_LISTINGS]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 3);

  return (
    <section className="py-16 md:py-20 bg-gray-50 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
          <div>
            <h2 className="section-title">
              Featured <span className="gradient-text">Listings</span>
            </h2>
            <p className="section-subtitle">Top-rated PGs and hostels in Pune</p>
          </div>
          <button
            onClick={() => navigate("/listings")}
            className="btn-secondary flex items-center gap-2 !px-5 !py-2.5 text-sm"
            id="view-all-listings-btn"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((listing, index) => (
            <div
              key={listing.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ListingCard listing={listing} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
