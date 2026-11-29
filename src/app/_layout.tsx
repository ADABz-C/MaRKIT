import {
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { onAuthStateChanged, User } from "firebase/auth";
import { useEffect, useState } from "react";
import { View } from "react-native";

import { Colors } from "@/constants/theme";
import { auth } from "@/firebase/firebaseConfig";

export default function RootLayout() {
  const [user, setUser] = useState<User | null>(null);
  const [checkingUser, setCheckingUser] = useState(true);
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setCheckingUser(false);
    });
    return unsubscribe;
  }, []);

  if (checkingUser || (!fontsLoaded && !fontError)) {
    return <View style={{ flex: 1, backgroundColor: Colors.header }} />;
  }

  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, animationDuration: 220 }}>
        <Stack.Protected guard={user !== null}>
          <Stack.Screen name="index" options={{ animation: "fade" }} />
          <Stack.Screen name="collections" options={{ animation: "fade" }} />
          <Stack.Screen name="camera" />
          <Stack.Screen name="add-location" />
          <Stack.Screen name="permissions" />
          <Stack.Screen name="location/[id]" />
          <Stack.Screen name="edit-location/[id]" />
        </Stack.Protected>
        <Stack.Protected guard={user === null}>
          <Stack.Screen name="sign-in" />
          <Stack.Screen name="create-account" />
        </Stack.Protected>
      </Stack>
    </>
  );
}
