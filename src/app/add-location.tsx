import * as Location from "expo-location";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import ActionButton from "@/components/ActionButton";
import CategoryField from "@/components/CategoryField";
import CompactScreen from "@/components/CompactScreen";
import ErrorText from "@/components/ErrorText";
import LocationPhoto from "@/components/LocationPhoto";
import ScanField from "@/components/ScanField";
import StatePanel from "@/components/StatePanel";
import { Colors, Fonts, labelText } from "@/constants/theme";
import { formatCoordinates, parseCoordinates } from "@/helpers/format";
import { successHaptic } from "@/helpers/haptics";
import { pickFromGallery } from "@/helpers/pickImage";
import { createLocation, newLocationId } from "@/services/locationServices";
import { savePhoto } from "@/services/photoStorage";
import { clearScanDraft, getScanDraft } from "@/services/scanDraft";

export default function AddLocationScreen() {
  const { manual } = useLocalSearchParams<{ manual?: string }>();
  const [draft] = useState(getScanDraft);
  const [locationId] = useState(newLocationId);
  const [photoUri, setPhotoUri] = useState(draft.photoUri);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [coords, setCoords] = useState(
    draft.latitude !== null && draft.longitude !== null
      ? { latitude: draft.latitude, longitude: draft.longitude }
      : null,
  );
  const [typedCoords, setTypedCoords] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  // Fill in GPS if the scan did not have it yet and access is already on.
  useEffect(() => {
    if (coords || manual) return;
    async function readPosition() {
      try {
        const permission = await Location.getForegroundPermissionsAsync();
        if (!permission.granted) return;
        const position = await Location.getCurrentPositionAsync({});
        setCoords(position.coords);
      } catch (error) {
        console.log("Could not read location: ", error);
      }
    }
    readPosition();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleChoosePhoto() {
    try {
      const uri = await pickFromGallery();
      if (uri) setPhotoUri(uri);
    } catch (error) {
      console.error("Error choosing photo: ", error);
      setError("That image could not be opened.");
    }
  }

  async function handleSave() {
    if (!name.trim() || !category) {
      setError("Add a location name and category.");
      return;
    }
    let place = coords;
    if (!place && typedCoords.trim()) {
      place = parseCoordinates(typedCoords);
      if (!place) {
        setError("Enter coordinates like 39.7730, -86.1765.");
        return;
      }
    }

    setError("");
    setSaveFailed(false);
    setSaving(true);
    try {
      const photoName = photoUri ? await savePhoto(photoUri, locationId) : "";
      await createLocation(locationId, {
        name: name.trim(),
        category,
        notes: notes.trim(),
        photoName,
        latitude: place?.latitude ?? null,
        longitude: place?.longitude ?? null,
      });
      successHaptic();
      clearScanDraft();
      router.dismissTo("/");
    } catch (error) {
      console.error("Error saving location: ", error);
      setSaveFailed(true);
      setSaving(false);
    }
  }

  return (
    <CompactScreen
      title="NEW LOCATION SCAN"
      subtitle="REVIEW BEFORE ADDING TO YOUR COLLECTION."
    >
      <Text style={styles.label}>CAPTURED IMAGE</Text>
      <LocationPhoto
        uri={photoUri}
        fallback={require("@/assets/figma/captured-preview.svg")}
        style={styles.preview}
      />
      <View style={styles.imageActions}>
        <Pressable onPress={() => router.dismissTo("/camera")} hitSlop={12}>
          <Text style={styles.link}>RETAKE</Text>
        </Pressable>
        <Pressable onPress={handleChoosePhoto} hitSlop={12}>
          <Text style={styles.link}>CHOOSE FROM GALLERY</Text>
        </Pressable>
      </View>
      <ScanField
        label="LOCATION NAME"
        placeholder="e.g. Library Study Hall"
        value={name}
        onChangeText={setName}
      />
      <CategoryField value={category} onChange={setCategory} />
      <ScanField
        label="NOTES"
        placeholder="Add a quick note about this place"
        value={notes}
        onChangeText={setNotes}
      />
      {coords ? (
        <View style={styles.gps}>
          <View style={styles.gpsCopy}>
            <Text style={styles.gpsLabel}>LOCATION ATTACHED</Text>
            <Text style={styles.gpsValue}>
              {formatCoordinates(coords.latitude, coords.longitude)}
            </Text>
          </View>
          <Text style={styles.check}>✓</Text>
        </View>
      ) : (
        <ScanField
          label="COORDINATES (OPTIONAL)"
          placeholder="39.7730, -86.1765"
          value={typedCoords}
          onChangeText={setTypedCoords}
          keyboardType="numbers-and-punctuation"
        />
      )}
      <ErrorText message={error} />
      {saveFailed && (
        <StatePanel
          type="error"
          title="COULDN'T SAVE THIS SCAN"
          message="Check your connection and try again. Your existing location files are safe."
          onRetry={handleSave}
        />
      )}
      <ActionButton
        title={saving ? "SAVING..." : "ADD TO COLLECTION"}
        onPress={handleSave}
        disabled={saving}
      />
    </CompactScreen>
  );
}

const styles = StyleSheet.create({
  label: {
    ...labelText,
    color: Colors.muted,
  },
  preview: {
    height: 136,
    width: "100%",
    borderRadius: 18,
  },
  imageActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  link: {
    ...labelText,
    color: Colors.primary,
  },
  gps: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  gpsCopy: {
    gap: 4,
  },
  gpsLabel: {
    ...labelText,
    color: Colors.primary,
  },
  gpsValue: {
    ...Fonts.semibold,
    fontSize: 11,
    color: Colors.text,
  },
  check: {
    ...Fonts.semibold,
    fontSize: 15,
    color: Colors.success,
  },
});
