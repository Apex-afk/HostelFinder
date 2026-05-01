import { X, SlidersHorizontal } from "lucide-react";
import { PUNE_LOCATIONS, AMENITIES, GENDER_OPTIONS, PRICE_RANGES, NEARBY_COLLEGES } from "../../utils/constants";

export default function FilterSidebar({ filters, setFilters, isOpen, onClose }) {
  function handleGenderChange(gender) {
    setFilters((prev) => ({
      ...prev,
      gender: prev.gender === gender ? "all" : gender,
    }));
  }

  function handlePriceChange(range) {
    setFilters((prev) => {
      if (prev.priceMin === range.min && prev.priceMax === range.max) {
        return { ...prev, priceMin: undefined, priceMax: undefined };
      }
      return { ...prev, priceMin: range.min, priceMax: range.max };
    });
  }

  function handleAmenityToggle(amenityId) {
    setFilters((prev) => {
      const current = prev.amenities || [];
      const updated = current.includes(amenityId)
        ? current.filter((a) => a !== amenityId)
        : [...current, amenityId];
      return { ...prev, amenities: updated };
    });
  }

  function handleLocationChange(e) {
    setFilters((prev) => ({ ...prev, location: e.target.value }));
  }

  function handleCollegeChange(e) {
    setFilters((prev) => ({ ...prev, college: e.target.value }));
  }

  function clearFilters() {
    setFilters({
      search: filters.search,
      sort: filters.sort,
      location: "all",
      gender: "all",
      priceMin: undefined,
      priceMax: undefined,
      amenities: [],
      college: "",
    });
  }

  const activeFiltersCount = [
    filters.location && filters.location !== "all",
    filters.gender && filters.gender !== "all",
    filters.priceMin !== undefined,
    (filters.amenities || []).length > 0,
    filters.college,
  ].filter(Boolean).length;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-20 left-0 h-full lg:h-auto w-80 lg:w-full
                    bg-white dark:bg-dark-800 lg:bg-transparent lg:dark:bg-transparent
                    z-50 lg:z-auto transform transition-transform duration-300 ease-in-out
                    ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
                    overflow-y-auto lg:overflow-visible p-6 lg:p-0`}
      >
        {/* Mobile header */}
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Filters</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-700"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Clear filters */}
          {activeFiltersCount > 0 && (
            <button
              onClick={clearFilters}
              className="w-full text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 
                         dark:hover:text-primary-300 font-medium"
              id="clear-filters-btn"
            >
              Clear all filters ({activeFiltersCount})
            </button>
          )}

          {/* Location */}
          <div className="card p-4 lg:p-4">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Location</h3>
            <select
              value={filters.location || "all"}
              onChange={handleLocationChange}
              className="input-field text-sm"
              id="filter-location"
            >
              <option value="all">All Locations</option>
              {PUNE_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          {/* Gender */}
          <div className="card p-4 lg:p-4">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Gender</h3>
            <div className="flex flex-wrap gap-2">
              {GENDER_OPTIONS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => handleGenderChange(id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                    ${
                      filters.gender === id
                        ? "bg-primary-600 text-white shadow-md"
                        : "bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-dark-300 hover:bg-gray-200 dark:hover:bg-dark-600"
                    }`}
                  id={`filter-gender-${id}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="card p-4 lg:p-4">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Price Range</h3>
            <div className="space-y-2">
              {PRICE_RANGES.map((range) => (
                <button
                  key={range.id}
                  onClick={() => handlePriceChange(range)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all duration-200
                    ${
                      filters.priceMin === range.min && filters.priceMax === range.max
                        ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 font-medium"
                        : "text-gray-600 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-700"
                    }`}
                  id={`filter-price-${range.id}`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="card p-4 lg:p-4">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {AMENITIES.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => handleAmenityToggle(id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200
                    ${
                      (filters.amenities || []).includes(id)
                        ? "bg-primary-600 text-white"
                        : "bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-dark-300 hover:bg-gray-200 dark:hover:bg-dark-600"
                    }`}
                  id={`filter-amenity-${id}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Nearby College */}
          <div className="card p-4 lg:p-4">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Near College</h3>
            <select
              value={filters.college || ""}
              onChange={handleCollegeChange}
              className="input-field text-sm"
              id="filter-college"
            >
              <option value="">All Colleges</option>
              {NEARBY_COLLEGES.map((college) => (
                <option key={college} value={college}>{college}</option>
              ))}
            </select>
          </div>
        </div>
      </aside>
    </>
  );
}
