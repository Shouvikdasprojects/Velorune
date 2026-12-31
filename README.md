<p align="center">
  <img src="docs/banner.jpg" alt="Velorune" width="100%">
</p>

<h1 align="center">Velorune</h1>

<h3 align="center">All your music. None of the noise.</h3>

<p align="center">
  Velorune is a free, open-source music player built for one thing: the music. No ads. No account. No subscription.
</p>

<p align="center">
  <a href="https://github.com/Shouvikdasprojects/Velorune/releases/latest"><img src="https://img.shields.io/github/v/release/Shouvikdasprojects/Velorune?label=latest%20release&color=8a7cff" alt="Latest release"></a>
  <a href="https://github.com/Shouvikdasprojects/Velorune/releases"><img src="https://img.shields.io/github/downloads/Shouvikdasprojects/Velorune/total?label=downloads&color=8a7cff" alt="Downloads"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0-blue" alt="License: GPL-3.0"></a>
  <img src="https://img.shields.io/badge/Kotlin-Jetpack%20Compose-7F52FF?logo=kotlin&logoColor=white" alt="Kotlin and Jetpack Compose">
</p>

<p align="center">
  <a href="https://github.com/Shouvikdasprojects/Velorune/releases/latest"><b>Download</b></a>
  &nbsp;·&nbsp;
  <a href="https://shouvikdasprojects.github.io/Velorune/">Website</a>
  &nbsp;·&nbsp;
  <a href="https://shouvikdasprojects.github.io/Velorune/player/">Web player</a>
  &nbsp;·&nbsp;
  <a href="docs/features.md">Features</a>
  &nbsp;·&nbsp;
  <a href="docs/media/velorune-reel.mp4">Promo Reel</a>
  &nbsp;·&nbsp;
  Discord <i>(Coming soon)</i>
</p>

<h2 align="center">Available on</h2>

<table align="center">
  <tr>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/icons/platform-android-dark.svg"><img src="docs/icons/platform-android-light.svg" width="48" height="48" alt=""></picture><br><b>Android</b></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/icons/platform-androidtv-dark.svg"><img src="docs/icons/platform-androidtv-light.svg" width="48" height="48" alt=""></picture><br><b>Android TV</b></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/icons/platform-windows-dark.svg"><img src="docs/icons/platform-windows-light.svg" width="48" height="48" alt=""></picture><br><b>Windows</b></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/icons/platform-macos-dark.svg"><img src="docs/icons/platform-macos-light.svg" width="48" height="48" alt=""></picture><br><b>macOS</b></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/icons/platform-linux-dark.svg"><img src="docs/icons/platform-linux-light.svg" width="48" height="48" alt=""></picture><br><b>Linux</b></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/icons/platform-web-dark.svg"><img src="docs/icons/platform-web-light.svg" width="48" height="48" alt=""></picture><br><b>Web</b></td>
  </tr>
</table>

<h2 align="center">Screenshots</h2>

<p align="center">
  <img src="docs/screenshots/01-player.jpg" alt="Now Playing" width="15.5%">
  <img src="docs/screenshots/02-lyrics.jpg" alt="Synced Lyrics" width="15.5%">
  <img src="docs/screenshots/03-explore.jpg" alt="Explore" width="15.5%">
  <img src="docs/screenshots/04-radio.jpg" alt="Live Radio" width="15.5%">
  <img src="docs/screenshots/05-together.jpg" alt="Listen Together" width="15.5%">
  <img src="docs/screenshots/06-podcasts.jpg" alt="Podcasts" width="15.5%">
</p>

## Features

| Feature | What it does |
|---|---|
| **Crossfade & Automix** | Songs melt into each other with no gaps — and when your queue runs out, Automix keeps the music coming |
| **Remix** | One tap makes any song slowed + reverb, nightcore, vaporwave, 8D, bass-boosted and more — or set your own speed, pitch and reverb |
| **Lossless addons** | Plug in HTTP audio addons and stream true lossless FLAC — nothing compressed away |
| **Bit-perfect USB DAC output** | Connect a USB DAC and the audio reaches it untouched, bit for bit, on Android 14 and newer |
| **15-band EQ & AutoEq** | Shape the sound with a 15-band equalizer, or let AutoEq tune it for your exact headphones — more than 8,000 models built in |
| **Word-by-word lyrics** | Lyrics that light up word by word as they are sung, from several sources — and they work offline |
| **Listen Together** | Share one room code, and everyone hears the same song at the same second, wherever they are |
| **Live radio** | More than 50,000 stations from every corner of the world, with your local ones first |
| **Podcasts & audiobooks** | Long listens that remember exactly where you stopped and pick up right there |
| **Song recognition** | Hear a song you love? One tap and Velorune names it |
| **Seven player layouts** | Full-screen artwork, vinyl, cassette, a glowing halo and more — all in smooth Liquid Glass |
| **Your library, imported** | Import Spotify and YouTube playlists, scrobble for free with ListenBrainz, and connect your own Subsonic server |
| **Phone as TV remote** | Your phone becomes the remote for Velorune on your TV |

Everything else — offline downloads, local files, casting, Android Auto and more — is in the [full feature list](docs/features.md).

## Download & Install (v1.0.0)

| Platform | Get it |
|---|---|
| **Android** | APK from the [latest release](https://github.com/Shouvikdasprojects/Velorune/releases/latest) (Android 8.0+; `arm64-v8a` fits most phones, `universal` runs on anything) |
| **Android TV** | TV APK from [releases](https://github.com/Shouvikdasprojects/Velorune/releases), sign in by scanning a QR code with your phone |
| **Windows · macOS · Linux** | Desktop builds attached to the [latest release](https://github.com/Shouvikdasprojects/Velorune/releases/latest) |
| **Web** | [Web player](https://shouvikdasprojects.github.io/Velorune/player/) with companion browser extension |
| **iOS** *(early build)* | Through SideStore or AltStore using your own Apple ID |

## Build it yourself

```bash
./gradlew assembleDebug        # app/build/outputs/apk/debug/
./gradlew testDebugUnitTest    # unit tests
```

Requires JDK 17+ and Android SDK platform 37. See [docs/building.md](docs/building.md) for signing, CI, and project layout.

## Privacy

No ads, no required account, and no tracking of what you play. Anonymous usage counting sends only a random installation ID, app version, and daily play totals, and can be disabled anytime in **Settings › About**. [Privacy policy](https://shouvikdasprojects.github.io/Velorune/privacy/)

## Community

- **GitHub Issues:** Bug reports & feature requests at [Shouvikdasprojects/Velorune/issues](https://github.com/Shouvikdasprojects/Velorune/issues)
- **Discord:** Coming soon

## Disclaimer & License

Velorune is an independent, open-source music player licensed under **GPL-3.0**. It is not affiliated with or endorsed by Google LLC, YouTube, or YouTube Music. No music is hosted or stored by this project.
