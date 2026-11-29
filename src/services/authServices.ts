import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";

import { auth, isFirebaseConfigured } from "@/firebase/firebaseConfig";

function checkSetup() {
  if (!isFirebaseConfigured) {
    throw { code: "app/not-configured" };
  }
}

export async function signIn(email: string, password: string) {
  checkSetup();
  await signInWithEmailAndPassword(auth, email.trim(), password);
}

export async function createAccount(name: string, email: string, password: string) {
  checkSetup();
  const result = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await updateProfile(result.user, { displayName: name.trim() });
}

export async function resetPassword(email: string) {
  checkSetup();
  await sendPasswordResetEmail(auth, email.trim());
}

export async function logOut() {
  await signOut(auth);
}

export function getAuthErrorMessage(error: any): string {
  switch (error?.code) {
    case "app/not-configured":
      return "Firebase is not set up yet. Add your keys to .env.local.";
    case "auth/invalid-email":
      return "Enter a valid email address.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Email or password is incorrect.";
    case "auth/email-already-in-use":
      return "That email already has an account.";
    case "auth/weak-password":
      return "Password needs at least 6 characters.";
    case "auth/network-request-failed":
      return "Check your connection and try again.";
    default:
      return "Something went wrong. Please try again.";
  }
}
