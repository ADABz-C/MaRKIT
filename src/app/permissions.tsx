import { useCameraPermissions } from "expo-camera";
import * as Location from "expo-location";
import { router } from "expo-router";
import { useEffect } from "react";
import { AppState, Linking, Platform, Pressable, StyleSheet, Text, View } from "react-native";

import CompactScreen from "@/components/CompactScreen";
import PressableScale from "@/components/PressableScale";
import { Colors, Fonts, labelText } from "@/constants/theme";
import { clearScanDraft } from "@/services/scanDraft";

export default function PermissionsScreen() {
  const [camera, requestCamera, getCamera] = useCameraPermissions();
  const [location, requestLocation, getLocation] = Location.useForegroundPermissions();

  // Check again after coming back from the Settings app.
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        getCamera();
        getLocation();
      }
    });
    return () => subscription.remove();
  }, [getCamera, getLocation]);

  async function openAccess(
    permission: { granted: boolean; canAskAgain: boolean } | null,
    request: () => Promise<unknown>,
  ) {
    if (permission && !permission.granted && permission.canAskAgain) {
      await request();
    } else if (Platform.OS !== "web") {
      await Linking.openSettings();
    }
  }

  function enterManually() {
    clearScanDraft();
    router.push({ pathname: "/add-location", params: { manual: "yes" } });
  }

  function renderStatus(granted?: boolean) {
    return <Text style={[styles.status, granted && styles.statusOn]}>{granted ? "ON" : "OFF"}</Text>;
  }

  return (
    <CompactScreen title="ACCESS REQUIRED" subtitle="TURN ON ACCESS OR USE AN ALTERNATIVE.">
      <Text style={styles.eyebrow}>DEVICE ACCESS</Text>
      <Text style={styles.intro}>A couple of things help your scans.</Text>

      <View style={styles.panel}>
        <View style={styles.panelTitle}>
          <Text style={styles.panelName}>CAMERA ACCESS</Text>
          {renderStatus(camera?.granted)}
        </View>
        <Text style={styles.copy}>
          Allow camera access to photograph a campus location. You can also choose an existing image.
        </Text>
        <PressableScale style={styles.cameraButton} onPress={() => openAccess(camera, requestCamera)}>
          <Text style={styles.buttonText}>OPEN SETTINGS</Text>
        </PressableScale>
      </View>

      <View style={styles.panel}>
        <View style={styles.panelTitle}>
          <Text style={styles.panelName}>LOCATION ACCESS</Text>
          {renderStatus(location?.granted)}
        </View>
        <Text style={styles.copy}>
          Location adds coordinates to each scan. Turn it on or enter a location manually.
        </Text>
        <View style={styles.locationActions}>
          <Pressable style={styles.locationButton} onPress={() => openAccess(location, requestLocation)}>
            <Text style={styles.buttonText}>OPEN SETTINGS</Text>
          </Pressable>
          <Pressable style={styles.locationButton} onPress={enterManually}>
            <Text style={styles.buttonText}>ENTER MANUALLY</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.footer}>DEVICE ACCESS CAN BE CHANGED IN SETTINGS AT ANY TIME.</Text>
    </CompactScreen>
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    ...labelText,
    color: Colors.primary,
  },
  intro: {
    ...Fonts.bold,
    fontSize: 19,
    color: Colors.text,
  },
  panel: {
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  panelTitle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  panelName: {
    ...Fonts.semibold,
    fontSize: 12,
    color: Colors.text,
  },
  status: {
    ...labelText,
    color: Colors.danger,
  },
  statusOn: {
    color: Colors.success,
  },
  copy: {
    ...Fonts.regular,
    fontSize: 11,
    color: Colors.muted,
  },
  cameraButton: {
    height: 32,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  locationActions: {
    height: 32,
    flexDirection: "row",
    justifyContent: "space-between",
    borderRadius: 14,
    backgroundColor: Colors.header,
  },
  locationButton: {
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  buttonText: {
    ...Fonts.semibold,
    fontSize: 10,
    color: Colors.white,
  },
  footer: {
    ...labelText,
    color: Colors.muted,
  },
});
