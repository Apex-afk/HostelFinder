import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, ChevronDown } from "lucide-react";
import { PUNE_LOCATIONS } from "../../utils/constants";

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set("search", searchQuery);
    if (selectedLocation) params.set("location", selectedLocation);
    navigate(`/listings?${params.toString()}`);
  }

  function handleLocationSelect(location) {
    setSelectedLocation(location);
    setShowDropdown(false);
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 dark:from-dark-900 dark:via-primary-950 dark:to-dark-950">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, white 1px, transparent 1px),
                           radial-gradient(circle at 75% 75%, white 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* Floating shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-300/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full 
                          text-sm text-white/90 mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            500+ Verified PGs & Hostels in Pune
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-slide-up">
            Find Your Perfect
            <span className="block mt-2 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Stay in Pune
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto animate-slide-up" 
             style={{ animationDelay: '0.1s' }}>
            Discover the best hostels and PG accommodations across Pune. From Hinjewadi to Kothrud, 
            find your ideal home away from home.
          </p>

          {/* Search bar */}
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row gap-3 max-w-3xl mx-auto animate-slide-up"
            style={{ animationDelay: '0.2s' }}
          >
            {/* Location dropdown */}
            <div className="relative flex-shrink-0">
              <button
                type="button"
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 w-full sm:w-48 px-4 py-4 bg-white dark:bg-dark-800 
                           rounded-xl sm:rounded-l-xl sm:rounded-r-none text-left text-gray-700 dark:text-dark-200
                           hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors"
                id="hero-location-btn"
              >
                <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <span className="truncate">
                  {selectedLocation || "All Areas"}
                </span>
                <ChevronDown className={`w-4 h-4 text-gray-400 ml-auto transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showDropdown && (
                <div className="absolute top-full left-0 mt-1 w-full sm:w-64 bg-white dark:bg-dark-800 
                                rounded-xl shadow-xl border border-gray-200 dark:border-dark-600 
                                max-h-64 overflow-y-auto z-50 animate-slide-down">
                  <button
                    type="button"
                    onClick={() => handleLocationSelect("")}
                    className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-dark-200 
                               hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                  >
                    All Areas
                  </button>
                  {PUNE_LOCATIONS.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => handleLocationSelect(loc)}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors
                        ${selectedLocation === loc 
                          ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-medium' 
                          : 'text-gray-700 dark:text-dark-200 hover:bg-gray-50 dark:hover:bg-dark-700'}`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search input */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, location, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-dark-800 rounded-xl sm:rounded-none
                           text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-dark-400
                           focus:outline-none focus:ring-2 focus:ring-primary-400 transition-all"
                id="hero-search-input"
              />
            </div>

            {/* Search button */}
            <button
              type="submit"
              className="px-8 py-4 bg-primary-500 hover:bg-primary-400 text-white font-semibold 
                         rounded-xl sm:rounded-l-none sm:rounded-r-xl transition-all duration-300 
                         hover:shadow-lg hover:shadow-primary-500/25 active:scale-[0.98]
                         flex items-center justify-center gap-2"
              id="hero-search-btn"
            >
              <Search className="w-5 h-5" />
              Search
            </button>
          </form>

          {/* Quick links */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8 animate-fade-in" 
               style={{ animationDelay: '0.4s' }}>
            <span className="text-sm text-white/50">Popular:</span>
            {["Hinjewadi", "Wakad", "Viman Nagar", "Kothrud", "Baner"].map((loc) => (
              <button
                key={loc}
                onClick={() => {
                  setSelectedLocation(loc);
                  navigate(`/listings?location=${loc}`);
                }}
                className="px-3 py-1.5 text-sm text-white/70 hover:text-white bg-white/10 
                           hover:bg-white/20 rounded-full transition-all duration-200"
              >
                {loc}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full h-auto fill-white dark:fill-dark-950">
          <path d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
