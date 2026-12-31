# JB Pop Up Crew - Prototype V2.1

A mobile-first, static demonstration of a seasonal catch-up app. No build tools, dependencies, backend accounts, API credentials, or installation required.

## Publish to GitHub Pages

1. Create a public GitHub repository named `jb-pop-up-crew` (or use an existing repository for this demo).
2. Extract the ZIP. Upload `index.html`, `README.md` and `.nojekyll` to the repository root (not inside a second folder). If using the web uploader, `index.html` alone is enough to run the prototype; `.nojekyll` is optional.
3. Commit the files to the `main` branch.
4. Open repository **Settings > Pages**. Under Build and deployment select **Deploy from a branch**, `main`, `/(root)`, then Save.
5. When published, open the link shown under Settings > Pages. The usual address is `https://YOUR-USERNAME.github.io/jb-pop-up-crew/`.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

GitHub Pages is public static hosting. Do not upload real customer data, private API keys or SMS provider credentials.

## Test the prototype

- Sign up with sample mobile `0491 570 008` and demo code `123456`. Use a fictional display name. Or choose Explore the demo without registering.
- On Today, select I'm keen too. Open the notification bell to see the matching-interest alert.
- In Planner, select a day and time and update your availability.
- In Crew, accept Sam's incoming request or enter sample mobile `0491 570 007` and simulate acceptance.
- Use Share invitation (native share sheet when supported) or Copy invitation link. Open the shared link in another browser or private window to see simulated onboarding. The invitation represents sample inviter Alex, not a real cross-device user relationship. Already registered demo sessions can accept the invite on Crew.
- In My profile, simulate a friend committing to go or arriving. Try checking in and out on Today.
- Community totals show aggregate sample numbers; My crew shows individual sample members.
- Reset demo data in My profile to restart. Preferences and plans are saved locally in the current browser only.

## Production integration (not included)

- Supabase: authentication, shared data, access-control policies, real invite tokens and approved friend connections.
- SMS provider supported by Supabase (e.g. Twilio): real SMS one-time codes, rate limits, abuse protection and account recovery.
- Web push: user opt-in, subscriptions and server-generated notifications.
- Location check: explicit permission and venue coordinates; background geofencing is not implemented.
- Event administration: real dates, opening times, venue and branding.

The demo sends no SMS or push alerts, verifies no real phone numbers, and has no cross-device database. It deliberately accepts only a fictional registration number; friend lookup is simulated without storing entered numbers. Do not enter personal information. Invitation tokens are non-authenticating demo strings and must not be used as production invite tokens. Local preferences are not security controls.

V2.1 validation: JavaScript syntax checked and existing V2 application logic preserved. Visual browser and actual mobile device testing have not been performed for V2.1. Hosting has not been performed.

## V2.1 branding

Brand-inspired styling based on the brewery website (https://jervisbaybrewing.co/) and branding case studies (https://www.studiofriday.com.au/project/destination-brewery-branding and https://yescreative.com.au/work/craft-beer-illustration-for-jervis-bay-brewing-co/). Proposed colours: navy #101E3C, bay blue #287FA8, sunshine #E7B546, bush green #347852, sand white #F8F5EC. These are not verified official brand codes. Fonts are locally available substitutes; no official logo or font files are embedded. All previous local demo features and the storage key are unchanged. To update an existing deployment, replace index.html in the same repository and commit.
