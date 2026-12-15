# Putting London live on the App Store

You don't need a Mac: Codemagic builds the app on its cloud Macs. Its free plan should be enough for a small app like this.

What it costs: the Apple Developer Program, £79 a year. Everything else here is free.

## 1. Join the Apple Developer Program (1–2 days)

1. Go to developer.apple.com/programs and enrol as an individual with your Apple ID (it needs two-factor authentication).
2. Pay the £79. Apple usually approves within 48 hours.

## 2. Register the app with Apple

1. In developer.apple.com → Certificates, Identifiers & Profiles → Identifiers, add an App ID with the bundle ID `com.londonlive.arrivals`.
   If Apple says it's taken, choose another (e.g. `com.yourname.londonlive`) and put the same text in `capacitor.config.json` (appId) and `codemagic.yaml` (bundle_identifier).
2. In appstoreconnect.apple.com → Apps → +, create a new iOS app with that bundle ID. Name: "London live" (if taken, try "London Live Arrivals"; don't use "TfL" in the name).
3. Open the app's App Information page and copy its **Apple ID** (a number like 6740000000). Put it in `codemagic.yaml` as `APP_STORE_APPLE_ID`.

## 3. Make an App Store Connect key for Codemagic

App Store Connect → Users and Access → Integrations → App Store Connect API → Generate API Key, access **App Manager**. Download the .p8 file (you can only download it once) and note the Issuer ID and Key ID.

## 4. Put the project on GitHub

Create a free GitHub account and a **private** repository, then upload everything in this folder (the `.gitignore` leaves out build files).

## 5. Build in Codemagic

1. Sign up at codemagic.io with your GitHub account and add the repository.
2. Team settings → Integrations → Developer Portal → Connect, upload the .p8 key with its Issuer ID and Key ID, and name it exactly **App Store key**.
3. Team settings → Code signing identities: generate an iOS distribution certificate, then fetch an App Store provisioning profile for your bundle ID.
4. Start a build of the "London live for iPhone" workflow. About 15 minutes later it appears in TestFlight.

## 6. Try it on your iPhone

Install **TestFlight** from the App Store, accept the invite App Store Connect sends you, and install London live. Check the 🔔 alerts and **Near me**.

## 7. Submit for review

In App Store Connect, fill in:

- **Screenshots**: at least 3 iPhone screenshots at 1320 × 2868 (take them in TestFlight on a large iPhone, or ask Claude to make them).
- **Description**, keywords, category **Navigation** or **Travel**, support URL.
- **Privacy policy URL**: publish `privacy.html` (for example with GitHub Pages: repository → Settings → Pages) and paste its address.
- **App privacy**: choose "Data not collected".
- **Review notes**: "Live London transport times from TfL open data. Tap a line, then a station, to see arrivals; tap the bell to get a notification before a bus or train arrives. National Rail departures need the user's own free Rail Data Marketplace key and are optional."

Then press **Submit for Review**. Review usually takes 1–3 days.

## If Apple rejects it

The most common reason for apps like this is "4.2 Minimum functionality" (too much like a website). The arrival alerts are there to help with that. If it still happens, reply in App Store Connect explaining the native alerts and location features, or ask Claude to add more phone features (widgets, favourites on the lock screen).

# Putting London live on Google Play

What it costs: a Google Play developer account, US$25 once. Codemagic builds the Android app too (workflow "London live for Android").

## A. Create the developer account (a few days)

Go to play.google.com/console, sign up as an **individual**, pay the $25 and complete identity verification. Google also checks that you have an Android phone.

**Important rule for new personal accounts:** before the app can be public, Google requires a **closed test with at least 12 testers who stay opted in for 14 days in a row**. Line up 12 friends or family with Android phones (they install it from a Play link). After the 14 days you apply for production access in Play Console.

## B. Make an upload key (once, keep it safe forever)

You need a keystore file (the key that proves updates come from you). Create one with Android Studio (Build → Generate Signed Bundle → Create new), or ask Claude to make one on this PC. Then in Codemagic → Team settings → Code signing identities → Android keystores, upload it with the reference name **upload_key**. Download a copy and store it somewhere safe, with its passwords. If you lose it you have to ask Google to reset it. Never put it on GitHub (the `.gitignore` already blocks keystore files).

## C. First build and first upload (by hand)

1. In Play Console, create the app: name "London live", app, free.
2. Run the "London live for Android" build in Codemagic. It fails at the publishing step the first time; that's expected. Download the **.aab** file from the build's artifacts.
3. In Play Console → Testing → Closed testing, create a track, upload the .aab, add your 12 testers' email addresses and roll it out. Google only lets the first build be uploaded by hand.

## D. Let Codemagic upload later builds

1. In Google Cloud Console, create a service account and a JSON key. In Play Console → Users and permissions, invite that service account's email with release permissions.
2. In Codemagic → Environment variables, make a group called **google_play** with a variable `GCLOUD_SERVICE_ACCOUNT_CREDENTIALS` containing the JSON (marked Secure).
3. Later builds then go to the internal track as drafts automatically.

## E. Store listing

In Play Console → Main store listing:

- **App icon**: `icon-512.png`.
- **Feature graphic**: `screenshots/play/feature-graphic.png` (1024 × 500).
- **Phone screenshots**: the four files in `screenshots/play/` (1080 × 1920). The iPhone ones are too tall for Google.
- **Short description** (80 characters max): "Live London bus, Tube, Overground and train times, with arrival alerts."
- **Privacy policy URL**: the same `privacy.html` address as for Apple.
- **Data safety**: no data collected or shared. Location is used only on the device to find nearby stops.
- **Content rating** questionnaire: a utility with no user content, which gives the rating "Everyone".

## Updating the app later

Change the files, upload them to GitHub, and start another Codemagic build for iPhone and/or Android. Then submit the new build in App Store Connect and Play Console.
