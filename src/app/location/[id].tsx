import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import ActionButton from "@/components/ActionButton";
import BackRow, { goBack } from "@/components/BackRow";
import ErrorText from "@/components/ErrorText";
import LocationPhoto from "@/components/LocationPhoto";
import PressableScale from "@/components/PressableScale";
import ScreenFrame from "@/components/ScreenFrame";
import StatePanel from "@/components/StatePanel";
import { BRAND_NAME, Colors, Fonts, labelText } from "@/constants/theme";
import { getCategoryLabel } from "@/helpers/categories";
import { confirmAction } from "@/helpers/confirm";
import { formatCoordinates, formatShortDate } from "@/helpers/format";
import { warningHaptic } from "@/helpers/haptics";
import { useLocations } from "@/hooks/useLocations";
import { deleteLocation } from "@/services/locationServices";
import { deletePhoto, getPhotoUri } from "@/services/photoStorage";

export default function LocationFileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { locations, loading, failed, retry } = useLocations();
  const [removing, setRemoving] = useState(false);
  const [error, setError] = useState("");
  const location = locations.find((item) => item.id === id);

  async function removeLocation() {
    if (!location) return;
    setRemoving(true);
    setError("");
    try {
      await deleteLocation(location.id);
      deletePhoto(location.photoName);
      warningHaptic();
      goBack();
    } catch (error) {
      console.error("Error removing location: ", error);
      setError("Could not remove this location. Please try again.");
      setRemoving(false);
    }
  }

  function handleRemove() {
    confirmAction("Remove location?", "This deletes it from your collection.", "Remove", removeLocation);
  }

  function renderContent() {
    if (loading) {
      return <StatePanel type="loading" title="OPENING FILE..." message="Getting this location." />;
    }
    if (failed) {
      return (
        <StatePanel type="error" title="COULDN'T LOAD THIS FILE" message="Check your connection and try again." onRetry={retry} />
      );
    }
    if (!location) {
      return <StatePanel type="empty" title="LOCATION NOT FOUND" message="It may have been removed." />;
    }
    return (
      <>
        <LocationPhoto
          uri={getPhotoUri(location.photoName)}
          fallback={require("@/assets/figma/record-artwork.svg")}
          style={styles.artwork}
        />
        <View style={styles.categoryRow}>
          <Text style={styles.category}>{getCategoryLabel(location.category)}</Text>
          <Text style={styles.muted}>SCANNED · {formatShortDate(location.createdAt)}</Text>
        </View>
        {location.notes !== "" && <Text style={styles.description}>{location.notes}</Text>}
        <View style={styles.gps}>
          <View style={styles.gpsCopy}>
            <Text style={styles.muted}>GPS LOCATION</Text>
            <Text style={styles.coordinates}>{formatCoordinates(location.latitude, location.longitude)}</Text>
          </View>
          <Text style={styles.pin}>⌖</Text>
        </View>
        <ErrorText message={error} />
        <ActionButton
          title="EDIT LOCATION"
          onPress={() => router.push({ pathname: "/edit-location/[id]", params: { id: location.id } })}
        />
        <PressableScale style={styles.remove} onPress={handleRemove} disabled={removing}>
          <Text style={styles.removeText}>REMOVE FROM COLLECTION</Text>
        </PressableScale>
      </>
    );
  }

  return (
    <ScreenFrame
      headerStyle={styles.header}
      header={
        <>
          <BackRow label={`${BRAND_NAME} / LOCATION FILE`} />
          <Text style={styles.overline}>SCANNED LOCATION</Text>
          <Text style={styles.title}>{location?.name ?? ""}</Text>
        </>
      }
    >
      {renderContent()}
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 8,
    paddingBottom: 13,
  },
  overline: {
    ...labelText,
    color: Colors.pink,
  },
  title: {
    ...Fonts.bold,
    fontSize: 20,
    color: Colors.white,
  },
  artwork: {
    width: "100%",
    height: 166,
    borderRadius: 18,
  },
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  category: {
    ...labelText,
    color: Colors.primary,
  },
  muted: {
    ...labelText,
    color: Colors.muted,
  },
  description: {
    ...Fonts.regular,
    fontSize: 12,
    color: Colors.text,
  },
  gps: {
    minHeight: 64,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  gpsCopy: {
    gap: 4,
  },
  coordinates: {
    ...Fonts.semibold,
    fontSize: 11,
    color: Colors.text,
  },
  pin: {
    ...Fonts.bold,
    fontSize: 19,
    color: Colors.primary,
  },
  remove: {
    minHeight: 36,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.dangerBorder,
    backgroundColor: Colors.white,
  },
  removeText: {
    ...labelText,
    color: Colors.danger,
  },
});
