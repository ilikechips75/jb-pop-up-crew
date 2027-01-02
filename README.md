# JB Pop Up Crew V3.3 — GitHub Pages

This is the V3.2 interactive demo plus installable web app support and a **real, device-local** notification test. Crew data, registration and inter-user notifications are still simulated. Do not enter real personal details yet.

## Deploy
1. Extract the ZIP. Upload every file into the same GitHub Pages publishing folder as your existing `index.html` (usually the root of `main`). Replace `index.html`. Do not upload only the ZIP or put its contents inside an extra folder.
2. Commit. Under Settings > Pages, check your publishing source and enable Enforce HTTPS. Open the published HTTPS URL after the deployment completes.
3. Verify the page footer displays Prototype V3.3 (in the interactive demo). Refresh if necessary.

## Phone test
- Android: open the HTTPS site in Chrome. Use the browser menu > Install app or Add to Home screen, if offered. Launch from the icon. Installation is optional for notifications in compatible Android browsers.
- iPhone/iPad: iOS/iPadOS 16.4 or later, open the HTTPS site in Safari, Share > Add to Home Screen, launch the new icon.
- On the public welcome screen select Install app / test phone notifications. Alternatively, Explore the interactive demo > My profile > Set up phone notifications.
- Check Secure connection and Service worker (Active). Enable phone notifications and approve the OS/browser prompt. Tap Send a real test notification. Check your notification shade, then tap the alert. It should return to the app and show a success message. OS notification settings, Focus/Do Not Disturb, and browser support may affect display.
- Test the alert again, then return to your home screen or lock your phone to check the existing notification. This is **not** a remote delivery test; it is created when you press the button. No SMS, push subscription, VAPID key or Supabase account is used.
- If blocked, check site permissions and phone notification settings. If the worker remains unavailable, verify all files are in the same published directory and open the HTTPS URL directly in a supported browser (not an embedded viewer).

The worker is scoped to the app directory and does not cache pages or personal information. Offline app use is not a V3.3 feature. Local demo data is retained on the same browser/origin where supported; moving to a new origin or installed app may use different storage.

## Prepare Supabase next (no connection in this release)
Create an account at https://supabase.com/dashboard and a development project, e.g. `jb-pop-up-crew-dev`. Select a Sydney/Australia region if available and suitable, and retain the database password privately. A free project is adequate for early development subject to plan limits. Use the project Connect dialog to retrieve the Project URL and publishable key (`sb_publishable_...`). These are public client configuration, not privileged credentials. Do not share your database password, secret/service-role key, personal access token, Twilio credentials or VAPID private key; do not put them in GitHub Pages.

Next implementation: design and test row-level security policies for profiles, accepted connections, daily plans, time suggestions, check-ins and notifications; connect authentication; verify with separate test accounts. Configure real SMS verification with Twilio only after auth and abuse controls are ready. Then add Web Push subscriptions and server-side delivery, with VAPID private key in backend secrets. This release does not create tables or connect to Supabase.

References: https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https ; https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/showNotification ; https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/ ; https://supabase.com/docs/guides/getting-started/api-keys
