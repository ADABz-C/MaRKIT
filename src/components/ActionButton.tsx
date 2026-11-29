import { StyleSheet, Text } from "react-native";

import PressableScale from "@/components/PressableScale";
import { Colors, Fonts } from "@/constants/theme";

type ActionButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

export default function ActionButton({ title, onPress, disabled }: ActionButtonProps) {
  return (
    <PressableScale
      style={styles.button}
      pressedStyle={styles.pressed}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>{title}</Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 46,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    backgroundColor: Colors.header,
  },
  text: {
    ...Fonts.semibold,
    color: Colors.white,
    fontSize: 13,
    letterSpacing: 1.2,
  },
});
