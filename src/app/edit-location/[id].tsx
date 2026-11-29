import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Platform, Pressable, StyleSheet, Text, View } from "react-native";

import ActionButton from "@/components/ActionButton";
import { goBack } from "@/components/BackRow";
import CategoryField from "@/components/CategoryField";
import CompactScreen from "@/components/CompactScreen";
import ErrorText from "@/components/ErrorText";
import LocationPhoto from "@/components/LocationPhoto";
import ScanField from "@/components/ScanField";
import StatePanel from "@/components/StatePanel";
import { Colors, Fonts, labelText } from "@/constants/theme";
import { formatCoordinates } from "@/helpers/format";
import { successHaptic } from "@/helpers/haptics";
import { pickFromGallery, takeNewPhoto } from "@/helpers/pickImage";
import { useLocations } from "@/hooks/useLocations";
import { CampusLocation, updateLocation } from "@/services/locationServices";
import { deletePhoto, getPhotoUri, savePhoto } from "@/services/photoStorage";

export default function EditLocationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { locations, loading, failed, retry } = useLocations();
  const location = locations.find((item) => item.id === id);

  return (
    <CompactScreen title="EDIT LOCATION FILE" subtitle="UPDATE THE DETAILS SAVED TO YOUR COLLECTION.">
      {location ? (
        <EditForm location={location} />
      ) : loading ? (
        <StatePanel type="loading" title="OPENING FILE..." message="Getting this location." />
      ) : failed ? (
        <StatePanel type="error" title="COULDN'T LOAD THIS FILE" message="Check your connection and try again." onRetry={retry} />
      ) : (
        <StatePanel type="empty" title="LOCATION NOT FOUND" message="It may have been removed." />
      )}
    </CompactScreen>
  );
}

// Separate component so the fields start with the saved values.
function EditForm({ location }: { location: CampusLocation }) {
  const [name, setName] = useState(location.name);
  const [category, setCategory] = useState(location.category);
  const [notes, setNotes] = useState(location.notes);
  const [newPhotoUri, setNewPhotoUri] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  async function loadNewPhoto(getPhoto: () => Promise<string | null>) {
    try {
      const uri = await getPhoto();
      if (uri) setNewPhotoUri(uri);
    } catch (error) {
      console.error("Error changing photo: ", error);
      setError("Couldn't get a photo. Check camera access in Settings.");
    }
  }

  function handleChangeImage() {
    setError("");
    if (Platform.OS === "web") {
      loadNewPhoto(pickFromGallery);
      return;
    }
    Alert.alert("Change image", undefined, [
      { text: "Take Photo", onPress: () => loadNewPhoto(takeNewPhoto) },
      { text: "Choose from Gallery", onPress: () => loadNewPhoto(pickFromGallery) },
      { text: "Cancel", style: "cancel" },
    ]);
  }

  async function handleSave() {
    if (!name.trim() || !category) {
      setError("Add a location name and category.");
      return;
    }
    setError("");
    setSaveFailed(false);
    setSaving(true);
    try {
      let photoName = location.photoName;
      if (newPhotoUri) {
        photoName = await savePhoto(newPhotoUri, `${location.id}-${Date.now()}`);
      }
      await updateLocation(location.id, {
        name: name.trim(),
        category,
        notes: notes.trim(),
        photoName,
        latitude: location.latitude,
        longitude: location.longitude,
      });
      if (photoName !== location.photoName) {
        deletePhoto(location.photoName);
      }
      successHaptic();
      goBack();
    } catch (error) {
      console.error("Error saving changes: ", error);
      setSaveFailed(true);
      setSaving(false);
    }
  }

  return (
    <>
      <Text style={styles.label}>CURRENT IMAGE</Text>
      <LocationPhoto
        uri={newPhotoUri ?? getPhotoUri(location.photoName)}
        fallback={require("@/assets/figma/current-image.svg")}
        style={styles.image}
      />
      <Pressable onPress={handleChangeImage} hitSlop={12}>
        <Text style={styles.link}>CHANGE IMAGE / RETAKE</Text>
      </Pressable>
      <ScanField label="LOCATION NAME" value={name} onChangeText={setName} />
      <CategoryField value={category} onChange={setCategory} />
      <ScanField label="NOTES" value={notes} onChangeText={setNotes} />
      <View style={styles.gps}>
        <Text style={styles.coordinates}>{formatCoordinates(location.latitude, location.longitude)}</Text>
        {location.latitude !== null && <Text style={styles.saved}>GPS SAVED</Text>}
      </View>
      <ErrorText message={error} />
      {saveFailed && (
        <StatePanel
          type="error"
          title="COULDN'T SAVE THIS SCAN"
          message="Check your connection and try again. Your existing location files are safe."
          onRetry={handleSave}
        />
      )}
      <ActionButton title={saving ? "SAVING..." : "SAVE CHANGES"} onPress={handleSave} disabled={saving} />
    </>
  );
}

const styles = StyleSheet.create({
  label: {
    ...labelText,
    color: Colors.muted,
  },
  image: {
    width: "100%",
    height: 130,
    borderRadius: 18,
  },
  link: {
    ...labelText,
    color: Colors.primary,
  },
  gps: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  coordinates: {
    ...Fonts.semibold,
    fontSize: 11,
    color: Colors.text,
  },
  saved: {
    ...labelText,
    color: Colors.success,
  },
});
