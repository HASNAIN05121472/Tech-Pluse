import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getAuthErrorMessage, useAuth } from "../../context/authContext.js";

const Login = () => {
  const { user, loading, login, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const noticeMessage = location.state?.message || "";
  const redirectTarget = location.state?.from || "/account";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login({ email, password, rememberMe });
      navigate(redirectTarget, { replace: true });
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

  if (user) {
    return (
      <main className="flex-grow flex items-center justify-center py-12 px-4">
        <article className="max-w-md w-full bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6 text-center">
          <header>
            <h2 className="text-2xl font-bold text-gray-900">Already Signed In</h2>
            <p className="text-xs text-gray-500 mt-1">
              Signed in as{" "}
              <span className="font-semibold text-gray-800">
                {user.displayName || user.email}
              </span>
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
              Manage Account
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
        aria-labelledby="signin-heading"
      >
        <header className="text-center">
          <h2 id="signin-heading" className="text-2xl font-bold text-gray-900">
            Sign in to your account
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Welcome back! Sign in with your Firebase email and password.
          </p>
        </header>

        {noticeMessage && (
          <div
            role="status"
            aria-live="polite"
            className="p-3 rounded-lg text-xs font-semibold bg-green-50 text-green-800 border border-green-200"
          >
            {noticeMessage}
          </div>
        )}

        {error && (
          <div
            role="alert"
            aria-live="assertive"
            className="p-3 rounded-lg text-xs font-semibold bg-red-50 text-red-700 border border-red-200"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" aria-label="Sign in form">
          <div>
            <label
              htmlFor="signin-email"
              className="block text-xs font-semibold text-gray-700 mb-1"
            >
              Email Address
            </label>
            <input
              type="email"
              id="signin-email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              autoComplete="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            />
          </div>

          <div>
            <label
              htmlFor="signin-password"
              className="block text-xs font-semibold text-gray-700 mb-1"
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="signin-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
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
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                id="remember-me"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              Remember me
            </label>
            <Link
              to="/reset-password"
              state={{ email }}
              className="text-indigo-600 font-semibold hover:underline"
            >
              Forgot password?
            </Link>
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
                <span>Signing in...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>

        <footer className="text-center text-xs text-gray-600 pt-2 border-t border-gray-100">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="text-indigo-600 font-bold hover:underline">
            Sign Up here
          </Link>
        </footer>
      </article>
    </main>
  );
};

export default Login;
