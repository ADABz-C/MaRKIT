import { Directory, File, Paths } from "expo-file-system";
import { Platform } from "react-native";

// Photos stay on the device. Firestore only records the file name, because the
// full folder path can change when iOS updates the app.
function photoFolder() {
  return new Directory(Paths.document, "photos");
}

export async function savePhoto(sourceUri: string, name: string): Promise<string> {
  if (Platform.OS === "web") {
    return ""; // no device file system in the browser
  }
  photoFolder().create({ intermediates: true, idempotent: true });
  const fileName = `${name}.jpg`;
  const destination = new File(photoFolder(), fileName);
  if (destination.exists) {
    destination.delete();
  }
  await new File(sourceUri).copy(destination);
  return fileName;
}

export function getPhotoUri(photoName: string): string | null {
  if (!photoName || Platform.OS === "web") {
    return null;
  }
  const file = new File(photoFolder(), photoName);
  return file.exists ? file.uri : null;
}

export function deletePhoto(photoName: string) {
  if (!photoName || Platform.OS === "web") {
    return;
  }
  const file = new File(photoFolder(), photoName);
  if (file.exists) {
    file.delete();
  }
}
