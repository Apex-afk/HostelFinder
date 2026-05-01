import { Link } from "react-router-dom";
import { Building2, Mail, Phone, MapPin, Globe, ExternalLink, Link as LinkIcon } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-dark-900 border-t border-gray-200 dark:border-dark-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary-600 dark:text-primary-400">
              <Building2 className="w-7 h-7" />
              HostelFinder
            </Link>
            <p className="mt-3 text-sm text-gray-500 dark:text-dark-400 leading-relaxed">
              Find your perfect PG or Hostel in Pune. Trusted by thousands of students and
              working professionals across the city.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="p-2 rounded-lg bg-gray-200 dark:bg-dark-700 hover:bg-primary-100 
                                     dark:hover:bg-primary-900/30 transition-colors"
                 aria-label="Website">
                <Globe className="w-4 h-4 text-gray-600 dark:text-dark-300" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-gray-200 dark:bg-dark-700 hover:bg-primary-100 
                                     dark:hover:bg-primary-900/30 transition-colors"
                 aria-label="External Link">
                <ExternalLink className="w-4 h-4 text-gray-600 dark:text-dark-300" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-gray-200 dark:bg-dark-700 hover:bg-primary-100 
                                     dark:hover:bg-primary-900/30 transition-colors"
                 aria-label="More Links">
                <LinkIcon className="w-4 h-4 text-gray-600 dark:text-dark-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { to: "/", label: "Home" },
                { to: "/listings", label: "Browse Listings" },
                { to: "/add-listing", label: "Add Your PG" },
                { to: "/dashboard", label: "Dashboard" },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-gray-500 dark:text-dark-400 hover:text-primary-600 
                               dark:hover:text-primary-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Areas */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Popular Areas
            </h3>
            <ul className="space-y-2">
              {["Hinjewadi", "Wakad", "Viman Nagar", "Kothrud", "Baner", "Aundh"].map(
                (area) => (
                  <li key={area}>
                    <Link
                      to={`/listings?location=${area}`}
                      className="text-sm text-gray-500 dark:text-dark-400 hover:text-primary-600 
                                 dark:hover:text-primary-400 transition-colors"
                    >
                      PG in {area}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-500 dark:text-dark-400">
                <MapPin className="w-4 h-4 text-primary-500 flex-shrink-0" />
                Pune, Maharashtra, India
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-500 dark:text-dark-400">
                <Mail className="w-4 h-4 text-primary-500 flex-shrink-0" />
                info@hostelfinder.in
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-500 dark:text-dark-400">
                <Phone className="w-4 h-4 text-primary-500 flex-shrink-0" />
                +91 98765 43210
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-dark-700 
                        flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400 dark:text-dark-500">
            © {currentYear} HostelFinder. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-gray-400 dark:text-dark-500 hover:text-gray-600 
                                    dark:hover:text-dark-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-400 dark:text-dark-500 hover:text-gray-600 
                                    dark:hover:text-dark-300 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
