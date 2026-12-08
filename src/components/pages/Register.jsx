import { useState } from "react";
import { Link } from "react-router-dom";

const getPasswordStrength = (value) => {
  if (value.length === 0) {
    return {
      label: "Too Short",
      badgeClass: "bg-gray-100 text-gray-600",
      width: "33%",
    };
  }
  if (value.length < 6) {
    return {
      label: "Weak",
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
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Developer");
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [signupMessage, setSignupMessage] = useState("");

  const strength = getPasswordStrength(password);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSignupMessage(
        "🎉 Account created successfully! (Pure frontend demo)"
      );
      setName("");
      setEmail("");
      setPassword("");
      setRole("Developer");
      setTermsAgreed(false);
      setTimeout(() => setSignupMessage(""), 4000);
    }, 500);
  };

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
            Get started with your free 14-day trial.
          </p>
        </header>

        <div
          className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden"
          aria-label="Account creation progress"
        >
          <div
            className="bg-indigo-600 h-full transition-all duration-300"
            style={{ width: strength.width }}
          />
        </div>

        {signupMessage && (
          <div className="p-3 rounded-lg text-xs font-semibold bg-green-50 text-green-800 border border-green-200">
            {signupMessage}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                autoComplete="new-password"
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
            <span className="text-gray-500">Security Strength:</span>
            <span
              className={`${strength.badgeClass} px-2 py-0.5 rounded font-semibold transition`}
            >
              {strength.label}
            </span>
          </div>

          <div>
            <span className="block text-xs font-semibold text-gray-700 mb-1">
              Account Role
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {["Developer", "Student"].map((option) => (
                <label
                  key={option}
                  className="p-2 border border-gray-200 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-gray-50 transition"
                >
                  <input
                    type="radio"
                    name="role"
                    value={option}
                    checked={role === option}
                    onChange={(e) => setRole(e.target.value)}
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-medium text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          </div>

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
                onClick={() =>
                  window.alert("Pure frontend mock: Terms of service opened.")
                }
                className="text-indigo-600 hover:underline"
              >
                Terms of Service
              </button>
            </label>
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
