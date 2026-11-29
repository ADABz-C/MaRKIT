import { useEffect, useState } from "react";

import { auth } from "@/firebase/firebaseConfig";
import { CampusLocation, subscribeToLocations } from "@/services/locationServices";

// Live list of the signed-in user's scans.
export function useLocations() {
  const [locations, setLocations] = useState<CampusLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const userId = auth.currentUser?.uid;

  useEffect(() => {
    if (!userId) return;

    return subscribeToLocations(
      userId,
      (items) => {
        setLocations(items);
        setLoading(false);
        setFailed(false);
      },
      (error) => {
        console.error("Error loading locations: ", error);
        setLoading(false);
        setFailed(true);
      },
    );
  }, [userId, attempt]);

  function retry() {
    setLoading(true);
    setFailed(false);
    setAttempt(attempt + 1);
  }

  return { locations, loading, failed, retry };
}
