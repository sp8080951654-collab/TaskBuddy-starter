TaskBuddy - Starter Website (Free Rewards / Campaign Style)

What's included:
- index.html         : Landing page (Unlock FOKAT CASH style)
- offers.html        : Offers listing (place OGAds/locker links here)
- dashboard.html     : Simple user dashboard (requires Firebase)
- css/style.css      : Basic styles
- js/app.js          : Main front-end logic (placeholder Firebase integration)
- js/firebase-config.js : Placeholder for your Firebase config (REPLACE with real values)
- admin.html         : Simple admin panel placeholder
- assets/logo.svg    : Simple SVG logo you can use

Next steps:
1) Sign into Firebase Console and create a new web app. Enable Authentication (Email) and Firestore.
2) Open js/firebase-config.js and replace the firebaseConfig object with your project's config.
3) Upload the site folder to a static host (Netlify, Vercel, or GitHub Pages) or open index.html locally.
4) For OGAds locker links, replace the hrefs in offers.html with your generated locker URLs.
5) For referral tracking, use the ?ref=USERNAME query param; the app.js reads it on signup.

Helpful commands (if you have Python locally):
- To view files: unzip TaskBuddy_starter.zip
- To serve locally: python3 -m http.server 8000 (then open http://localhost:8000)

If you want, I can customize the UI colors, generate a polished logo set, or add Firebase function examples for postback handling.
