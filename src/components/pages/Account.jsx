import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getAuthErrorMessage, useAuth } from "../../context/authContext.js";

const PROVIDER_LABELS = {
  password: "Email / Password",
  "google.com": "Google",
};

const formatTimestamp = (value) => {
  if (!value) return "Unavailable";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
};

const Account = () => {
  const { user, userProfile, logout, resetPassword, deleteAccount } = useAuth();
  const location = useLocation();

  const [failedAvatarUrl, setFailedAvatarUrl] = useState("");
  const [resetting, setResetting] = useState(false);
  const [resetStatus, setResetStatus] = useState(null);

  const [deletePassword, setDeletePassword] = useState("");
  const [showDeletePassword, setShowDeletePassword] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [logoutError, setLogoutError] = useState("");

  const noticeMessage = location.state?.message || "";

  if (!user) {
    return null;
  }

  const providerIds = user.providerData.map((provider) => provider.providerId);
  const hasPasswordProvider = providerIds.includes("password");
  const hasGoogleProvider = providerIds.includes("google.com");
  const providerDisplay =
    providerIds
      .map((id) => PROVIDER_LABELS[id] || id)
      .filter((value, index, list) => list.indexOf(value) === index)
      .join(", ") || "Firebase Auth";

  const displayInitial = (user.displayName || user.email || "U")
    .trim()
    .charAt(0)
    .toUpperCase();

  const handleSignOut = async () => {
    setLogoutError("");
    try {
      await logout();
    } catch (err) {
      setLogoutError(getAuthErrorMessage(err));
    }
  };

  const handleSendPasswordReset = async () => {
    if (!user.email) return;
    setResetting(true);
    setResetStatus(null);
    try {
      await resetPassword(user.email);
      setResetStatus({
        isError: false,
        message: `Password reset email sent to ${user.email}. Check your inbox and spam folder.`,
      });
    } catch (err) {
      setResetStatus({
        isError: true,
        message: getAuthErrorMessage(err),
      });
    } finally {
      setResetting(false);
    }
  };

  const handleDeleteAccount = async (event) => {
    event.preventDefault();
    setDeleteError("");

    if (hasPasswordProvider && !deletePassword) {
      setDeleteError("Please enter your current password to confirm deletion.");
      return;
    }

    if (!confirmDelete) {
      setDeleteError("Please check the confirmation box before deleting your account.");
      return;
    }

    setDeleting(true);

    try {
      await deleteAccount(hasPasswordProvider ? deletePassword : "");
    } catch (err) {
      setDeleteError(getAuthErrorMessage(err));
      setDeleting(false);
    }
  };

  return (
    <main className="flex-grow py-12 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {noticeMessage && (
          <div
            role="status"
            aria-live="polite"
            className="p-4 rounded-xl text-sm font-medium bg-green-50 text-green-800 border border-green-200"
          >
            {noticeMessage}
          </div>
        )}

        {logoutError && (
          <div
            role="alert"
            className="p-4 rounded-xl text-sm font-medium bg-red-50 text-red-700 border border-red-200"
          >
            {logoutError}
          </div>
        )}

        {/* Account Overview */}
        <section
          className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6"
          aria-labelledby="account-heading"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-6">
            <div className="flex items-center gap-4">
              {user.photoURL && failedAvatarUrl !== user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || "User avatar"}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedAvatarUrl(user.photoURL)}
                  className="w-12 h-12 rounded-full object-cover border border-gray-200 shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-indigo-600 text-white font-bold text-lg flex items-center justify-center shrink-0">
                  {displayInitial}
                </div>
              )}
              <div className="min-w-0">
                <h1
                  id="account-heading"
                  className="text-xl font-bold text-gray-900 truncate"
                >
                  {user.displayName || "TechPulse Member"}
                </h1>
                <p className="text-sm text-gray-500 truncate">{user.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="px-4 py-2 text-sm font-semibold text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition self-start sm:self-auto"
            >
              Sign Out
            </button>
          </div>

          <dl className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
              <dt className="text-xs font-semibold text-gray-500 uppercase">
                First Name
              </dt>
              <dd className="mt-1 font-medium text-gray-900">
                {userProfile?.firstName || "Not set"}
              </dd>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
              <dt className="text-xs font-semibold text-gray-500 uppercase">
                Last Name
              </dt>
              <dd className="mt-1 font-medium text-gray-900">
                {userProfile?.lastName || "Not set"}
              </dd>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
              <dt className="text-xs font-semibold text-gray-500 uppercase">
                Age
              </dt>
              <dd className="mt-1 font-medium text-gray-900">
                {userProfile?.age ?? "Not set"}
              </dd>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
              <dt className="text-xs font-semibold text-gray-500 uppercase">
                Auth Provider
              </dt>
              <dd className="mt-1 font-medium text-gray-900">{providerDisplay}</dd>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
              <dt className="text-xs font-semibold text-gray-500 uppercase">
                Firebase User ID
              </dt>
              <dd className="mt-1 font-mono text-xs text-gray-800 break-all">
                {user.uid}
              </dd>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
              <dt className="text-xs font-semibold text-gray-500 uppercase">
                Account Created
              </dt>
              <dd className="mt-1 text-gray-800">
                {formatTimestamp(user.metadata?.creationTime)}
              </dd>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
              <dt className="text-xs font-semibold text-gray-500 uppercase">
                Last Sign-In
              </dt>
              <dd className="mt-1 text-gray-800">
                {formatTimestamp(user.metadata?.lastSignInTime)}
              </dd>
            </div>
          </dl>
        </section>

        {/* Reset Password Section */}
        <section
          className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm space-y-4"
          aria-labelledby="password-reset-heading"
        >
          <div>
            <h2
              id="password-reset-heading"
              className="text-lg font-bold text-gray-900"
            >
              Reset Password
            </h2>
            {hasPasswordProvider ? (
              <p className="text-xs text-gray-500 mt-1">
                Send a real Firebase password reset link to{" "}
                <span className="font-semibold text-gray-700">{user.email}</span>.
              </p>
            ) : (
              <p className="text-xs text-gray-500 mt-1">
                Your account signs in with Google, so your password is managed
                directly through your Google Account.
              </p>
            )}
          </div>

          {resetStatus && (
            <div
              role={resetStatus.isError ? "alert" : "status"}
              aria-live="polite"
              className={`p-3 rounded-lg text-xs font-semibold border ${
                resetStatus.isError
                  ? "bg-red-50 text-red-700 border-red-200"
                  : "bg-green-50 text-green-800 border-green-200"
              }`}
            >
              {resetStatus.message}
            </div>
          )}

          {hasPasswordProvider ? (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSendPasswordReset}
                disabled={resetting}
                className="px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition shadow-sm disabled:opacity-70"
              >
                {resetting ? "Sending Reset Email..." : "Send Password Reset Email"}
              </button>
              <Link
                to="/reset-password"
                state={{ email: user.email }}
                className="text-xs font-semibold text-indigo-600 hover:underline"
              >
                Open Reset Password Page
              </Link>
            </div>
          ) : (
            <a
              href="https://myaccount.google.com/security"
              target="_blank"
              rel="noreferrer"
              className="inline-block px-4 py-2.5 border border-gray-300 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition"
            >
              Manage Google Account Security
            </a>
          )}
        </section>

        {/* Danger Zone: Delete Account */}
        <section
          className="bg-white p-6 sm:p-8 rounded-2xl border border-red-200 shadow-sm space-y-4"
          aria-labelledby="delete-account-heading"
        >
          <div>
            <h2
              id="delete-account-heading"
              className="text-lg font-bold text-red-700"
            >
              Delete Account
            </h2>
            <p className="text-xs text-gray-600 mt-1">
              {hasPasswordProvider
                ? "Permanently remove your account from Firebase Authentication. For security, re-enter your current password to verify your identity."
                : hasGoogleProvider
                  ? "Permanently remove your account from Firebase Authentication. A Google sign-in popup will open to verify your identity before deletion."
                  : "Permanently remove your account from Firebase Authentication. This action cannot be undone."}
            </p>
          </div>

          {deleteError && (
            <div
              role="alert"
              aria-live="assertive"
              className="p-3 rounded-lg text-xs font-semibold bg-red-50 text-red-700 border border-red-200"
            >
              {deleteError}
            </div>
          )}

          <form
            onSubmit={handleDeleteAccount}
            className="space-y-4"
            aria-label="Delete account form"
          >
            {hasPasswordProvider && (
              <div>
                <label
                  htmlFor="delete-current-password"
                  className="block text-xs font-semibold text-gray-700 mb-1"
                >
                  Current Password
                </label>
                <div className="relative">
                  <input
                    type={showDeletePassword ? "text" : "password"}
                    id="delete-current-password"
                    required
                    value={deletePassword}
                    onChange={(e) => setDeletePassword(e.target.value)}
                    placeholder="Enter your password to confirm"
                    autoComplete="current-password"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500 focus:outline-none transition pr-16"
                  />
                  <button
                    type="button"
                    onClick={() => setShowDeletePassword((prev) => !prev)}
                    aria-label={
                      showDeletePassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none text-xs font-medium"
                  >
                    {showDeletePassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
            )}

            <label className="flex items-start gap-2 text-xs text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={confirmDelete}
                onChange={(e) => setConfirmDelete(e.target.checked)}
                required
                className="mt-0.5 rounded border-gray-300 text-red-600 focus:ring-red-500"
              />
              <span>
                I understand that this permanently deletes my Firebase account and
                cannot be undone.
              </span>
            </label>

            <button
              type="submit"
              disabled={
                deleting ||
                !confirmDelete ||
                (hasPasswordProvider && !deletePassword)
              }
              className="px-5 py-2.5 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 transition shadow-sm disabled:opacity-50"
            >
              {deleting
                ? "Deleting Account..."
                : hasPasswordProvider
                  ? "Delete Account Permanently"
                  : "Verify with Google & Delete Account"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
};

export default Account;
