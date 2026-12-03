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

## Adding songs from sheet music you own

In Piano Pal, tap **＋ Add a song**, then **📄 Import sheet music**, and pick one of these:

- **A MusicXML file** (`.musicxml`, `.mxl` or `.xml`). It's read right on your device, for free. MuseScore and most notation apps can save one (**File → Export → MusicXML**), and some sheet music stores sell it along with the PDF.
- **A PDF, or photos of the pages** (pick all of a song's pages at once). These are read by Claude using your own Claude API key:
  1. Go to https://console.anthropic.com, sign up, and add some credit under Billing.
  2. Open **API keys**, create a key, and copy it.
  3. In Add a song, open **PDFs and photos: set up Claude**, paste the key and tap **Save key**. It's saved only on that device, never on GitHub.

  Each song costs a little on your Anthropic account (usually well under a dollar; Piano Pal shows the cost after each one). The pages go straight from your device to Anthropic.
- **Free alternative for PDFs and photos:** Audiveris (https://github.com/Audiveris/audiveris/releases, for Windows, Mac and Linux) reads sheet music on your own computer. Open the PDF or photo, fix any misread notes, then **Book → Export book** to get a `.mxl` file and import that.

Piano Pal fills in the melody, the left hand, the words and the chords. Press **▶ Hear it** to check it against your music, fix anything that's off, then **Save song**. The song is saved only on that device.
For MusicXML files, repeats and 1st/2nd endings are written out automatically, but D.S., D.C. and Coda jumps aren't followed. Claude writes out all the jumps.

## Good to know

- Each device keeps its own settings and its own added songs. Use **Add a song → Move songs to another device** to copy songs between devices.
- After you upload a new version, open the app once while online. The new version shows up the next time it opens.
  (If you change the app yourself, raise the version number at the top of `sw.js`, e.g. `piano-pal-v2`.)

## What's in this folder

- `index.html`: the whole app
- `manifest.webmanifest`: the app's name, colors and icons for installing
- `sw.js`: lets it work offline
- `icons/`: the app icon in the sizes phones and computers need
