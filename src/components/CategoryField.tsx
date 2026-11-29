import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors, Fonts, labelText } from "@/constants/theme";
import { CATEGORIES, getCategoryLabel } from "@/helpers/categories";
import { selectionHaptic } from "@/helpers/haptics";

type CategoryFieldProps = {
  value: string;
  onChange: (category: string) => void;
};

// Looks like the other fields, and opens the three choices when tapped.
export default function CategoryField({ value, onChange }: CategoryFieldProps) {
  const [open, setOpen] = useState(false);

  function choose(category: string) {
    selectionHaptic();
    onChange(category);
    setOpen(false);
  }

  return (
    <View style={styles.field}>
      <Text style={styles.label}>CATEGORY</Text>
      <Pressable
        style={styles.box}
        onPress={() => setOpen(!open)}
        accessibilityRole="button"
        accessibilityLabel="Choose category"
      >
        <Text style={[styles.value, value !== "" && styles.selected]}>
          {value ? getCategoryLabel(value) : CATEGORIES.map((category) => category.title).join(" / ")}
        </Text>
      </Pressable>
      {open && (
        <View style={styles.menu}>
          {CATEGORIES.map((category) => (
            <Pressable key={category.name} style={styles.option} onPress={() => choose(category.name)}>
              <Text style={[styles.value, styles.selected]}>{category.title}</Text>
              {value === category.name && <Text style={styles.check}>✓</Text>}
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 5,
  },
  label: {
    ...labelText,
    color: Colors.muted,
  },
  box: {
    height: 40,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    paddingHorizontal: 11,
    justifyContent: "center",
  },
  value: {
    ...Fonts.regular,
    fontSize: 12,
    color: Colors.muted,
  },
  selected: {
    color: Colors.text,
  },
  menu: {
    borderRadius: 13,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  option: {
    minHeight: 40,
    paddingHorizontal: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  check: {
    color: Colors.primary,
  },
});
