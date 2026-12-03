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

1. Get the song as a **MusicXML** file (`.musicxml`, `.mxl` or `.xml`):
   - **From a store:** some sheet music stores offer a MusicXML download along with the PDF. Check the song's page before buying.
   - **From a PDF you bought:** MuseScore (free) can turn a PDF into an editable score (on musescore.com, use the PDF import). Check it against the PDF for mistakes, then **File → Export → MusicXML**.
   - **MuseScore (free):** open or write the song, then **File → Export → MusicXML**.
   - Finale, Sibelius, Dorico and most other notation apps can also export MusicXML.
2. In Piano Pal, tap **＋ Add a song**, then **📄 Import a sheet music file**, and pick the file.
3. Piano Pal fills in the melody, the left hand, the words and the chords. Press **▶ Hear it** to check it, fix anything that's off, then **Save song**.

The file is read on your device and never uploaded, and the song is saved only on that device, not on GitHub.
Repeats and 1st/2nd endings are written out automatically. D.S., D.C. and Coda jumps aren't followed, so add those bars by hand if you want them.

## Good to know

- Each device keeps its own settings and its own added songs. Use **Add a song → Move songs to another device** to copy songs between devices.
- After you upload a new version, open the app once while online. The new version shows up the next time it opens.
  (If you change the app yourself, raise the version number at the top of `sw.js`, e.g. `piano-pal-v2`.)

## What's in this folder

- `index.html`: the whole app
- `manifest.webmanifest`: the app's name, colors and icons for installing
- `sw.js`: lets it work offline
- `icons/`: the app icon in the sizes phones and computers need
