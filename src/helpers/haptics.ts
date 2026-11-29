import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

// Haptics are extra feedback only, so failures are ignored.
function run(action: () => Promise<void>) {
  if (Platform.OS !== "web") {
    action().catch(() => {});
  }
}

export function captureHaptic() {
  run(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light));
}

export function selectionHaptic() {
  run(() => Haptics.selectionAsync());
}

export function successHaptic() {
  run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success));
}

export function warningHaptic() {
  run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning));
}
