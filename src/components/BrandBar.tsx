import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import { BRAND_NAME, Colors, Fonts, labelText } from "@/constants/theme";

export default function BrandBar() {
  return (
    <View style={styles.bar}>
      <View style={styles.lockup}>
        <Image source={require("@/assets/figma/mark.svg")} style={styles.mark} />
        <Text style={styles.wordmark}>{BRAND_NAME}</Text>
      </View>
      <Text style={styles.descriptor}>CAMPUS LOCATIONS</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  lockup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  mark: {
    width: 25,
    height: 25,
  },
  wordmark: {
    ...Fonts.semibold,
    color: Colors.white,
    fontSize: 14,
    letterSpacing: 1,
  },
  descriptor: {
    ...labelText,
    color: Colors.lightText,
  },
});
