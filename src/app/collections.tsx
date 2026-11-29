import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import BottomNav from "@/components/BottomNav";
import BrandBar from "@/components/BrandBar";
import CollectionTile from "@/components/CollectionTile";
import LocationRow from "@/components/LocationRow";
import ScreenFrame from "@/components/ScreenFrame";
import StatePanel from "@/components/StatePanel";
import { Colors, Fonts, labelText } from "@/constants/theme";
import { CAMPUS_TOTAL, CATEGORIES } from "@/helpers/categories";
import { confirmAction } from "@/helpers/confirm";
import { twoDigits } from "@/helpers/format";
import { selectionHaptic } from "@/helpers/haptics";
import { useLocations } from "@/hooks/useLocations";
import { logOut } from "@/services/authServices";
import type { CampusLocation } from "@/services/locationServices";

export default function CollectionsScreen() {
  const { locations, loading, failed, retry } = useLocations();
  const [tab, setTab] = useState("locations");
  const [category, setCategory] = useState(""); // the opened collection

  function countFor(name: string) {
    return locations.filter((location) => location.category === name).length;
  }

  function openLocation(location: CampusLocation) {
    selectionHaptic();
    router.push({ pathname: "/location/[id]", params: { id: location.id } });
  }

  function chooseTab(next: string) {
    selectionHaptic();
    setTab(next);
    setCategory("");
  }

  function handleSignOut() {
    confirmAction("Sign out?", "You can sign back in at any time.", "Sign Out", () => {
      logOut().catch((error) => console.error("Error signing out: ", error));
    });
  }

  function renderTab(value: string, label: string) {
    const selected = tab === value;
    return (
      <Pressable
        style={[styles.tab, selected && styles.tabSelected]}
        onPress={() => chooseTab(value)}
        accessibilityRole="tab"
        accessibilityState={{ selected }}
      >
        <Text style={styles.tabText}>{label}</Text>
      </Pressable>
    );
  }

  function renderRows(items: CampusLocation[]) {
    if (items.length === 0) {
      return (
        <StatePanel
          type="empty"
          title="NOTHING LOGGED YET"
          message="MaRK IT at a campus place to start your index."
        />
      );
    }
    return items.map((location) => (
      <LocationRow key={location.id} location={location} onPress={openLocation} />
    ));
  }

  function renderContent() {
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
    if (tab === "scans") {
      return renderRows(locations);
    }
    if (tab === "index") {
      return CATEGORIES.map((item) => {
        const count = Math.min(countFor(item.name), item.total);
        return (
          <View key={item.name} style={styles.indexRow}>
            <Text style={styles.footer}>
              {item.title}  {twoDigits(count)} / {twoDigits(item.total)}
            </Text>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${(count / item.total) * 100}%` }]} />
            </View>
          </View>
        );
      });
    }
    if (category) {
      return (
        <>
          <Pressable onPress={() => setCategory("")} hitSlop={12}>
            <Text style={styles.footer}>‹  ALL COLLECTIONS</Text>
          </Pressable>
          {renderRows(locations.filter((location) => location.category === category))}
        </>
      );
    }
    return CATEGORIES.map((item) => (
      <CollectionTile
        key={item.name}
        category={item.name}
        title={item.title}
        description={item.description}
        progress={`${item.progressLabel}  ${twoDigits(countFor(item.name))} / ${twoDigits(item.total)}`}
        onPress={() => {
          selectionHaptic();
          setCategory(item.name);
        }}
      />
    ));
  }

  return (
    <ScreenFrame
      headerStyle={styles.header}
      contentStyle={styles.content}
      footer={<BottomNav active="collections" />}
      header={
        <>
          <BrandBar />
          <Text style={styles.title}>PROGRESS / COLLECTIONS</Text>
          <View style={styles.tabs}>
            {renderTab("scans", "MY SCANS")}
            {renderTab("locations", "MaRK IT LOCATIONS")}
            {renderTab("index", "CAMPUS INDEX")}
          </View>
        </>
      }
    >
      <View style={styles.summary}>
        <View style={styles.summaryCopy}>
          <Text style={styles.summaryLabel}>CAMPUS LOCATIONS</Text>
          <Text style={styles.summaryCount}>
            {twoDigits(locations.length)} / {CAMPUS_TOTAL} SCANNED
          </Text>
        </View>
        <Image source={require("@/assets/figma/progress-dial.svg")} style={styles.dial} />
      </View>
      {renderContent()}
      <Text style={styles.footer}>SCAN A LOCATION TO ADD IT TO YOUR CAMPUS INDEX.</Text>
      {/* Not in the Figma design, but there needs to be a way to sign out. */}
      <Pressable style={styles.signOut} onPress={handleSignOut} hitSlop={8}>
        <Text style={styles.signOutText}>SIGN OUT</Text>
      </Pressable>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 9,
    paddingBottom: 12,
  },
  content: {
    backgroundColor: Colors.header,
  },
  title: {
    ...Fonts.semibold,
    fontSize: 16,
    letterSpacing: 0.5,
    color: Colors.white,
  },
  tabs: {
    flexDirection: "row",
    gap: 5,
  },
  tab: {
    flex: 1,
    minHeight: 27,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: Colors.darkBorder,
  },
  tabSelected: {
    borderColor: Colors.accent,
    backgroundColor: Colors.accent,
  },
  tabText: {
    ...Fonts.semibold,
    fontSize: 10,
    color: Colors.white,
    textAlign: "center",
  },
  summary: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryCopy: {
    gap: 4,
  },
  summaryLabel: {
    ...labelText,
    color: Colors.pink,
  },
  summaryCount: {
    ...Fonts.semibold,
    fontSize: 14,
    color: Colors.white,
  },
  dial: {
    width: 42,
    height: 42,
  },
  indexRow: {
    gap: 8,
    paddingVertical: 8,
  },
  track: {
    height: 5,
    borderRadius: 5,
    backgroundColor: Colors.darkBorder,
  },
  fill: {
    height: 5,
    borderRadius: 5,
    backgroundColor: Colors.accent,
  },
  footer: {
    ...labelText,
    color: Colors.lightText,
  },
  signOut: {
    alignSelf: "center",
    paddingVertical: 12,
  },
  signOutText: {
    ...labelText,
    color: Colors.pink,
  },
});
