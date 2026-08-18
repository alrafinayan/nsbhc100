# নামোশংকরবাটি উচ্চ বিদ্যালয় — ১০০ বছর পূর্তি উৎসব (Flutter Mobile App)

Official Cross-Platform Mobile Application for the 100th Anniversary Celebration of Namoshankarbati High School.

---

## 🌟 Key Architecture & Highlights

1. **Same Host & Database**: Connected to the exact same Next.js backend and shared database (Neon PostgreSQL / Prisma / Supabase).
2. **Zero Data Duplication**:
   - Registering from this App or Website creates one canonical registration record.
   - If an attendee already registered from the web, entering their mobile number in the App retrieves their existing E-Pass without creating duplicate rows.
3. **Fully Real-Time Live Data**:
   - Listens to the Server-Sent Events (SSE) stream (`/api/realtime/stream`) and live cloud polling.
   - Live Registration Counters, Check-In Stats, and Memory Wall submissions update dynamically without manual reload.
4. **Offline E-Pass Wallet**:
   - Passes are securely cached in local device storage (`SharedPreferences`) so attendees can present their QR Code at the festival gate even with zero cellular signal.
5. **Gate Pass QR Scanner**:
   - Real-time camera scanner to verify attendee passes and log check-ins.

---

## 🚀 How to Run the Mobile App

### 1. Requirements
- Flutter SDK (3.0.0+)
- Android Studio / VS Code / Xcode (for iOS)

### 2. Start the Backend Server (if running locally)
In the root directory:
```bash
npm run dev
```
By default, the server runs on `http://localhost:3000`.

### 3. Run Flutter App
```bash
cd mobile_app
flutter pub get
flutter run
```

### 4. Running on Android Emulator vs Real Device
- **Android Emulator**: Uses `http://10.0.2.2:3000` automatically to talk to your computer's `localhost:3000`.
- **Physical Phone**: Connect phone to the same Wi-Fi as your PC and open **Settings (⚙️)** in the app to set the URL to `http://<YOUR_PC_IP>:3000` (e.g. `http://192.168.1.100:3000`) or your live deployed cloud URL!
