# JB Pop Up Crew V4.1 - private tester release

## Deploy
- V4.1 builds on the V4.0 website ZIP and the already-applied V4 database migration. **No new SQL or Supabase configuration is required for this release.** Do not rerun the database scripts.
- Extract this ZIP and upload all files to the existing GitHub Pages repository root on the main branch, replacing the previous versions. Commit and confirm Pages deployment succeeds. Keep `.nojekyll` in the repository. Do not upload the ZIP itself as the website.
- Open https://ilikechips75.github.io/jb-pop-up-crew/ and confirm the top version badge says V4.1 TEST or V4.1 LIVE TEST. For the demo use https://ilikechips75.github.io/jb-pop-up-crew/?demo=true (DEMO V4.1). Close/reopen the installed app or refresh if needed. No reinstall should normally be needed. The worker is network-only and never caches private data.
- The same fictional test accounts, stored session key, database, existing plans and accepted crew connections are retained. Keep the fixed test OTPs private and use fictional data only. No secrets or OTPs are embedded in this ZIP. No real SMS registration.

## Changes
- One home screen with a crew summary, personal plan, daily programme and tomorrow preview. The crew names, time compatibility and optional preferences expand on demand. Removed duplicate attendance actions and the standalone time suggestion card. Active suggestions are inside the crew summary.
- Keen/Going and period choices save on tap; exact times use a Save preferred time action to avoid storing a partially edited native time field. Use the same time field to suggest a time without committing. Agreeing to a suggestion updates the preferred exact time if already Keen/Going, but never changes attendance status. Flexible responses do not overwrite preferences. The existing vote policies limit which responses each user can see.
- Check-in/out and heading-down actions remain contextual. Notification setup is under Me (also accessible on the signed-out welcome screen); preferences are collapsed. Demo simulation tools are in My profile, and demo data remains local and fictional.
- Session restore uses the existing Supabase storage key and auto-refresh, checks for near expiry on reopening/foreground, and retries an expired JWT read once. Temporary connection failures no longer deliberately sign the user out. Genuine expired/revoked sessions still require verification. These changes are not a verified fix for the specific iPhone error.
- Foreground polling remains approximately five seconds. A plan action can wait for a pending poll rather than asking for another tap. Editing time fields pauses polling until saved or closed.

## Two-phone regression test
1. Confirm both devices show V4.1. If already signed in, confirm the correct existing accounts and crew connection remain. On Sarah's iPhone, close/reopen the installed app and check the session is retained. Repeat after an hour or more. If verification fails, record the exact error and check the test OTP validity in Supabase.
2. Dave taps Keen; Sarah should see Dave under the expandable crew list, then vice versa. Confirm neither status nor count is duplicated.
3. Open preferred time, select Afternoon, then choose a specific time and save. Suggest that time using the same field. On the other phone, respond Sounds good; verify attendance remains unchanged and, if already keen/going, the preference is updated. Also test suggesting a time with no attendance status.
4. Verify heading down, check-in/out, pick days, bulk plans, tomorrow, and existing crew requests/removal. Confirm plans/check-ins disappear for a removed connection. Reconnect only if desired. Public programme must not show private names. Demo changes must not change live counts.
5. Me > Install / test phone notifications > Send a real test notification. Test on both installed devices. iOS needs home-screen installation and permission. Remote crew alerts are still NOT connected.

## Verification and limitations
JavaScript syntax and mocked render/vote checks performed for the live and demo code. Not tested in a real browser or against live Supabase during packaging. Session recovery, phone layout, notification regression and access control require two-device verification. Remote push, VAPID subscription/server functions, real SMS and geofencing are excluded from this website-only release. A separate backend rollout is needed for remote push; notification settings do not yet deliver alerts. Existing V4 restrictions (two fictional testers, approved crew only, no public live aggregate counts) remain. Existing database policies were not changed or certified. Keep V4.0 ZIP as rollback.
