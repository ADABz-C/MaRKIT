import { Image } from "expo-image";
import { StyleSheet, Text } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

import PressableScale from "@/components/PressableScale";
import { Colors, Fonts } from "@/constants/theme";

type StatePanelProps = {
  type: "loading" | "empty" | "error";
  title: string;
  message: string;
  onRetry?: () => void;
};

// Loading, empty and error cards from the "Scan States" design.
export default function StatePanel({ type, title, message, onRetry }: StatePanelProps) {
  const isError = type === "error";

  return (
    <Animated.View
      entering={FadeIn.duration(200)}
      style={[styles.panel, isError && styles.errorPanel]}
      accessibilityLiveRegion="polite"
    >
      {type === "loading" && (
        <Image source={require("@/assets/figma/loading.svg")} style={styles.indicator} />
      )}
      {type === "empty" && <Text style={styles.plus}>＋</Text>}
      <Text style={[styles.title, isError && styles.errorTitle]}>{title}</Text>
      <Text style={[styles.message, !isError && styles.centered]}>{message}</Text>
      {onRetry && (
        <PressableScale style={styles.retry} onPress={onRetry}>
          <Text style={styles.retryText}>TRY AGAIN</Text>
        </PressableScale>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  panel: {
    minHeight: 112,
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    padding: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  errorPanel: {
    alignItems: "flex-start",
    borderColor: Colors.dangerBorder,
  },
  indicator: {
    width: 20,
    height: 20,
  },
  plus: {
    ...Fonts.bold,
    fontSize: 21,
    color: Colors.primary,
  },
  title: {
    ...Fonts.semibold,
    fontSize: 12,
    color: Colors.text,
  },
  errorTitle: {
    color: Colors.danger,
  },
  message: {
    ...Fonts.regular,
    fontSize: 11,
    color: Colors.muted,
  },
  centered: {
    textAlign: "center",
  },
  retry: {
    width: 145,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.header,
    alignItems: "center",
    justifyContent: "center",
  },
  retryText: {
    ...Fonts.semibold,
    fontSize: 10,
    color: Colors.white,
  },
});
