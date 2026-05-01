import ListingCard from "./ListingCard";
import { SearchX } from "lucide-react";

export default function ListingGrid({ listings, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="aspect-[16/10] bg-gray-200 dark:bg-dark-700" />
            <div className="p-4 space-y-3">
              <div className="h-5 bg-gray-200 dark:bg-dark-700 rounded w-3/4" />
              <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded w-1/2" />
              <div className="flex gap-2">
                <div className="h-8 w-8 bg-gray-200 dark:bg-dark-700 rounded-lg" />
                <div className="h-8 w-8 bg-gray-200 dark:bg-dark-700 rounded-lg" />
                <div className="h-8 w-8 bg-gray-200 dark:bg-dark-700 rounded-lg" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!listings || listings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <SearchX className="w-16 h-16 text-gray-300 dark:text-dark-600 mb-4" />
        <h3 className="text-xl font-semibold text-gray-700 dark:text-dark-300 mb-2">
          No listings found
        </h3>
        <p className="text-gray-500 dark:text-dark-400 max-w-md">
          Try adjusting your filters or search query to find more PGs and hostels.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {listings.map((listing, index) => (
        <div
          key={listing.id}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <ListingCard listing={listing} />
        </div>
      ))}
    </div>
  );
}
