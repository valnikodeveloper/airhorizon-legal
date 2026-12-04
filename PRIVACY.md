# Privacy Policy for AirHorizon

Last updated: December 4, 2026

This policy explains how Valerii Nikolaev (the developer) handles information in AirHorizon for iPhone and iPad. You can use AirHorizon without an account. We do not sell personal information or display third-party ads. Online maps, purchases and optional analytics each use different data, as described below.

## Instruments and external telemetry

AirHorizon processes motion, compass, barometer and permitted location readings on your device. Depending on the feature, these can include position, course, speed, altitude, accuracy and vertical speed. When External Source is enabled, the app can receive UDP telemetry over a Wi-Fi or wired network. This can include a simulated aircraft’s position, attitude, instrument readings and flight-director commands. AirHorizon uses the selected inputs to draw the instruments and Synthetic Vision, estimate terrain clearance and play optional alerts.

AirHorizon does not send the raw sensor or simulator stream to the developer or to Firebase. Online map requests can reveal the area being viewed, as explained below. You can manage Location, Motion & Fitness and Local Network permissions in system Settings. Turning off a permission may limit the features that need it.

## Variometer and background operation

When the variometer and its sound are enabled, AirHorizon may continue processing measurements or external telemetry while the screen is locked or another app is open. With location permission, background location updates may continue even when barometric or external input is selected. The variometer uses temporary measurement buffers and generates its tones on-device. It does not use the microphone or save an audio recording or flight track. Turn off variometer sound or the variometer itself to stop this background operation.

## Synthetic Vision, search and offline maps

As you view terrain or download a saved area, AirHorizon may request tiles for the displayed or selected area, including around your device or a simulated aircraft. Tile identifiers reveal the geographic area. The host you connect to also receives your IP address. Depending on the data, requests go to the AirHorizon map service or directly to a source such as OpenFreeMap, AWS, Terrascope or GitHub. For data sources and credits, see [Map Data Credits](map-data-credits.html).

The offline area picker displays an Apple Maps basemap. For city search, the AirHorizon map service receives the text you enter and searches its own copy of the GeoNames index. To suggest a name for an area, the service receives the selected center coordinates, which can be your device’s location. Our map service does not record these search terms or coordinates in its application logs. Choosing **Search Apple Maps** sends the search text and displayed region to Apple. In configurations that use Apple for city lookup, the app also uses Apple services for city search and reverse geocoding. See [Apple Maps & Privacy](https://www.apple.com/legal/privacy/data/en/apple-maps/).

Our map service uses Cloudflare to receive connections and Apple App Attest to verify installations. For access control and abuse prevention, we store verification key identifiers and public keys, attestation receipts, verification counters, short-lived session records and usage quotas. IP-based quotas use a keyed hash of the address. We expire temporary sessions and quota records and retain registration and verification records to validate later requests.

Your device caches streamed data and stores the areas you save until you delete them in Offline Terrain. The app marks saved map packages for exclusion from device backups. **Use Downloaded Terrain Only** restricts the terrain display to saved coverage. The city picker keeps up to three recently selected GeoNames cities on-device and lets you clear them. Map features operate independently of analytics consent.

## Optional analytics and Apple Ads attribution

You can use the app with analytics off. AirHorizon enables Google Firebase Analytics and checks Apple Ads attribution only when you enable **both App Usage and Apple Ads Attribution**. You can change either choice in Settings → Analytics. Turning either one off stops optional analytics reporting by AirHorizon and clears the attribution result saved on your device. The app discards usage events while collection is off.

With both choices on, we use Firebase to understand feature use, performance, settings and purchases. For example, AirHorizon can report a map download outcome, a terrain indicator or voice-alert setting, how someone responds to the terrain warning prompt, or whether the app recognized a Condor or X-Plane packet format. The reports exclude GPS coordinates, routes, search text, area names, live readings, raw packets and local-network addresses.

Firebase Analytics can process app and session events, purchase events, app and OS versions, device information, an approximate region derived from the connection, and a pseudonymous analytics identifier. AirHorizon does not set an account ID for analytics or enable advertising storage, ad personalization or cross-app tracking. Turning off analytics does not delete events already reported. Retention of those events depends on the settings of our analytics property. See [Firebase privacy information](https://firebase.google.com/support/privacy) and [Google Privacy Policy](https://policies.google.com/privacy).

To measure which Apple Ads lead to downloads and purchases, AirHorizon sends an AdServices token to Apple and reports the attribution result to Firebase. It may include campaign, ad group and keyword IDs and the download type. With your consent, AirHorizon can also report a qualifying product purchase verified by StoreKit, including whether it occurred before or after you enabled analytics. See [Apple Advertising & Privacy](https://www.apple.com/legal/privacy/data/en/apple-advertising/).

## Purchases and subscription notifications

AirHorizon uses Apple StoreKit to check purchase entitlements and unlock paid features. The developer does not receive your full payment card details. Separately from optional analytics, our server can receive App Store Server Notifications for purchases, trials, renewals, cancellations, expirations, billing issues and refunds.

We process these notifications through a Cloudflare Worker and forward a summary through a bot to the developer’s private Telegram chat to monitor purchases and subscriptions. The summary can include the event type, product, price, currency, storefront country, dates, app build, Family Sharing status and a shortened transaction identifier. We use these summaries for as long as needed to monitor purchase activity and investigate billing issues. For the services involved, see the privacy policies of [Apple](https://www.apple.com/legal/privacy/), [Cloudflare](https://www.cloudflare.com/privacypolicy/) and [Telegram](https://telegram.org/privacy).

## Blog comments

If you leave a comment on the AirHorizon blog, Hakanai Connect stores the name you enter, your comment, the article address and the submission time. Your name and comment are public when published. You can optionally provide an email address for reply notifications. Moderators can see that address. The service also handles browser information and a hash of your IP address to help prevent abuse. [Hakanai Connect privacy information](https://connect.hakanai.io/docs/account/privacy).

## Other storage, support and privacy requests

AirHorizon stores instrument settings, calibration, units, sound preferences and analytics choices on your device. Some settings may be included in backups depending on your system configuration. If you contact the developer, we use the contact details and information you choose to share to respond and follow up. When you open our website or a support or documentation link, the host receives your web request. Our website uses [GitHub Pages](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). We require third parties with whom we share app user data to protect it at least to the standard described in this policy. External services describe their own handling and retention of data in their privacy policies and may process data outside your country.

For questions or to request access, correction or deletion of information the developer holds about you, email Valerii Nikolaev at [valnikodeveloper@gmail.com](mailto:valnikodeveloper@gmail.com). We may need information to verify a request or identify a record. Some pseudonymous records cannot be linked to a person using the information we hold.

## Children and policy updates

AirHorizon is not directed to children under 13. We do not knowingly collect personal information from children under 13. We will post revisions to this policy here and update the date above.
