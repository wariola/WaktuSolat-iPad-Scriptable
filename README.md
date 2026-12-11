# Waktu Solat — iPadOS Scriptable Widget (Standalone)

Standalone **iPadOS / iOS** Home Screen & Lock Screen widget written for the free **Scriptable** app — separate from the Android (`PrayerTimesWidget`) codebase.

## Features
- **All 10 Color Themes** (automatic Light/Dark mode):
  1. `Dinamik (Material You)`
  2. `Manchester United`
  3. `Liquid Glass`
  4. `Auni Izzah` (*Wardah Edition*)
  5. `Kedah FC` (Default)
  6. `Umar Pasha` (Nothing-inspired pure `#000000` / `#FFFFFF` monochrome, `#D71921` red indicator dot, dot-matrix clock, and monospace typography)
  7. `Chelsea`
  8. `Borussia Dortmund`
  9. `AS Roma`
  10. `Manchester City`
- **All iPad Widget Sizes**: Small (`2×2`), Medium (`4×2`), Large (`4×4`), Extra Large (`8×4` 2-pane iPad dashboard), plus Lock Screen (`accessoryRectangular` & `accessoryInline`).
- **Offline Prayer Engine**: JAKIM (with Malaysia offsets), MUIS Singapore, MWL, ISNA, Makkah, Egypt, Karachi, Diyanet, plus Hijri (Umm al-Qura) date.
- **Native 5-Prayer Notifications**: Schedules today's & tomorrow's 5 obligatory prayer reminders with default notification sound (optional toggle in settings).

## iPad Setup (3 Steps)
1. Install **Scriptable** from the iPad App Store (free).
2. Download `WaktuSolat.js` from Google Drive (`AG_App1`) and copy/move it into **Files app → iCloud Drive → Scriptable** (so it appears inside Scriptable as `WaktuSolat`).
3. Open **Scriptable**, tap **WaktuSolat**, pick your **Location**, **Theme** (e.g. `Umar Pasha`, `Auni Izzah`, `Kedah FC`), and optionally enable **Notifikasi 5 Waktu**.

## Adding the Widget on iPad Home Screen
1. Long-press anywhere on the iPad Home Screen → tap **Edit → Add Widget → Scriptable**.
2. Choose Small, Medium, Large, or **Extra Large** → tap **Add Widget**.
3. Long-press the widget → **Edit Widget**:
   - **Script**: `WaktuSolat`
   - **When Interacting**: `Run Script` (opens settings menu)
   - **Parameter** *(optional)*: leave blank to use your saved theme, or enter a theme key like `umar_pasha`, `auni_izzah`, `crimson_noir`, `glass`, or `emerald` to pin different themes on multiple widgets at once.
