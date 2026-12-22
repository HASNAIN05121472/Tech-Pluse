import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/authContext.js";

const ProtectedRoute = ({ children }) => {
  const { user, loading, authNotice } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <main className="flex-grow flex items-center justify-center py-12 px-4">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <svg
            className="animate-spin h-5 w-5 text-indigo-600"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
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
          <span>Checking authentication...</span>
        </div>
      </main>
    );
  }

  if (!user) {
    if (authNotice) {
      return <Navigate to="/login" replace state={{ message: authNotice }} />;
    }

    const from = `${location.pathname}${location.search}${location.hash}`;
    return (
      <Navigate
        to="/login"
        replace
        state={{ from, authRequired: true }}
      />
    );
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;
