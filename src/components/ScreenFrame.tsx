import { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "@/constants/theme";

type ScreenFrameProps = {
  header: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  headerStyle?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
};

// Crimson header, rounded scrolling body and an optional bottom bar.
export default function ScreenFrame({ header, children, footer, headerStyle, contentStyle }: ScreenFrameProps) {
  const bodyColor = StyleSheet.flatten(contentStyle)?.backgroundColor ?? Colors.background;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <View style={[styles.header, headerStyle]}>{header}</View>
        <View style={[styles.body, contentStyle]}>
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        </View>
        {/* Same color as the body, so it shows around the footer's rounded corners. */}
        {footer && <View style={{ backgroundColor: bodyColor }}>{footer}</View>}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.header,
  },
  flex: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 14,
    gap: 12,
  },
  body: {
    flex: 1,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: "hidden",
  },
  scroll: {
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 40,
    gap: 10,
  },
});
