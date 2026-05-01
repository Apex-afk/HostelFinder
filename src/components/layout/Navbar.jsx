import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Home,
  Search,
  PlusCircle,
  LayoutDashboard,
  LogIn,
  LogOut,
  User,
  Shield,
  ChevronDown,
  Building2,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import DarkModeToggle from "../ui/DarkModeToggle";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { currentUser, logout, isAdmin, getDisplayName } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const profileRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  async function handleLogout() {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      console.error("Logout error:", err);
    }
  }

  const navLinks = [
    { to: "/", label: "Home", icon: Home },
    { to: "/listings", label: "Listings", icon: Search },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 glass border-b border-gray-200/50 dark:border-dark-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-bold text-primary-600 dark:text-primary-400
                       hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
            id="nav-logo"
          >
            <Building2 className="w-7 h-7" />
            <span className="hidden sm:inline">HostelFinder</span>
            <span className="sm:hidden">HF</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                  ${
                    isActive(to)
                      ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
                      : "text-gray-600 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-800 hover:text-gray-900 dark:hover:text-white"
                  }`}
                id={`nav-${label.toLowerCase()}`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
            {currentUser && (
              <>
                <Link
                  to="/add-listing"
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                    ${
                      isActive("/add-listing")
                        ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
                        : "text-gray-600 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-800 hover:text-gray-900 dark:hover:text-white"
                    }`}
                  id="nav-add-listing"
                >
                  <PlusCircle className="w-4 h-4" />
                  Add Listing
                </Link>
                <Link
                  to="/dashboard"
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                    ${
                      isActive("/dashboard")
                        ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
                        : "text-gray-600 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-800 hover:text-gray-900 dark:hover:text-white"
                    }`}
                  id="nav-dashboard"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
              </>
            )}
            {isAdmin && (
              <Link
                to="/admin"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                  ${
                    isActive("/admin")
                      ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                      : "text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                  }`}
                id="nav-admin"
              >
                <Shield className="w-4 h-4" />
                Admin
              </Link>
            )}
          </div>

          {/* Right side: Dark mode + Auth */}
          <div className="flex items-center gap-3">
            <DarkModeToggle />

            {currentUser ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-100 
                             dark:hover:bg-dark-800 transition-all duration-200"
                  id="profile-dropdown-btn"
                >
                  <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 
                                  flex items-center justify-center overflow-hidden">
                    {currentUser.user_metadata?.avatar_url ? (
                      <img
                        src={currentUser.user_metadata.avatar_url}
                        alt={getDisplayName(currentUser)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                    )}
                  </div>
                  <span className="hidden lg:block text-sm font-medium text-gray-700 dark:text-dark-200 max-w-[100px] truncate">
                    {getDisplayName(currentUser)}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform duration-200 
                                ${profileOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Profile Dropdown */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 card p-2 animate-slide-down z-50">
                    <div className="px-3 py-2 border-b border-gray-100 dark:border-dark-700 mb-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {getDisplayName(currentUser)}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-dark-400 truncate">
                        {currentUser.email}
                      </p>
                    </div>
                    <Link
                      to="/dashboard"
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-700 
                                 dark:text-dark-200 hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Link>
                    <Link
                      to="/add-listing"
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-700 
                                 dark:text-dark-200 hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
                    >
                      <PlusCircle className="w-4 h-4" />
                      Add Listing
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-600 
                                   dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      >
                        <Shield className="w-4 h-4" />
                        Admin Panel
                      </Link>
                    )}
                    <hr className="my-1 border-gray-100 dark:border-dark-700" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-600 
                                 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors w-full"
                      id="logout-btn"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login" className="btn-ghost text-sm" id="nav-login-btn">
                  <span className="flex items-center gap-1">
                    <LogIn className="w-4 h-4" />
                    Login
                  </span>
                </Link>
                <Link to="/signup" className="btn-primary text-sm !px-4 !py-2" id="nav-signup-btn">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-dark-800 transition-colors"
              id="mobile-menu-btn"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-600 dark:text-dark-300" />
              ) : (
                <Menu className="w-6 h-6 text-gray-600 dark:text-dark-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 animate-slide-down">
            <div className="space-y-1">
              {navLinks.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                    ${
                      isActive(to)
                        ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
                        : "text-gray-600 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-800"
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  {label}
                </Link>
              ))}
              {currentUser ? (
                <>
                  <Link
                    to="/add-listing"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium 
                               text-gray-600 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-800"
                  >
                    <PlusCircle className="w-5 h-5" />
                    Add Listing
                  </Link>
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium 
                               text-gray-600 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-800"
                  >
                    <LayoutDashboard className="w-5 h-5" />
                    Dashboard
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium 
                                 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <Shield className="w-5 h-5" />
                      Admin
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium 
                               text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 w-full"
                  >
                    <LogOut className="w-5 h-5" />
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-2 pt-2 px-4">
                  <Link to="/login" className="btn-secondary text-sm flex-1 text-center">
                    Login
                  </Link>
                  <Link to="/signup" className="btn-primary text-sm flex-1 text-center">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
