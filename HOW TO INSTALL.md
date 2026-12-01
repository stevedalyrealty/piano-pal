# Putting Piano Pal on your phones and tablets

Piano Pal is a web app. Put this folder online once, then install it from the link on each device.
Phones and tablets only allow the microphone on a secure (https) website, so this step is needed for listening to work there.

## 1. Put it online (free)

**Netlify Drop** (easiest):
1. Go to https://app.netlify.com/drop and sign up for a free account. Without an account, a dropped site is deleted after about an hour.
2. Drag this whole **Piano Pal** folder onto the page.
3. Netlify gives you a link like `https://something.netlify.app`. In Site settings you can change the name, for example `daly-piano-pal.netlify.app`.

To update the app later, open the site in Netlify, go to **Deploys**, and drag the folder in again.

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
