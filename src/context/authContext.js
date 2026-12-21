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
    "For your security, please re-enter your password to complete this action.",
  "auth/user-disabled": "This account has been disabled.",
  "auth/operation-not-allowed":
    "Email/Password authentication is not enabled in Firebase Console yet.",
  "auth/network-request-failed":
    "Network error. Please check your internet connection and try again.",
};

export const getAuthErrorMessage = (error) => {
  if (!error) return "An unexpected authentication error occurred.";
  if (error.code && AUTH_ERROR_MESSAGES[error.code]) {
    return AUTH_ERROR_MESSAGES[error.code];
  }
  return error.message || "An unexpected authentication error occurred.";
};
