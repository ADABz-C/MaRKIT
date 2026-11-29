import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";

import { Colors, Fonts, labelText } from "@/constants/theme";

type ScanFieldProps = TextInputProps & { label: string };

export default function ScanField({ label, ...props }: ScanFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={Colors.muted}
        {...props}
        style={styles.input}
      />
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
  input: {
    ...Fonts.regular,
    height: 40,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    paddingHorizontal: 11,
    paddingVertical: 0,
    fontSize: 12,
    color: Colors.text,
  },
});
