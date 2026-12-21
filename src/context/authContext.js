import { createContext, useContext } from "react";

export const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }
  return context;
};

const AUTH_ERROR_MESSAGES = {
  "auth/invalid-credential":
    "Invalid email or password. Please check your credentials and try again.",
  "auth/user-not-found": "No account found with this email address.",
  "auth/wrong-password": "Incorrect password. Please try again.",
  "auth/email-already-in-use":
    "An account with this email already exists. Try signing in instead.",
  "auth/weak-password":
    "Password is too weak. Please use at least 6 characters.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/missing-email": "Please enter your email address.",
  "auth/missing-password": "Please enter your password.",
  "auth/too-many-requests":
    "Too many attempts. Please wait a few minutes and try again.",
  "auth/requires-recent-login":
    "For your security, please verify your identity again to complete this action.",
  "auth/user-disabled": "This account has been disabled.",
  "auth/operation-not-allowed":
    "This sign-in method is not enabled in Firebase Console yet.",
  "auth/network-request-failed":
    "Network error. Please check your internet connection and try again.",
  "auth/popup-closed-by-user":
    "Google sign-in popup was closed before completing sign-in.",
  "auth/cancelled-popup-request":
    "Sign-in popup was cancelled. Please try again.",
  "auth/popup-blocked":
    "Sign-in popup was blocked by your browser. Please allow popups for this site and try again.",
  "auth/unauthorized-domain":
    "This domain is not authorized for Google Sign-In. Add it in Firebase Console > Authentication > Settings > Authorized domains.",
  "auth/account-exists-with-different-credential":
    "An account already exists with this email using a different sign-in method.",
};

export const getAuthErrorMessage = (error) => {
  if (!error) return "An unexpected authentication error occurred.";
  if (error.code && AUTH_ERROR_MESSAGES[error.code]) {
    return AUTH_ERROR_MESSAGES[error.code];
  }
  return error.message || "An unexpected authentication error occurred.";
};
