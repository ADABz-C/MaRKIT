import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import ActionButton from "@/components/ActionButton";
import BrandBar from "@/components/BrandBar";
import ErrorText from "@/components/ErrorText";
import ScanField from "@/components/ScanField";
import ScreenFrame from "@/components/ScreenFrame";
import { Colors, Fonts, labelText } from "@/constants/theme";
import { createAccount, getAuthErrorMessage } from "@/services/authServices";

export default function CreateAccountScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleCreateAccount() {
    if (!name.trim() || !email.trim() || !password) {
      setError("Fill in your name, email and password.");
      return;
    }
    if (password.length < 6) {
      setError("Password needs at least 6 characters.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      await createAccount(name, email, password);
    } catch (error) {
      setError(getAuthErrorMessage(error));
      setBusy(false);
    }
  }

  function openSignIn() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/sign-in");
    }
  }

  return (
    <ScreenFrame
      headerStyle={styles.masthead}
      contentStyle={styles.form}
      header={
        <>
          <BrandBar />
          <Text style={styles.eyebrow}>GET ON THE MAP</Text>
          <Text style={styles.headline}>{"SET UP YOUR\nCAMPUS ID."}</Text>
          <Text style={styles.subcopy}>Create an account to save your campus scans.</Text>
        </>
      }
    >
      <Text style={styles.heading}>CREATE ACCOUNT</Text>
      <ScanField label="FULL NAME" placeholder="Your name" value={name} onChangeText={setName} autoComplete="name" />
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
        placeholder="At least 6 characters"
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
        autoComplete="new-password"
        secureTextEntry
        onSubmitEditing={handleCreateAccount}
      />
      <Text style={styles.note}>USE AN EMAIL ADDRESS YOU CAN ACCESS.</Text>
      <ErrorText message={error} />
      <ActionButton title="CREATE ACCOUNT" onPress={handleCreateAccount} disabled={busy} />
      <View style={styles.prompt}>
        <Text style={styles.note}>ALREADY REGISTERED?</Text>
        <Pressable onPress={openSignIn} hitSlop={10}>
          <Text style={styles.link}>SIGN IN</Text>
        </Pressable>
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  masthead: {
    minHeight: 232,
    paddingTop: 18,
  },
  form: {
    paddingTop: 6,
  },
  eyebrow: {
    ...labelText,
    color: Colors.pink,
  },
  headline: {
    ...Fonts.bold,
    fontSize: 24,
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
    letterSpacing: 0.8,
    color: Colors.text,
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
