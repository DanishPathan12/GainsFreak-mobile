# GainsFreak Mobile

A mobile training journal for planning a weekly split, recording gym attendance and sets, and seeing the last weight and reps used for each exercise. It includes an editable body-composition profile and email one-time-code sign-in. The app connects to the separately maintained GainsFreak API.

## Getting started

1. Install Node.js 22 and npm, plus Expo Go on a phone or an Android/iOS simulator.
2. Run `npm install` in this directory.
3. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL` to the API's address. For a physical phone, use the computer's LAN IP and put both devices on the same network; for an Android emulator use `http://10.0.2.2:4000`. An iOS simulator can use `http://localhost:4000`.
4. Start the API separately, then run `npm start` here. Open the Expo QR code or launch a simulator. Use `npm run typecheck` to check types.

Select a weekday and tap **Edit plan** to enter a split name, day title, and exercises (one per line). **Log today's session** records attendance, with optional sets; you can reopen it to edit sets. The dashboard shows the most recent logged set for exercises with the same name. Profile measurements are optional and can be updated any time. Dates use the device's local calendar. The app stores the JWT in Expo SecureStore and does not provide medical advice or clinical monitoring.
