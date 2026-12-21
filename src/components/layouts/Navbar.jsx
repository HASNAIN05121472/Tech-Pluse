import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/authContext.js";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/workspace", label: "Workspace" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [failedAvatarUrl, setFailedAvatarUrl] = useState("");
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, loading, logout } = useAuth();

  const isActive = (path) => pathname === path;
  const closeMenu = () => setMobileMenuOpen(false);

  const handleSignOut = async () => {
    closeMenu();
    await logout();
    navigate("/login", {
      state: { message: "You have been signed out." },
    });
  };

  const userLabel = user?.displayName || user?.email || "Account";

  return (
    <>
      {/* Top Notification Banner */}
      {showBanner && pathname === "/" && (
        <div className="bg-indigo-600 text-white text-xs md:text-sm py-2 px-4 text-center font-medium flex justify-between items-center">
          <span className="mx-auto">
            🚀 Launch Sale: Get 30% off on all enterprise UI components this week!
          </span>
          <button
            type="button"
            onClick={() => setShowBanner(false)}
            aria-label="Close notification"
            className="text-white hover:text-gray-200 font-bold"
          >
            &times;
          </button>
        </div>
      )}

      {/* Responsive Navbar Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 text-xl font-bold text-indigo-600"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <span>TechPulse</span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6 text-sm font-semibold">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={
                  isActive(item.to)
                    ? "text-indigo-600 border-b-2 border-indigo-600 pb-1"
                    : "text-gray-600 hover:text-indigo-600 transition"
                }
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Auth CTAs */}
          <div className="hidden md:flex items-center space-x-3">
            {loading ? (
              <span className="text-xs text-gray-400 px-3">Loading...</span>
            ) : user ? (
              <>
                <Link
                  to="/account"
                  className={
                    isActive("/account")
                      ? "flex items-center gap-2 px-3 py-2 text-sm font-semibold text-indigo-600 border-b-2 border-indigo-600 max-w-[200px]"
                      : "flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 max-w-[200px]"
                  }
                  title={user.email || userLabel}
                >
                  {user.photoURL && failedAvatarUrl !== user.photoURL && (
                    <img
                      src={user.photoURL}
                      alt=""
                      referrerPolicy="no-referrer"
                      onError={() => setFailedAvatarUrl(user.photoURL)}
                      className="w-6 h-6 rounded-full object-cover border border-gray-200 shrink-0"
                    />
                  )}
                  <span className="truncate">{userLabel}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className={
                    isActive("/login")
                      ? "px-4 py-2 text-sm font-medium text-indigo-600 border-b-2 border-indigo-600"
                      : "px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600"
                  }
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-md transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-indigo-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {mobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-5 space-y-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className={
                  isActive(item.to)
                    ? "block font-semibold text-indigo-600 py-1"
                    : "block font-medium text-gray-600 hover:text-indigo-600 py-1"
                }
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              {loading ? (
                <span className="text-xs text-gray-400 text-center py-2">
                  Checking account...
                </span>
              ) : user ? (
                <>
                  <Link
                    to="/account"
                    onClick={closeMenu}
                    className={
                      isActive("/account")
                        ? "w-full text-center py-2 text-sm font-semibold text-indigo-600 border border-indigo-300 rounded-lg bg-indigo-50"
                        : "w-full text-center py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg"
                    }
                  >
                    Account ({userLabel})
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="w-full text-center py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className={
                      isActive("/login")
                        ? "w-full text-center py-2 text-sm font-semibold text-indigo-600 border border-indigo-300 rounded-lg bg-indigo-50"
                        : "w-full text-center py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg"
                    }
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="w-full text-center py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
