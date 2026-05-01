import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Search } from "lucide-react";
import { useListings } from "../hooks/useListings";
import ListingGrid from "../components/listings/ListingGrid";
import FilterSidebar from "../components/listings/FilterSidebar";
import SortDropdown from "../components/listings/SortDropdown";

export default function ListingsPage() {
  const [searchParams] = useSearchParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    location: searchParams.get("location") || "all",
    gender: "all",
    priceMin: undefined,
    priceMax: undefined,
    amenities: [],
    college: "",
    sort: "newest",
  });

  // Update filters from URL params
  useEffect(() => {
    const search = searchParams.get("search");
    const location = searchParams.get("location");
    if (search || location) {
      setFilters((prev) => ({
        ...prev,
        search: search || prev.search,
        location: location || prev.location,
      }));
    }
  }, [searchParams]);

  const { listings, loading, usingDemo } = useListings(filters);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950">
      {/* Header */}
      <div className="bg-white dark:bg-dark-900 border-b border-gray-200 dark:border-dark-700 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {filters.location && filters.location !== "all"
                  ? `PGs in ${filters.location}`
                  : "All PGs & Hostels"}
              </h1>
              <p className="text-sm text-gray-500 dark:text-dark-400 mt-1">
                {listings.length} listing{listings.length !== 1 ? "s" : ""} found
                {usingDemo && " (demo data)"}
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              {/* Search input */}
              <div className="relative flex-1 sm:flex-initial sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search listings..."
                  value={filters.search}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, search: e.target.value }))
                  }
                  className="input-field pl-9 !py-2.5 text-sm"
                  id="listings-search"
                />
              </div>

              <SortDropdown
                value={filters.sort}
                onChange={(sort) => setFilters((prev) => ({ ...prev, sort }))}
              />

              {/* Mobile filter toggle */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2.5 rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition-colors"
                id="mobile-filter-btn"
              >
                <SlidersHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="hidden lg:block w-72 flex-shrink-0">
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
            />
          </div>

          {/* Mobile sidebar */}
          <div className="lg:hidden">
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
            />
          </div>

          {/* Grid */}
          <div className="flex-1">
            <ListingGrid listings={listings} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
}
