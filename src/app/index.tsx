import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import BottomNav from "@/components/BottomNav";
import BrandBar from "@/components/BrandBar";
import LocationRow from "@/components/LocationRow";
import PressableScale from "@/components/PressableScale";
import ScreenFrame from "@/components/ScreenFrame";
import StatePanel from "@/components/StatePanel";
import { Colors, Fonts, labelText } from "@/constants/theme";
import { CAMPUS_TOTAL } from "@/helpers/categories";
import { twoDigits } from "@/helpers/format";
import { selectionHaptic } from "@/helpers/haptics";
import { useLocations } from "@/hooks/useLocations";
import type { CampusLocation } from "@/services/locationServices";

export default function MyScansScreen() {
  const { locations, loading, failed, retry } = useLocations();
  const total = locations.length;
  const progressWidth = 142 * Math.min(total / CAMPUS_TOTAL, 1);

  function openLocation(location: CampusLocation) {
    selectionHaptic();
    router.push({ pathname: "/location/[id]", params: { id: location.id } });
  }

  function renderList() {
    if (loading) {
      return <StatePanel type="loading" title="LOADING SCANS..." message="Getting your campus locations." />;
    }
    if (failed) {
      return (
        <StatePanel
          type="error"
          title="COULDN'T LOAD YOUR SCANS"
          message="Check your connection and try again. Your existing location files are safe."
          onRetry={retry}
        />
      );
    }
    if (total === 0) {
      return (
        <StatePanel
          type="empty"
          title="NOTHING LOGGED YET"
          message="MaRK IT at a campus place to start your index."
        />
      );
    }
    return locations.map((location) => (
      <LocationRow key={location.id} location={location} onPress={openLocation} />
    ));
  }

  return (
    <ScreenFrame
      headerStyle={styles.header}
      footer={<BottomNav active="scans" />}
      header={
        <>
          <BrandBar />
          <View style={styles.summary}>
            <View style={styles.column}>
              <Text style={styles.counterLabel}>MY SCANS</Text>
              <Text style={styles.counter}>{twoDigits(total)}</Text>
              <Text style={styles.label}>LOCATIONS LOGGED</Text>
            </View>
            <View style={styles.progress}>
              <Text style={styles.label}>CAMPUS INDEX</Text>
              <View style={styles.track} />
              <View style={[styles.fill, { width: progressWidth }]} />
              <Text style={styles.progressText}>
                {twoDigits(total)} / {CAMPUS_TOTAL} SCANNED
              </Text>
            </View>
          </View>
          <PressableScale style={styles.scanNearby} onPress={() => router.push("/camera")}>
            <Text style={styles.scanNearbyText}>SCAN NEARBY</Text>
            <Text style={styles.plus}>＋</Text>
          </PressableScale>
        </>
      }
    >
      <View style={styles.heading}>
        <Text style={styles.headingText}>RECENTLY SCANNED</Text>
        <Pressable onPress={() => router.replace("/collections")} hitSlop={12}>
          <Text style={styles.link}>COLLECTIONS  ›</Text>
        </Pressable>
      </View>
      {renderList()}
      <View style={styles.fieldNote}>
        <Text style={styles.fieldNoteLabel}>FIELD NOTE</Text>
        <Text style={styles.fieldNoteCopy}>MaRK IT at a place to add it to your campus index.</Text>
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 220,
    paddingTop: 16,
  },
  summary: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: 88,
  },
  column: {
    width: 145,
    gap: 2,
  },
  counterLabel: {
    ...labelText,
    color: Colors.pink,
  },
  counter: {
    ...Fonts.bold,
    fontSize: 30,
    color: Colors.white,
  },
  label: {
    ...labelText,
    color: Colors.lightText,
  },
  progress: {
    width: 145,
    gap: 6,
  },
  track: {
    height: 5,
    width: 142,
    borderRadius: 5,
    backgroundColor: Colors.header,
  },
  fill: {
    height: 5,
    borderRadius: 5,
    backgroundColor: Colors.accent,
  },
  progressText: {
    ...labelText,
    color: Colors.white,
  },
  scanNearby: {
    minHeight: 36,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    borderRadius: 16,
    backgroundColor: Colors.header,
  },
  scanNearbyText: {
    ...labelText,
    fontSize: 11,
    color: Colors.white,
  },
  plus: {
    ...Fonts.bold,
    fontSize: 18,
    color: Colors.pink,
  },
  heading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: 22,
  },
  headingText: {
    ...Fonts.semibold,
    fontSize: 12,
    color: Colors.text,
  },
  link: {
    ...labelText,
    color: Colors.primary,
  },
  fieldNote: {
    gap: 3,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  fieldNoteLabel: {
    ...labelText,
    color: Colors.primary,
  },
  fieldNoteCopy: {
    ...Fonts.regular,
    fontSize: 11,
    color: Colors.muted,
  },
});
