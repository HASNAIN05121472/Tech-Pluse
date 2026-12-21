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

const createGoogleProvider = () => {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  return provider;
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileVersion, setProfileVersion] = useState(0);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();
    const credential = await createUserWithEmailAndPassword(
      auth,
      trimmedEmail,
      password
    );
    if (trimmedName) {
      await updateProfile(credential.user, { displayName: trimmedName });
      setUser(auth.currentUser);
      setProfileVersion((version) => version + 1);
    }
    return credential.user;
  }, []);

  const login = useCallback(async ({ email, password, rememberMe = true }) => {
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
    await setPersistence(
      auth,
      rememberMe ? browserLocalPersistence : browserSessionPersistence
    );
    const provider = createGoogleProvider();
    const result = await signInWithPopup(auth, provider);
    return result.user;
  }, []);

  const logout = useCallback(() => signOut(auth), []);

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

    await deleteUser(currentUser);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      profileVersion,
      register,
      login,
      loginWithGoogle,
      logout,
      resetPassword,
      deleteAccount,
    }),
    [
      user,
      loading,
      profileVersion,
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
