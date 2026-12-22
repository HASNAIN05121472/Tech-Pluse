import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/authContext.js";

const Footer = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await logout();
    navigate("/login", {
      state: { message: "You have been signed out." },
    });
  };

  return (
    <footer className="bg-gray-900 text-gray-400 py-10 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <h4 className="text-white font-bold text-lg mb-2">TechPulse</h4>
          <p className="text-xs text-gray-400">
            Crafting robust UI components with React, HTML5 &amp; Tailwind CSS.
          </p>
        </div>
        <div>
          <h5 className="text-white font-semibold mb-2">Quick Links</h5>
          <ul className="space-y-1">
            <li>
              <Link to="/" className="hover:text-white hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link to="/workspace" className="hover:text-white hover:underline">
                Workspace
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white hover:underline">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-semibold mb-2">Account</h5>
          <ul className="space-y-1">
            {user ? (
              <>
                <li>
                  <Link to="/account" className="hover:text-white hover:underline">
                    My Account
                  </Link>
                </li>
                <li>
                  <Link
                    to="/reset-password"
                    className="hover:text-white hover:underline"
                  >
                    Reset Password
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="hover:text-white hover:underline"
                  >
                    Sign Out
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" className="hover:text-white hover:underline">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-white hover:underline">
                    Sign Up
                  </Link>
                </li>
                <li>
                  <Link
                    to="/reset-password"
                    className="hover:text-white hover:underline"
                  >
                    Reset Password
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-gray-500 mt-8 pt-4 border-t border-gray-800">
        &copy; 2026 TechPulse Web Technologies Assignment. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
