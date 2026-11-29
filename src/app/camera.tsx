import { CameraView, useCameraPermissions } from "expo-camera";
import { Image } from "expo-image";
import * as Location from "expo-location";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ActionButton from "@/components/ActionButton";
import { goBack } from "@/components/BackRow";
import StatePanel from "@/components/StatePanel";
import { BRAND_NAME, Colors, Fonts, labelText } from "@/constants/theme";
import { formatCoordinates } from "@/helpers/format";
import { captureHaptic } from "@/helpers/haptics";
import { setScanDraft } from "@/services/scanDraft";

export default function CameraScreen() {
  const camera = useRef<CameraView>(null);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [ready, setReady] = useState(false);
  const [focused, setFocused] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState("");

  // Runs each time the screen is shown. The camera turns off when it is not.
  useFocusEffect(
    useCallback(() => {
      let active = true;
      setFocused(true);
      setScanning(false);

      async function setUpAccess() {
        try {
          const cameraAccess = await requestCameraPermission();
          const locationAccess = await Location.requestForegroundPermissionsAsync();
          if (!active) return;
          if (!cameraAccess.granted) {
            router.replace("/permissions");
            return;
          }
          if (locationAccess.granted) {
            const position = await Location.getCurrentPositionAsync({
              accuracy: Location.Accuracy.Balanced,
            });
            if (active) setCoords(position.coords);
          } else {
            setCoords(null);
          }
        } catch (error) {
          console.log("Could not read the camera or location: ", error);
        }
      }
      setUpAccess();

      return () => {
        active = false;
        setFocused(false);
        setReady(false);
      };
    }, [requestCameraPermission]),
  );

  async function handleScan() {
    if (!camera.current || !ready) return;
    captureHaptic();
    setError("");
    setScanning(true);
    try {
      const photo = await camera.current.takePictureAsync({ quality: 0.7 });
      setScanDraft({
        photoUri: photo.uri,
        latitude: coords?.latitude ?? null,
        longitude: coords?.longitude ?? null,
      });
      router.push("/add-location");
    } catch (error) {
      console.error("Error taking photo: ", error);
      setError("The photo could not be taken.");
      setScanning(false);
    }
  }

  const granted = cameraPermission?.granted === true;

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.topBar}>
        <View style={styles.brandRow}>
          <View style={styles.lockup}>
            <Image source={require("@/assets/figma/scanner-mark.svg")} style={styles.mark} />
            <Text style={styles.title}>{BRAND_NAME} SCANNER</Text>
          </View>
          <Pressable onPress={() => router.push("/permissions")} hitSlop={12}>
            <Text style={[styles.status, !coords && styles.statusOff]}>{coords ? "GPS ON" : "GPS OFF"}</Text>
          </Pressable>
        </View>
        <Text style={styles.instruction}>POINT AT A CAMPUS PLACE OR SERVICE</Text>
      </View>

      <View style={styles.viewport}>
        <View style={styles.frame}>
          {granted && focused ? (
            <CameraView
              ref={camera}
              style={StyleSheet.absoluteFill}
              facing="back"
              onCameraReady={() => setReady(true)}
              onMountError={() => setError("The camera is not available on this device.")}
            />
          ) : (
            <Image source={require("@/assets/figma/camera-scene.svg")} style={styles.scene} />
          )}
          <Image source={require("@/assets/figma/focus-brackets.svg")} style={styles.brackets} />
        </View>
        <Text style={styles.ready}>{ready ? "READY TO SCAN" : "STARTING CAMERA..."}</Text>
        <Text style={styles.hint}>Center the location inside the frame.</Text>
      </View>

      <View style={styles.controls}>
        <View style={styles.gpsRow}>
          <View style={styles.gps}>
            <Image source={require("@/assets/figma/gps-pin.svg")} style={styles.pin} />
            <Text style={styles.coordinates}>
              {formatCoordinates(coords?.latitude ?? null, coords?.longitude ?? null)}
            </Text>
          </View>
          {ready && <Text style={styles.status}>FRAME ACTIVE</Text>}
        </View>
        {scanning && (
          <StatePanel
            type="loading"
            title="READING LOCATION..."
            message="Keep the frame steady while MaRK IT saves your scan."
          />
        )}
        {error !== "" && (
          <StatePanel type="error" title="SCAN FAILED" message={error} onRetry={() => setError("")} />
        )}
        <ActionButton title="SCAN NOW" onPress={handleScan} disabled={!ready || scanning} />
        <Pressable style={styles.back} onPress={goBack} hitSlop={12}>
          <Text style={styles.backText}>BACK  ×</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.header,
  },
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 13,
    paddingBottom: 10,
    gap: 7,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  lockup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  mark: {
    width: 22,
    height: 22,
  },
  title: {
    ...Fonts.semibold,
    fontSize: 12,
    letterSpacing: 0.6,
    color: Colors.white,
  },
  status: {
    ...labelText,
    color: Colors.success,
  },
  statusOff: {
    color: Colors.pink,
  },
  instruction: {
    ...labelText,
    color: Colors.lightText,
  },
  viewport: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
    backgroundColor: Colors.camera,
  },
  frame: {
    flex: 1,
    maxHeight: 404,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.darkBorder,
    backgroundColor: Colors.cameraFrame,
  },
  scene: {
    width: "84%",
    aspectRatio: 294 / 200,
  },
  brackets: {
    position: "absolute",
    width: 34,
    height: 24,
  },
  ready: {
    ...labelText,
    fontSize: 11,
    color: Colors.pink,
  },
  hint: {
    ...Fonts.regular,
    fontSize: 11,
    color: Colors.lightText,
  },
  controls: {
    paddingHorizontal: 22,
    paddingTop: 13,
    paddingBottom: 12,
    gap: 10,
  },
  gpsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  gps: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  pin: {
    width: 15,
    height: 15,
  },
  coordinates: {
    ...Fonts.regular,
    fontSize: 10,
    color: Colors.lightText,
  },
  back: {
    alignSelf: "center",
    paddingVertical: 4,
  },
  backText: {
    ...labelText,
    color: Colors.lightText,
  },
});
