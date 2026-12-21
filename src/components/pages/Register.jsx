import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAuthErrorMessage, useAuth } from "../../context/authContext.js";

const getPasswordStrength = (value) => {
  if (value.length === 0) {
    return {
      label: "Too Short",
      badgeClass: "bg-gray-100 text-gray-600",
      width: "15%",
    };
  }
  if (value.length < 6) {
    return {
      label: "Weak (min 6 chars)",
      badgeClass: "bg-red-100 text-red-700",
      width: "40%",
    };
  }
  if (value.length < 10) {
    return {
      label: "Medium",
      badgeClass: "bg-yellow-100 text-yellow-800",
      width: "70%",
    };
  }
  return {
    label: "Strong",
    badgeClass: "bg-green-100 text-green-700",
    width: "100%",
  };
};

const Register = () => {
  const { user, loading, register, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const strength = getPasswordStrength(password);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      await register({ name, email, password });
      navigate("/account", {
        replace: true,
        state: {
          message: "Account created successfully! Welcome to TechPulse.",
        },
      });
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    setError("");
    try {
      await logout();
    } catch (err) {
      setError(getAuthErrorMessage(err));
    }
  };

  if (loading) {
    return (
      <main className="flex-grow flex items-center justify-center py-12 px-4">
        <p className="text-sm text-gray-500">Checking authentication status...</p>
      </main>
    );
  }

  if (user && !submitting) {
    return (
      <main className="flex-grow flex items-center justify-center py-12 px-4">
        <article className="max-w-md w-full bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6 text-center">
          <header>
            <h2 className="text-2xl font-bold text-gray-900">Already Signed In</h2>
            <p className="text-xs text-gray-500 mt-1">
              You are currently signed in as{" "}
              <span className="font-semibold text-gray-800">
                {user.displayName || user.email}
              </span>
              .
            </p>
          </header>

          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg text-xs font-semibold bg-red-50 text-red-700 border border-red-200"
            >
              {error}
            </div>
          )}

          <div className="space-y-3">
            <Link
              to="/account"
              className="block w-full py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition shadow-md"
            >
              Go to My Account
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full py-2.5 border border-gray-300 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition"
            >
              Sign Out
            </button>
          </div>
        </article>
      </main>
    );
  }

  return (
    <main className="flex-grow flex items-center justify-center py-12 px-4">
      <article
        className="max-w-md w-full bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6"
        aria-labelledby="signup-heading"
      >
        <header className="text-center">
          <h2 id="signup-heading" className="text-2xl font-bold text-gray-900">
            Create a New Account
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Register with your email and password powered by Firebase Authentication.
          </p>
        </header>

        <div
          className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden"
          aria-label="Password strength progress"
        >
          <div
            className="bg-indigo-600 h-full transition-all duration-300"
            style={{ width: strength.width }}
          />
        </div>

        {error && (
          <div
            role="alert"
            aria-live="assertive"
            className="p-3 rounded-lg text-xs font-semibold bg-red-50 text-red-700 border border-red-200"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" aria-label="Sign up form">
          <div>
            <label
              htmlFor="signup-name"
              className="block text-xs font-semibold text-gray-700 mb-1"
            >
              Full Name
            </label>
            <input
              type="text"
              id="signup-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              autoComplete="name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            />
          </div>

          <div>
            <label
              htmlFor="signup-email"
              className="block text-xs font-semibold text-gray-700 mb-1"
            >
              Email Address
            </label>
            <input
              type="email"
              id="signup-email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@example.com"
              autoComplete="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            />
          </div>

          <div>
            <label
              htmlFor="signup-password"
              className="block text-xs font-semibold text-gray-700 mb-1"
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="signup-password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                autoComplete="new-password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition pr-16"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none text-xs font-medium"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500">Password Strength:</span>
            <span
              className={`${strength.badgeClass} px-2 py-0.5 rounded font-semibold transition`}
            >
              {strength.label}
            </span>
          </div>

          <div>
            <label
              htmlFor="signup-confirm-password"
              className="block text-xs font-semibold text-gray-700 mb-1"
            >
              Confirm Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="signup-confirm-password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <input
                type="checkbox"
                id="terms-agree"
                required
                checked={termsAgreed}
                onChange={(e) => setTermsAgreed(e.target.checked)}
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="terms-agree">
                I agree to the{" "}
                <button
                  type="button"
                  onClick={() => setShowTerms((prev) => !prev)}
                  className="text-indigo-600 hover:underline font-medium"
                >
                  Terms of Service
                </button>
              </label>
            </div>
            {showTerms && (
              <p className="text-xs text-gray-500 bg-gray-50 border border-gray-200 rounded-lg p-3">
                Your account credentials are securely managed by Firebase
                Authentication. You can reset your password or permanently delete
                your account anytime from Account Settings.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition shadow-md flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {submitting ? (
              <>
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>
                <span>Creating account...</span>
              </>
            ) : (
              <span>Create Account</span>
            )}
          </button>
        </form>

        <footer className="text-center text-xs text-gray-600 pt-2 border-t border-gray-100">
          Already registered?{" "}
          <Link to="/login" className="text-indigo-600 font-bold hover:underline">
            Sign In here
          </Link>
        </footer>
      </article>
    </main>
  );
};

export default Register;
