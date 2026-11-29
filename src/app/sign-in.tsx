import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import ActionButton from "@/components/ActionButton";
import BrandBar from "@/components/BrandBar";
import ErrorText from "@/components/ErrorText";
import ScanField from "@/components/ScanField";
import ScreenFrame from "@/components/ScreenFrame";
import { Colors, Fonts, labelText } from "@/constants/theme";
import { getAuthErrorMessage, resetPassword, signIn } from "@/services/authServices";

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSignIn() {
    setMessage("");
    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      await signIn(email, password);
    } catch (error) {
      setError(getAuthErrorMessage(error));
      setBusy(false);
    }
  }

  async function handleForgotPassword() {
    setMessage("");
    if (!email.trim()) {
      setError("Enter your email first, then tap Forgot Password.");
      return;
    }
    setError("");
    try {
      await resetPassword(email);
      setMessage("Check your email for a reset link.");
    } catch (error) {
      setError(getAuthErrorMessage(error));
    }
  }

  return (
    <ScreenFrame
      headerStyle={styles.masthead}
      contentStyle={styles.form}
      header={
        <>
          <BrandBar />
          <Image source={require("@/assets/figma/reticle.svg")} style={styles.reticle} />
          <Text style={styles.eyebrow}>YOUR CAMPUS / YOUR RADAR</Text>
          <Text style={styles.headline}>{"FIND WHAT'S\nAROUND YOU."}</Text>
          <Text style={styles.subcopy}>Sign in to keep your campus locations together.</Text>
        </>
      }
    >
      <Text style={styles.heading}>SIGN IN</Text>
      <ScanField
        label="STUDENT EMAIL"
        placeholder="you@school.edu"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
      />
      <ScanField
        label="PASSWORD"
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
        autoComplete="current-password"
        secureTextEntry
        onSubmitEditing={handleSignIn}
      />
      <Pressable style={styles.forgot} onPress={handleForgotPassword} hitSlop={10}>
        <Text style={styles.link}>FORGOT PASSWORD?</Text>
      </Pressable>
      <ErrorText message={error} />
      {message !== "" && <Text style={styles.note}>{message}</Text>}
      <ActionButton title="SIGN IN" onPress={handleSignIn} disabled={busy} />
      <View style={styles.prompt}>
        <Text style={styles.note}>NEW HERE?</Text>
        <Pressable onPress={() => router.push("/create-account")} hitSlop={10}>
          <Text style={styles.link}>CREATE ACCOUNT</Text>
        </Pressable>
      </View>
      <Text style={styles.note}>YOUR SCANS ARE PRIVATE TO YOUR ACCOUNT.</Text>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  masthead: {
    minHeight: 280,
    paddingTop: 18,
  },
  form: {
    paddingTop: 8,
  },
  reticle: {
    width: 75,
    height: 75,
  },
  eyebrow: {
    ...labelText,
    color: Colors.pink,
  },
  headline: {
    ...Fonts.bold,
    fontSize: 25,
    lineHeight: 28,
    color: Colors.white,
  },
  subcopy: {
    ...Fonts.regular,
    fontSize: 11,
    color: Colors.lightText,
  },
  heading: {
    ...Fonts.bold,
    fontSize: 18,
    letterSpacing: 1,
    color: Colors.text,
  },
  forgot: {
    alignSelf: "flex-end",
    paddingVertical: 3,
  },
  link: {
    ...labelText,
    color: Colors.primary,
  },
  note: {
    ...labelText,
    color: Colors.muted,
  },
  prompt: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 4,
  },
});
