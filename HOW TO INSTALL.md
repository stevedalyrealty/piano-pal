# Putting Piano Pal on your phones and tablets

Piano Pal is a web app. Open it from its link, then install it on each device.
Phones and tablets only allow the microphone on a secure (https) website, which the GitHub link is.

## 1. Open the link

Piano Pal is online at **https://stevedalyrealty.github.io/piano-pal/**
It's hosted free on GitHub Pages from https://github.com/stevedalyrealty/piano-pal.

To update the app, upload the changed files to that repository (on GitHub: **Add file → Upload files**, then **Commit changes**).
The site updates by itself about a minute later.

## 2. Install it on each device

- **iPhone / iPad (Safari):** open the link, tap **Share** (square with an up arrow), then **Add to Home Screen**.
- **Android (Chrome):** open the link, tap **Install app** in Piano Pal's top bar (or the browser menu → **Install app**).
- **Computer (Chrome or Edge):** open the link and click **Install app** in Piano Pal's top bar (or the install icon in the address bar).

Once installed it opens full screen and works without the internet.
The first time someone taps **Turn on listening**, the device asks for permission to use the microphone. Tap **Allow**.

## Good to know

- Each device keeps its own settings and its own added songs. Use **Add a song → Move songs to another device** to copy songs between devices.
- After you upload a new version, open the app once while online. The new version shows up the next time it opens.
  (If you change the app yourself, raise the version number at the top of `sw.js`, e.g. `piano-pal-v2`.)

## What's in this folder

- `index.html`: the whole app
- `manifest.webmanifest`: the app's name, colors and icons for installing
- `sw.js`: lets it work offline
- `icons/`: the app icon in the sizes phones and computers need
