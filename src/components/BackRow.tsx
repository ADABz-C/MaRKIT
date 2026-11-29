import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

import { BRAND_NAME, Colors, labelText } from "@/constants/theme";

export function goBack() {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace("/");
  }
}

export default function BackRow({ label = BRAND_NAME }: { label?: string }) {
  return (
    <Pressable style={styles.row} onPress={goBack} hitSlop={12} accessibilityRole="button" accessibilityLabel="Go back">
      <Image source={require("@/assets/figma/back.svg")} style={styles.icon} />
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  icon: {
    width: 16,
    height: 16,
  },
  text: {
    ...labelText,
    color: Colors.white,
  },
});
