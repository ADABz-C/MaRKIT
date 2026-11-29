import { Alert, Platform } from "react-native";

export function confirmAction(title: string, message: string, actionLabel: string, onConfirm: () => void) {
  // Alert buttons do not work in the browser.
  if (Platform.OS === "web") {
    if (window.confirm(`${title}\n\n${message}`)) {
      onConfirm();
    }
    return;
  }
  Alert.alert(title, message, [
    { text: "Cancel", style: "cancel" },
    { text: actionLabel, style: "destructive", onPress: onConfirm },
  ]);
}
