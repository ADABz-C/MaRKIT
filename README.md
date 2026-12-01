# MaRK IT (buckMe)

Mobile app for scanning and collecting campus locations. Built with Expo (SDK 58), Expo Router and Firebase.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and add your Firebase web app keys.
3. In the Firebase console, turn on **Authentication > Email/Password** and create a **Cloud Firestore** database.
4. Add the rules in `firestore.rules` (merge them if the project already has rules).
5. `npx expo start`

Photos are saved only on the device. Firestore stores the photo's file name, not the image.

## AI Usage and Contributions

  The initial styling and code implementation of my design was done by Chidi Adabanya (repo owner).

  UI tweaks and new feature implementations were done with the use of Claude.
  
  Pull request monitoring and issue resolution were managed by GitHub Copilot
