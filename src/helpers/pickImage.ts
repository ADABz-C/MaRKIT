import * as ImagePicker from "expo-image-picker";

export async function pickFromGallery(): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    quality: 0.7,
  });
  return result.canceled ? null : result.assets[0].uri;
}

// Returns null when cancelled; throws when camera access is off.
export async function takeNewPhoto(): Promise<string | null> {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) {
    throw new Error("Camera access is off.");
  }
  const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });
  return result.canceled ? null : result.assets[0].uri;
}
