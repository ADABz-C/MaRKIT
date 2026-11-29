import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import LocationPhoto from "@/components/LocationPhoto";
import PressableScale from "@/components/PressableScale";
import { Colors, Fonts, labelText } from "@/constants/theme";
import { getCategoryLabel } from "@/helpers/categories";
import { formatScanDay } from "@/helpers/format";
import type { CampusLocation } from "@/services/locationServices";
import { getPhotoUri } from "@/services/photoStorage";

type LocationRowProps = {
  location: CampusLocation;
  onPress: (location: CampusLocation) => void;
};

export default function LocationRow({ location, onPress }: LocationRowProps) {
  return (
    <Animated.View entering={FadeInDown.duration(220)}>
      <PressableScale style={styles.row} onPress={() => onPress(location)}>
        <LocationPhoto
          uri={getPhotoUri(location.photoName)}
          fallback={require("@/assets/figma/thumbnail.svg")}
          style={styles.thumbnail}
        />
        <View style={styles.details}>
          <Text style={styles.category}>{getCategoryLabel(location.category)}</Text>
          <Text style={styles.name} numberOfLines={1}>{location.name}</Text>
          <Text style={styles.date}>SCANNED · {formatScanDay(location.createdAt)}</Text>
        </View>
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 88,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 7,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  thumbnail: {
    width: 94,
    height: 72,
  },
  details: {
    flex: 1,
    height: 72,
    gap: 3,
  },
  category: {
    ...labelText,
    color: Colors.primary,
  },
  name: {
    ...Fonts.semibold,
    fontSize: 13,
    color: Colors.text,
  },
  date: {
    ...labelText,
    color: Colors.muted,
  },
});
