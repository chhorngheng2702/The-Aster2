import { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      // Reset to "loading" on every auth change, not just the first one.
      // Without this, logging in navigates to /admin before the async
      // Firestore role lookup below finishes, so ProtectedRoute reads a
      // stale isAdmin=false and bounces the user straight back out.
      setLoading(true);
      setCurrentUser(user);

      if (user) {
        try {
          const profileRef = doc(db, 'users', user.uid);
          let profileSnap = await getDoc(profileRef);

          // Self-heal: this happens if registration created the auth
          // account but the Firestore profile write failed (e.g. Firestore
          // wasn't set up yet, or rules weren't published at the time).
          if (!profileSnap.exists()) {
            await setDoc(profileRef, {
              email: user.email || '',
              fullName: user.displayName || '',
              role: 'customer',
              createdAt: serverTimestamp(),
            });
            profileSnap = await getDoc(profileRef);
          }

          setIsAdmin(profileSnap.exists() && profileSnap.data().role === 'admin');
        } catch (err) {
          console.error('Could not load or create user profile:', err);
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Creates the auth account, then a matching /users/{uid} profile document.
  // New accounts default to the "customer" role — promote an account to
  // "admin" from the Firestore console to grant dashboard access.
  const register = async (email, password, fullName) => {
    const credential = await createUserWithEmailAndPassword(auth, email, password);

    if (fullName) {
      await updateProfile(credential.user, { displayName: fullName });
    }

    try {
      await setDoc(doc(db, 'users', credential.user.uid), {
        email,
        fullName: fullName || '',
        role: 'customer',
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      // Don't fail registration over this - the account itself was created
      // successfully, and the onAuthStateChanged self-heal above will
      // create the missing profile document on the next auth check.
      console.error('Profile document could not be created during registration:', err);
    }

    return credential.user;
  };

  const login = (email, password) => signInWithEmailAndPassword(auth, email, password);

  const logout = () => signOut(auth);

  const resetPassword = (email) => sendPasswordResetEmail(auth, email);

  const value = {
    currentUser,
    isAdmin,
    loading,
    register,
    login,
    logout,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {loading ? (
        <div className="min-h-screen flex items-center justify-center">
          <span className="text-xs uppercase tracking-widest text-gray-400">Loading…</span>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
