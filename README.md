# WanderWorld — Travel Recommendation Website

A responsive travel recommendation webpage built with HTML, CSS and JavaScript.

## Files
- `index.html` — page structure and navigation
- `style.css` — responsive styling
- `app.js` — Fetch API, keyword search, Clear button and dynamic results
- `data.json` — sample beach, temple and country recommendations
- `screenshots/` — AI-grading evidence screenshots

## Run locally
Open this folder in VS Code and use the Live Server extension. The Fetch API requires the page to be served over HTTP rather than opened as a `file://` URL.

## Publish with GitHub Pages
1. Create a **public** GitHub repository and upload all files in this folder.
2. Open repository **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then Save.
5. Wait for the deployment and copy the published URL shown in the Pages section.

## Search terms for evidence
- `beach` — beach recommendations
- `temple` — temple recommendations
- `country` — country recommendations

## Required code snippet
The Fetch API and dynamic search implementation is in `app.js`, in `loadDestinations()` and `searchRecommendations()`.
