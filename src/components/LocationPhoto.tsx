import { Image } from "expo-image";
import { ImageStyle, StyleProp } from "react-native";

type LocationPhotoProps = {
  uri: string | null;
  fallback: number; // Figma illustration used when there is no photo
  style: StyleProp<ImageStyle>;
};

export default function LocationPhoto({ uri, fallback, style }: LocationPhotoProps) {
  return <Image source={uri ? { uri } : fallback} style={style} contentFit="cover" transition={200} />;
}
