import { useCallback, useEffect, useMemo, useState } from "react";
import {
  EmailAuthProvider,
  GoogleAuthProvider,
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase.js";
import { AuthContext } from "./authContext.js";

const PROFILE_STORAGE_PREFIX = "techpulse.userProfile.";

const createGoogleProvider = () => {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  return provider;
};

const parseDisplayName = (displayName = "") => {
  const parts = displayName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return { firstName: "", lastName: "" };
  }
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(" "),
  };
};

const loadStoredProfile = (currentUser) => {
  if (!currentUser) return null;

  try {
    const raw = localStorage.getItem(
      `${PROFILE_STORAGE_PREFIX}${currentUser.uid}`
    );
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        return {
          firstName:
            typeof parsed.firstName === "string" ? parsed.firstName : "",
          lastName: typeof parsed.lastName === "string" ? parsed.lastName : "",
          age:
            typeof parsed.age === "number" && Number.isFinite(parsed.age)
              ? parsed.age
              : null,
        };
      }
    }
  } catch {
    // Ignore storage read errors and fall back to Firebase displayName
  }

  const { firstName, lastName } = parseDisplayName(currentUser.displayName || "");
  return { firstName, lastName, age: null };
};

const saveStoredProfile = (uid, profile) => {
  try {
    localStorage.setItem(
      `${PROFILE_STORAGE_PREFIX}${uid}`,
      JSON.stringify(profile)
    );
  } catch {
    // Ignore storage quota / privacy mode errors
  }
};

const removeStoredProfile = (uid) => {
  try {
    localStorage.removeItem(`${PROFILE_STORAGE_PREFIX}${uid}`);
  } catch {
    // Ignore storage errors
  }
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileVersion, setProfileVersion] = useState(0);
  const [authNotice, setAuthNotice] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setUserProfile(loadStoredProfile(currentUser));
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const clearAuthNotice = useCallback(() => setAuthNotice(""), []);

  const register = useCallback(
    async ({ firstName, lastName, age, email, password }) => {
      setAuthNotice("");
      const trimmedEmail = email.trim();
      const trimmedFirstName = firstName.trim();
      const trimmedLastName = lastName.trim();
      const fullName = `${trimmedFirstName} ${trimmedLastName}`.trim();
      const parsedAge = Number.parseInt(String(age), 10);
      const validAge =
        Number.isInteger(parsedAge) && parsedAge >= 1 && parsedAge <= 120
          ? parsedAge
          : null;

      const credential = await createUserWithEmailAndPassword(
        auth,
        trimmedEmail,
        password
      );

      if (fullName) {
        await updateProfile(credential.user, { displayName: fullName });
      }

      const nextProfile = {
        firstName: trimmedFirstName,
        lastName: trimmedLastName,
        age: validAge,
      };
      saveStoredProfile(credential.user.uid, nextProfile);
      setUser(auth.currentUser);
      setUserProfile(nextProfile);
      setProfileVersion((version) => version + 1);

      return credential.user;
    },
    []
  );

  const login = useCallback(async ({ email, password, rememberMe = true }) => {
    setAuthNotice("");
    await setPersistence(
      auth,
      rememberMe ? browserLocalPersistence : browserSessionPersistence
    );
    const credential = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );
    return credential.user;
  }, []);

  const loginWithGoogle = useCallback(async (rememberMe = true) => {
    setAuthNotice("");
    await setPersistence(
      auth,
      rememberMe ? browserLocalPersistence : browserSessionPersistence
    );
    const provider = createGoogleProvider();
    const result = await signInWithPopup(auth, provider);
    return result.user;
  }, []);

  const logout = useCallback(async () => {
    setAuthNotice("You have been signed out.");
    try {
      await signOut(auth);
    } catch (error) {
      setAuthNotice("");
      throw error;
    }
  }, []);

  const resetPassword = useCallback(
    (email) => sendPasswordResetEmail(auth, email.trim()),
    []
  );

  const deleteAccount = useCallback(async (currentPassword = "") => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error("No signed-in user found.");
    }

    const providerIds = currentUser.providerData.map(
      (provider) => provider.providerId
    );
    const hasPassword = providerIds.includes("password");
    const hasGoogle = providerIds.includes("google.com");

    if (hasPassword && currentPassword && currentUser.email) {
      const credential = EmailAuthProvider.credential(
        currentUser.email,
        currentPassword
      );
      await reauthenticateWithCredential(currentUser, credential);
    } else if (hasGoogle) {
      const provider = createGoogleProvider();
      await reauthenticateWithPopup(currentUser, provider);
    } else if (hasPassword && currentUser.email) {
      throw new Error("Please enter your current password to confirm deletion.");
    }

    const deletedUid = currentUser.uid;
    setAuthNotice("Your account has been permanently deleted from Firebase.");
    try {
      await deleteUser(currentUser);
      removeStoredProfile(deletedUid);
    } catch (error) {
      setAuthNotice("");
      throw error;
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      userProfile,
      loading,
      profileVersion,
      authNotice,
      clearAuthNotice,
      register,
      login,
      loginWithGoogle,
      logout,
      resetPassword,
      deleteAccount,
    }),
    [
      user,
      userProfile,
      loading,
      profileVersion,
      authNotice,
      clearAuthNotice,
      register,
      login,
      loginWithGoogle,
      logout,
      resetPassword,
      deleteAccount,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
