// "name" is the value stored in Firestore, "title" is what the app shows.
// "total" is how many places of each kind are in the campus index (25 in all).
export const CATEGORIES = [
  {
    name: "Landmark",
    title: "LaNDMARKS",
    description: "Campus icons and notable places",
    progressLabel: "LaNDMARKS SCANNED",
    total: 12,
  },
  {
    name: "Study Spot",
    title: "STuDY SPOTS",
    description: "Libraries, lounges and quiet corners",
    progressLabel: "STuDY SPOTS SCANNED",
    total: 8,
  },
  {
    name: "Student Service",
    title: "STUDeNT SERVICES",
    description: "Useful services around campus",
    progressLabel: "STUDeNT SERVICES SCANNED",
    total: 5,
  },
];

export const CAMPUS_TOTAL = 25;

export function getCategoryLabel(name: string): string {
  const category = CATEGORIES.find((item) => item.name === name);
  return category ? category.title : name;
}
