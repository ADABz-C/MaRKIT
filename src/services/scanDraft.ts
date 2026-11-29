// Holds the captured scan while moving from the camera to the review screen.
export type ScanDraft = {
  photoUri: string | null;
  latitude: number | null;
  longitude: number | null;
};

const emptyDraft: ScanDraft = { photoUri: null, latitude: null, longitude: null };
let draft: ScanDraft = emptyDraft;

export function setScanDraft(next: ScanDraft) {
  draft = next;
}

export function getScanDraft(): ScanDraft {
  return draft;
}

export function clearScanDraft() {
  draft = emptyDraft;
}
