import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Colors, labelText } from "@/constants/theme";
import { selectionHaptic } from "@/helpers/haptics";

type Tab = "nearby" | "scans" | "collections";

export default function BottomNav({ active }: { active: Tab }) {
  const insets = useSafeAreaInsets();

  function openTab(tab: Tab) {
    if (tab === active) return;
    selectionHaptic();
    if (tab === "nearby") router.push("/camera");
    if (tab === "scans") router.replace("/");
    if (tab === "collections") router.replace("/collections");
  }

  function renderTab(tab: Tab, icon: string, label: string) {
    const selected = tab === active;
    return (
      <Pressable
        style={styles.tab}
        onPress={() => openTab(tab)}
        accessibilityRole="tab"
        accessibilityState={{ selected }}
        accessibilityLabel={label}
      >
        <Text style={[styles.icon, selected && styles.iconActive]}>{icon}</Text>
        <Text style={[styles.label, selected && styles.labelActive]}>{label}</Text>
      </Pressable>
    );
  }

  return (
    <View style={[styles.bar, { marginBottom: insets.bottom }]}>
      {renderTab("nearby", "⌖", "NEARBY")}
      {renderTab("scans", "▤", "MY SCANS")}
      {renderTab("collections", "▦", "COLLECTIONS")}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.darkBorder,
    backgroundColor: Colors.header,
  },
  tab: {
    width: 104,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  icon: {
    ...labelText,
    fontSize: 16,
    color: Colors.lightText,
  },
  iconActive: {
    color: Colors.pink,
  },
  label: {
    ...labelText,
    color: Colors.lightText,
  },
  labelActive: {
    color: Colors.white,
  },
});
