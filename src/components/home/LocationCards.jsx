import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";

// Location data with colors and counts
const locations = [
  { name: "Hinjewadi", count: "120+ PGs", color: "from-blue-500 to-blue-600", emoji: "🏢" },
  { name: "Wakad", count: "85+ PGs", color: "from-purple-500 to-purple-600", emoji: "🏠" },
  { name: "Viman Nagar", count: "95+ PGs", color: "from-emerald-500 to-emerald-600", emoji: "✈️" },
  { name: "Kothrud", count: "110+ PGs", color: "from-orange-500 to-orange-600", emoji: "📚" },
  { name: "Baner", count: "75+ PGs", color: "from-pink-500 to-pink-600", emoji: "🌳" },
  { name: "Aundh", count: "60+ PGs", color: "from-teal-500 to-teal-600", emoji: "🏛️" },
  { name: "Pimpri", count: "90+ PGs", color: "from-indigo-500 to-indigo-600", emoji: "🏭" },
  { name: "Hadapsar", count: "70+ PGs", color: "from-rose-500 to-rose-600", emoji: "🌆" },
];

export default function LocationCards() {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-20 bg-white dark:bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">
            Explore Popular <span className="gradient-text">Areas in Pune</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Browse PGs and hostels in the most sought-after locations across Pune
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {locations.map((loc, index) => (
            <button
              key={loc.name}
              onClick={() => navigate(`/listings?location=${loc.name}`)}
              className="group relative overflow-hidden rounded-2xl p-6 text-left transition-all duration-300 
                         hover:-translate-y-1 hover:shadow-xl"
              style={{ animationDelay: `${index * 0.05}s` }}
              id={`location-card-${loc.name.toLowerCase()}`}
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${loc.color} opacity-90 
                              group-hover:opacity-100 transition-opacity`} />
              
              {/* Pattern overlay */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }} />

              <div className="relative">
                <span className="text-3xl mb-3 block">{loc.emoji}</span>
                <h3 className="text-lg font-bold text-white mb-1">{loc.name}</h3>
                <p className="text-sm text-white/70">{loc.count}</p>
                <ArrowRight className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-1 
                                       mt-3 transition-all duration-200" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
