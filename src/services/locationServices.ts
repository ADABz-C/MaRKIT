import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";

import { auth, db } from "@/firebase/firebaseConfig";

export type LocationInput = {
  name: string;
  category: string;
  notes: string;
  photoName: string; // file name of the photo saved on this device
  latitude: number | null;
  longitude: number | null;
};

export type CampusLocation = LocationInput & {
  id: string;
  createdAt: Date;
};

const locationsCollection = collection(db, "locations");

// Firestore waits for the server, so stop waiting if there is no connection.
function withTimeout(promise: Promise<void>): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Request timed out.")), 12000);
    promise.then(resolve, reject).finally(() => clearTimeout(timer));
  });
}

// Making the id first means "Try again" overwrites instead of adding a copy.
export function newLocationId(): string {
  return doc(locationsCollection).id;
}

export async function createLocation(id: string, data: LocationInput) {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("You must be signed in.");
  }
  await withTimeout(
    setDoc(doc(db, "locations", id), {
      ...data,
      userId: user.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }),
  );
}

export async function updateLocation(id: string, data: LocationInput) {
  await withTimeout(
    updateDoc(doc(db, "locations", id), {
      ...data,
      updatedAt: serverTimestamp(),
    }),
  );
}

export async function deleteLocation(id: string) {
  await withTimeout(deleteDoc(doc(db, "locations", id)));
}

export function subscribeToLocations(
  userId: string,
  callback: (locations: CampusLocation[]) => void,
  onError: (error: Error) => void,
) {
  const q = query(locationsCollection, where("userId", "==", userId));
  return onSnapshot(
    q,
    (snapshot) => {
      const locations: CampusLocation[] = snapshot.docs.map((document) => {
        const data = document.data({ serverTimestamps: "estimate" });
        return {
          id: document.id,
          name: data.name ?? "",
          category: data.category ?? "",
          notes: data.notes ?? "",
          photoName: data.photoName ?? "",
          latitude: data.latitude ?? null,
          longitude: data.longitude ?? null,
          createdAt: data.createdAt?.toDate() ?? new Date(),
        };
      });
      // Newest first. Sorting here avoids needing a Firestore index.
      locations.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      callback(locations);
    },
    onError,
  );
}
