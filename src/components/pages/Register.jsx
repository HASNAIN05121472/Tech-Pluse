import { useState } from "react";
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
  const { user, loading, register, loginWithGoogle, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);
  const [error, setError] = useState("");

  const authRequired = Boolean(location.state?.authRequired);
  const requestedFrom = location.state?.from || "";
  const redirectTarget = requestedFrom || "/account";
  const requestedPageName =
    PROTECTED_PAGE_NAMES[requestedFrom.split(/[?#]/)[0]] || "that page";
  const strength = getPasswordStrength(password);
  const busy = submitting || googleSubmitting;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!firstName.trim()) {
      setError("Please enter your first name.");
      return;
    }

    if (!lastName.trim()) {
      setError("Please enter your last name.");
      return;
    }

    const parsedAge = Number(age);
    if (!age.trim() || !Number.isInteger(parsedAge) || parsedAge < 1 || parsedAge > 120) {
      setError("Please enter a valid age between 1 and 120.");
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
      await register({ firstName, lastName, age: parsedAge, email, password });
      navigate(redirectTarget, {
        replace: true,
        state:
          redirectTarget === "/account"
            ? { message: "Account created successfully! Welcome to TechPulse." }
            : undefined,
      });
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setError("");
    setGoogleSubmitting(true);

    try {
      await loginWithGoogle(true);
      navigate(redirectTarget, {
        replace: true,
        state:
          redirectTarget === "/account"
            ? {
                message:
                  "Signed in with Google successfully! Welcome to TechPulse.",
              }
            : undefined,
      });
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
            Continue with Google or register with email and password.
          </p>
        </header>

        {authRequired && (
          <div
            role="status"
            aria-live="polite"
            className="p-3 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200"
          >
            Create an account or{" "}
            <Link
              to="/login"
              state={{ from: requestedFrom, authRequired: true }}
              className="underline font-bold hover:text-amber-900"
            >
              sign in
            </Link>{" "}
            to access {requestedPageName}.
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
          onClick={handleGoogleSignUp}
          disabled={busy}
          className="w-full py-2.5 px-4 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition flex items-center justify-center gap-2.5 shadow-sm disabled:opacity-60"
        >
          <GoogleIcon />
          <span>
            {googleSubmitting ? "Connecting to Google..." : "Continue with Google"}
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

        <div
          className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden"
          aria-label="Password strength progress"
        >
          <div
            className="bg-indigo-600 h-full transition-all duration-300"
            style={{ width: strength.width }}
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" aria-label="Sign up form">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="signup-first-name"
                className="block text-xs font-semibold text-gray-700 mb-1"
              >
                First Name
              </label>
              <input
                type="text"
                id="signup-first-name"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Jane"
                autoComplete="given-name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
              />
            </div>

            <div>
              <label
                htmlFor="signup-last-name"
                className="block text-xs font-semibold text-gray-700 mb-1"
              >
                Last Name
              </label>
              <input
                type="text"
                id="signup-last-name"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Doe"
                autoComplete="family-name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="signup-age"
              className="block text-xs font-semibold text-gray-700 mb-1"
            >
              Age
            </label>
            <input
              type="number"
              id="signup-age"
              required
              min={1}
              max={120}
              step={1}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 21"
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
                <span>Creating account...</span>
              </>
            ) : (
              <span>Create Account</span>
            )}
          </button>
        </form>

        <footer className="text-center text-xs text-gray-600 pt-2 border-t border-gray-100">
          Already registered?{" "}
          <Link
            to="/login"
            state={
              requestedFrom
                ? { from: requestedFrom, authRequired }
                : undefined
            }
            className="text-indigo-600 font-bold hover:underline"
          >
            Sign In here
          </Link>
        </footer>
      </article>
    </main>
  );
};

export default Register;
