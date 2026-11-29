import { StyleSheet, Text } from "react-native";

import { Colors, Fonts } from "@/constants/theme";

export default function ErrorText({ message }: { message: string }) {
  if (!message) return null;
  return (
    <Text style={styles.text} accessibilityRole="alert">
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    ...Fonts.regular,
    fontSize: 12,
    color: Colors.danger,
  },
});
