import { Building2, Users, MapPin, Star } from "lucide-react";
import HeroSection from "../components/home/HeroSection";
import LocationCards from "../components/home/LocationCards";
import FeaturedListings from "../components/home/FeaturedListings";

export default function HomePage() {
  return (
    <div>
      <HeroSection />

      {/* Stats section */}
      <section className="py-12 bg-white dark:bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Building2, value: "500+", label: "PGs & Hostels", color: "text-primary-500" },
              { icon: MapPin, value: "50+", label: "Locations", color: "text-emerald-500" },
              { icon: Users, value: "10,000+", label: "Happy Students", color: "text-blue-500" },
              { icon: Star, value: "4.5★", label: "Avg Rating", color: "text-yellow-500" },
            ].map(({ icon: Icon, value, label, color }) => (
              <div key={label} className="text-center p-6 rounded-2xl bg-gray-50 dark:bg-dark-800/50">
                <Icon className={`w-8 h-8 ${color} mx-auto mb-3`} />
                <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
                <p className="text-sm text-gray-500 dark:text-dark-400 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LocationCards />
      <FeaturedListings />

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-primary-600 to-primary-800 dark:from-primary-900 dark:to-dark-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Are You a PG/Hostel Owner?
          </h2>
          <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
            List your property on HostelFinder and reach thousands of students
            and professionals looking for accommodation in Pune.
          </p>
          <a
            href="/add-listing"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 
                       font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 
                       hover:shadow-xl hover:-translate-y-0.5"
          >
            <Building2 className="w-5 h-5" />
            List Your Property — Free
          </a>
        </div>
      </section>
    </div>
  );
}
