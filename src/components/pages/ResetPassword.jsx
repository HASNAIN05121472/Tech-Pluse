import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getAuthErrorMessage, useAuth } from "../../context/authContext.js";

const ResetPassword = () => {
  const { user, resetPassword } = useAuth();
  const location = useLocation();

  const [email, setEmail] = useState(
    location.state?.email || user?.email || ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccessMessage("");
    setSubmitting(true);

    try {
      const targetEmail = email.trim();
      await resetPassword(targetEmail);
      setSuccessMessage(
        `Password reset email sent to ${targetEmail}. Check your inbox and spam folder to choose a new password.`
      );
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex-grow flex items-center justify-center py-12 px-4">
      <article
        className="max-w-md w-full bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6"
        aria-labelledby="reset-heading"
      >
        <header className="text-center">
          <h2 id="reset-heading" className="text-2xl font-bold text-gray-900">
            Reset Your Password
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Enter your account email and Firebase will send you a password reset link.
          </p>
        </header>

        {successMessage && (
          <div
            role="status"
            aria-live="polite"
            className="p-3 rounded-lg text-xs font-semibold bg-green-50 text-green-800 border border-green-200"
          >
            {successMessage}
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

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
          aria-label="Reset password form"
        >
          <div>
            <label
              htmlFor="reset-email"
              className="block text-xs font-semibold text-gray-700 mb-1"
            >
              Email Address
            </label>
            <input
              type="email"
              id="reset-email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              autoComplete="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            />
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
                <span>Sending reset link...</span>
              </>
            ) : (
              <span>Send Password Reset Email</span>
            )}
          </button>
        </form>

        <footer className="text-center text-xs text-gray-600 pt-2 border-t border-gray-100 space-x-3">
          {user ? (
            <Link
              to="/account"
              className="text-indigo-600 font-bold hover:underline"
            >
              Back to My Account
            </Link>
          ) : (
            <>
              <span>Remembered your password?</span>
              <Link
                to="/login"
                className="text-indigo-600 font-bold hover:underline"
              >
                Back to Sign In
              </Link>
            </>
          )}
        </footer>
      </article>
    </main>
  );
};

export default ResetPassword;
