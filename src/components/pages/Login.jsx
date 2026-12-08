import { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [authMessage, setAuthMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setAuthMessage(
        "🎉 Success! Demo login authenticated via client-side frontend."
      );
      setTimeout(() => setAuthMessage(""), 4000);
    }, 500);
  };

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
            Welcome back! Please enter your details.
          </p>
        </header>

        <div className="bg-blue-50 text-blue-700 text-xs p-3 rounded-lg border border-blue-200">
          ℹ️ Demo Login: Pure frontend mock. Enter any test email &amp; password.
        </div>

        {authMessage && (
          <div className="p-3 rounded-lg text-xs font-semibold bg-green-50 text-green-800 border border-green-200">
            {authMessage}
          </div>
        )}

        <section aria-label="Social sign in options">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() =>
                window.alert("Pure frontend mock: Social authentication clicked.")
              }
              className="flex items-center justify-center gap-2 py-2 px-4 border border-gray-300 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
            >
              Google
            </button>
            <button
              type="button"
              onClick={() =>
                window.alert("Pure frontend mock: Social authentication clicked.")
              }
              className="flex items-center justify-center gap-2 py-2 px-4 border border-gray-300 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
            >
              GitHub
            </button>
          </div>
        </section>

        <div
          className="relative flex items-center justify-center"
          aria-label="Sign in separator"
        >
          <div className="border-t border-gray-200 w-full" />
          <span className="bg-white px-3 text-xs text-gray-400 uppercase absolute">
            Or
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
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none text-xs"
              >
                👁️
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                id="remember-me"
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              Remember me
            </label>
            <button
              type="button"
              onClick={() =>
                window.alert("Pure frontend mock: Password reset link clicked.")
              }
              className="text-indigo-600 font-semibold hover:underline"
            >
              Forgot password?
            </button>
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
                <span>Authenticating...</span>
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
