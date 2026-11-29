import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import PressableScale from "@/components/PressableScale";
import { Colors, Fonts, labelText } from "@/constants/theme";

type CollectionTileProps = {
  title: string;
  description: string;
  progress: string;
  onPress: () => void;
};

export default function CollectionTile({ title, description, progress, onPress }: CollectionTileProps) {
  return (
    <Animated.View entering={FadeInDown.duration(220)}>
      <PressableScale style={styles.tile} onPress={onPress}>
        <Image source={require("@/assets/figma/collection-artwork.svg")} style={styles.artwork} />
        <View style={styles.details}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
          <Text style={styles.progress}>{progress}</Text>
        </View>
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  tile: {
    minHeight: 102,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    padding: 7,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.darkBorder,
    backgroundColor: Colors.header,
  },
  artwork: {
    width: 95,
    height: 86,
  },
  details: {
    flex: 1,
    minHeight: 86,
    gap: 4,
  },
  title: {
    ...Fonts.semibold,
    fontSize: 11,
    letterSpacing: 0.7,
    color: Colors.pink,
  },
  description: {
    ...Fonts.regular,
    fontSize: 11,
    color: Colors.lightText,
  },
  progress: {
    ...labelText,
    color: Colors.white,
  },
});
