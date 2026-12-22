import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getAuthErrorMessage, useAuth } from "../../context/authContext.js";

const PROTECTED_PAGE_NAMES = {
  "/workspace": "Workspace",
  "/about": "About",
  "/contact": "Contact",
  "/account": "Account Settings",
};

const GoogleIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

const Login = () => {
  const {
    user,
    loading,
    authNotice,
    clearAuthNotice,
    login,
    loginWithGoogle,
    logout,
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authNotice) {
      clearAuthNotice();
    }
  }, [authNotice, clearAuthNotice]);

  const noticeMessage = location.state?.message || "";
  const authRequired = Boolean(location.state?.authRequired);
  const requestedFrom = location.state?.from || "";
  const redirectTarget = requestedFrom || "/account";
  const requestedPageName =
    PROTECTED_PAGE_NAMES[requestedFrom.split(/[?#]/)[0]] || "that page";
  const busy = submitting || googleSubmitting;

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

  const handleGoogleSignIn = async () => {
    setError("");
    setGoogleSubmitting(true);

    try {
      await loginWithGoogle(rememberMe);
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setGoogleSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    setError("");
    try {
      await logout();
      navigate("/login", {
        replace: true,
        state: { message: "You have been signed out." },
      });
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

  if (user && !busy) {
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
            Sign in with Google or your email and password.
          </p>
        </header>

        {authRequired && !noticeMessage && (
          <div
            role="status"
            aria-live="polite"
            className="p-3 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200"
          >
            Please sign in or{" "}
            <Link
              to="/register"
              state={{ from: requestedFrom, authRequired: true }}
              className="underline font-bold hover:text-amber-900"
            >
              create an account
            </Link>{" "}
            to access {requestedPageName}.
          </div>
        )}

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

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={busy}
          className="w-full py-2.5 px-4 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition flex items-center justify-center gap-2.5 shadow-sm disabled:opacity-60"
        >
          <GoogleIcon />
          <span>
            {googleSubmitting ? "Signing in with Google..." : "Continue with Google"}
          </span>
        </button>

        <div
          className="relative flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="border-t border-gray-200 w-full" />
          <span className="bg-white px-3 text-xs text-gray-400 uppercase absolute">
            Or with email
          </span>
        </div>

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
            disabled={busy}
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
          <Link
            to="/register"
            state={
              requestedFrom
                ? { from: requestedFrom, authRequired }
                : undefined
            }
            className="text-indigo-600 font-bold hover:underline"
          >
            Sign Up here
          </Link>
        </footer>
      </article>
    </main>
  );
};

export default Login;
