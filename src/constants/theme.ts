import { Platform, TextStyle } from "react-native";

// Wordmark shown on screen in the Figma design. The installed app is named "MaRK IT" (app.json).
export const BRAND_NAME = "CAMPUSFIND";

export const Colors = {
  header: "#4c1213",
  primary: "#990000",
  accent: "#dd0031",
  pink: "#f1c4ca",
  background: "#f7f7f7",
  white: "#ffffff",
  lightText: "#e9e9e9",
  text: "#1a1a1a",
  muted: "#6b6565",
  border: "#e2e2e2",
  darkBorder: "#a9a8a9",
  success: "#55b89b",
  danger: "#b3261e",
  dangerBorder: "#e9c7d0",
  camera: "#1a1a1a",
  cameraFrame: "#262626",
};

// SF Pro is the iOS system font. Other platforms fall back to Inter.
function font(weight: TextStyle["fontWeight"], interName: string): TextStyle {
  if (Platform.OS === "ios") {
    return { fontWeight: weight };
  }
  if (Platform.OS === "web") {
    return {
      fontFamily: `-apple-system, "SF Pro Text", ${interName}, sans-serif`,
      fontWeight: weight,
    };
  }
  return { fontFamily: interName };
}

export const Fonts = {
  regular: font("400", "Inter_400Regular"),
  semibold: font("600", "Inter_600SemiBold"),
  bold: font("700", "Inter_700Bold"),
};

// The small spaced-out label used all over the design.
export const labelText: TextStyle = {
  ...Fonts.semibold,
  fontSize: 10,
  letterSpacing: 0.7,
};
