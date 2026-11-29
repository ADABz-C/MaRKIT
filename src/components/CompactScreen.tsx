import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import BackRow from "@/components/BackRow";
import ScreenFrame from "@/components/ScreenFrame";
import { Colors, Fonts, labelText } from "@/constants/theme";

type CompactScreenProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export default function CompactScreen({ title, subtitle, children }: CompactScreenProps) {
  return (
    <ScreenFrame
      headerStyle={styles.header}
      header={
        <>
          <BackRow />
          <View style={styles.titles}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
        </>
      }
    >
      {children}
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 12,
    paddingBottom: 8,
    gap: 7,
  },
  titles: {
    gap: 4,
  },
  title: {
    ...Fonts.bold,
    color: Colors.white,
    fontSize: 18,
  },
  subtitle: {
    ...labelText,
    color: Colors.lightText,
  },
});
