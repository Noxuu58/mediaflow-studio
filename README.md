<div align="center">

<img src="build/icon.png" alt="MediaFlow Studio" width="96">

# MediaFlow Studio

**Download · Convert · Trim · Auto-Cut · Extract · Enhance · Compress · GIF · Inspect**

An everyday media toolkit for **video editors** — one fast, offline app for **Windows, macOS and Linux** with a dark *liquid glass* interface.
Install it in two clicks: everything is included, nothing else to set up.

![Windows](https://img.shields.io/badge/Windows_10%2F11-0078D4?style=flat-square&logo=windows11&logoColor=white)
![macOS](https://img.shields.io/badge/macOS_Apple_Silicon_%2B_Intel-000000?style=flat-square&logo=apple&logoColor=white)
![Linux](https://img.shields.io/badge/Linux_x64-FCC624?style=flat-square&logo=linux&logoColor=black)
![Electron](https://img.shields.io/badge/Electron-47848F?style=flat-square&logo=electron&logoColor=white)
![FFmpeg](https://img.shields.io/badge/FFmpeg-007808?style=flat-square&logo=ffmpeg&logoColor=white)
![yt-dlp](https://img.shields.io/badge/yt--dlp-FF0000?style=flat-square&logo=youtube&logoColor=white)
[![Release](https://img.shields.io/github/v/release/Noxuu58/mediaflow-studio?style=flat-square&color=0A84FF&label=version)](https://github.com/Noxuu58/mediaflow-studio/releases/latest)

<br>

[![Download for Windows](https://img.shields.io/badge/Download_for_Windows-0A84FF?style=for-the-badge&logo=windows11&logoColor=white)](https://github.com/Noxuu58/mediaflow-studio/releases/latest/download/MediaFlow-Studio-Setup.exe)
[![Download for macOS](https://img.shields.io/badge/Download_for_macOS-0A84FF?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/Noxuu58/mediaflow-studio/releases/latest/download/MediaFlow-Studio-mac-arm64.dmg)
[![Download for Linux](https://img.shields.io/badge/Download_for_Linux-0A84FF?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/Noxuu58/mediaflow-studio/releases/latest/download/MediaFlow-Studio-x86_64.AppImage)

<sub>macOS button: Apple Silicon (M1 and later) · <a href="https://github.com/Noxuu58/mediaflow-studio/releases/latest/download/MediaFlow-Studio-mac-x64.dmg">Intel Mac</a> ·
Windows <a href="https://github.com/Noxuu58/mediaflow-studio/releases/latest/download/MediaFlow-Studio-Portable.exe">portable version</a> (no install) · Linux <a href="https://github.com/Noxuu58/mediaflow-studio/releases/latest/download/MediaFlow-Studio-amd64.deb">.deb</a></sub>

<br><br>

<img src="docs/screenshots/converter.png" alt="MediaFlow Studio — Converter" width="90%">

</div>

<br>

## Tools

| Step | | Tool | What it does |
| :-- | :-- | :-- | :-- |
| *Capture* | ⬇️ | **Downloader** | Paste a link from YouTube, TikTok, Instagram, X, Vimeo, SoundCloud and 1,000+ sites. Video or audio, in the quality you choose — H.264 + AAC preferred so it drops straight into your editor. Download **only a part** (say 1:05 → 1:42) or a **whole playlist** in one click. |
| *Preparation* | 🔄 | **Converter** | One-click presets — **TikTok / Shorts**, **Clean export (YouTube)**, **Proxy for editing (ProRes)**, **Extract audio** — or any format. Variable frame rate is detected and fixed, HDR is tone-mapped for 8-bit deliveries, 10-bit and timecode are kept, and **GPU encoding** (NVIDIA / Intel / AMD) is used automatically. **Advanced** mode unlocks ProRes / DNxHR, bit depth, frame rate, resolution and audio-track control — and **My presets** saves those settings under a name, to reuse or share as a JSON file. |
| *Editing* | ✂️ | **Trimmer** | Preview, filmstrip timeline, in / out handles. **Fast** mode cuts instantly without re-encoding; **Frame-accurate** mode re-encodes at maximum quality. |
|  | 🔇 | **Auto-Cut** | Removes the silences of a rush, podcast or tutorial (level, minimum length and breathing room adjustable). Get the **cut file**, or a **timeline** — FCP 7 **XML** for Premiere Pro and DaVinci Resolve, or a CMX 3600 **EDL** — that opens with every cut in place on your original media, still adjustable. |
|  | 🎧 | **Audio Extractor** | Pull the audio out of any video as `WAV` `MP3` `FLAC` `M4A`, with **loudness normalization** (−14 / −16 / −23 LUFS), noise reduction and low-cut. Advanced: pick or mix tracks, mono, **split L / R** (lav + camera mic), 24-bit, 48 kHz. |
| *Enhancement* | 🪄 | **AI Enhance** | Two modes, 100% local on your graphics card: **Upscaling** with Real-ESRGAN (videos 720p → 4K — even at the same size it rebuilds detail and removes compression blocks — and **photos and images ×2 / ×3 / ×4** in PNG, JPG or WebP, transparency kept) and **Interpolation** with RIFE (smooth motion up to 240 fps — 60, 120, 180 or 240). Lower targets are a classic downscale / frame drop. |
| *Export & sharing* | 🗜️ | **Compressor** | Fit a video into a size — **8 MB**, **20 MB for Discord**, **25 MB for e-mail**, or your own. The bitrate is worked out from the duration and two passes spend it where the picture needs it: the file never goes over, and the resolution steps down when a sharp 720p beats a blocky 1080p. |
|  | 🎞️ | **GIF & Stickers** | A video passage — or a **still image** (PNG, JPEG, WebP) brought to life with a looping motion: bounce, float, pulse, sway, shake, spin or sparkle — as a **GIF** with a palette made for that clip (no grain, no banding, transparency kept) or an **animated WebP**. 10–30 fps, max height (320p for stickers), loop. |
| *Diagnostics* | 🔍 | **Inspector** | Everything a file says about itself: container, codecs, profiles, colour, bitrates, channels, tags, creation date, and the EXIF / XMP of photos. Private details (GPS position, camera, dates, software) are flagged — **Clean metadata** makes a copy without them in a second, without re-encoding. |

<div align="center">
<img src="docs/screenshots/trimmer.png" alt="Trimmer" width="32%">
<img src="docs/screenshots/downloader.png" alt="Downloader" width="32%">
<img src="docs/screenshots/audio-extractor.png" alt="Audio Extractor" width="32%">
</div>

<div align="center">
<img src="docs/screenshots/compressor.png" alt="Compressor — a target size per video" width="49%">
<img src="docs/screenshots/auto-cut.png" alt="Auto-Cut — cut file, Premiere / Resolve XML or EDL" width="49%">
<br>
<img src="docs/screenshots/gif.png" alt="GIF & Stickers — GIF or animated WebP, from a video or a still image" width="49%">
<img src="docs/screenshots/inspector.png" alt="Inspector — every detail of a file, private details flagged" width="49%">
<br><sub><b>Compressor</b> · <b>Auto-Cut</b> · <b>GIF & Stickers</b> (videos and still images) · <b>Inspector</b> — new in 1.3.</sub>
</div>

<div align="center">
<img src="docs/screenshots/ai-enhance.png" alt="AI Enhance — Upscaling (videos and images) and Interpolation on your GPU" width="90%">
<br><sub><b>AI Enhance</b> — Real-ESRGAN upscaling for videos and images, RIFE interpolation, running locally on your GPU. Each file shows what it will become before you start, and only the settings your files use are shown.</sub>
</div>

<div align="center">
<img src="docs/screenshots/upscale-compare.png" alt="Image upscaling: original zoomed ×4 versus AI Enhance ×4" width="70%">
<br><sub><b>Image upscaling ×4</b> — top: the original, simply zoomed. Bottom: AI Enhance. Sharp edges, no blur, JPEG artifacts cleaned up.</sub>
</div>

<br>

<div align="center">
<img src="docs/screenshots/advanced.png" alt="Advanced mode — ProRes, DNxHR, bit depth, frame rate, audio tracks, GPU" width="90%">
<br><sub><b>Advanced mode</b> — one click away, never in the way: codecs, bit depth, frame rate, audio tracks, GPU. Save them as <b>your own presets</b> and share them as JSON.</sub>
</div>

<br>

| | Also |
| :-- | :-- |
| 🖱️ | **Drag a finished file** from its row straight into Premiere Pro, DaVinci Resolve or any folder |
| ⚙️ | **Settings** (<kbd>Ctrl</kbd> + <kbd>,</kbd>) — language, sounds, the graphics card for AI, the video encoder (NVENC / Quick Sync / AMF / CPU), your Vulkan version, keep the PC awake during long jobs, open the logs |
| 💬 | Errors in plain words — disk full, file open in another app, private or age-restricted video, no connection… — and a log file (**Settings → Open logs**) with the details when you need help |
| 🧯 | Closing the window while a job runs asks first — no export lost by accident |
| 🩺 | Clear messages when a graphics card can't run the AI — with a link to the right driver. AI Enhance checks the free disk space before it starts |
| ♿ | Readable and accessible — high-contrast text (WCAG AA), full keyboard use, screen-reader labels, a layout that adapts to small windows |
| 🌍 | 9 languages — English, Français, Español, Deutsch, Português, Italiano, 简体中文, 日本語, 한국어 (switch in Settings) |
| 🔔 | System notifications + progress in the taskbar (Windows) or the Dock (macOS) |
| 🔊 | Soft UI sounds (mute them in Settings) |
| 🛡️ | Never overwrites a file — `name (1).mp4`, even with several jobs started at once. Downloads are named after the title **and** the video id |
| 📁 | Output folder per tool, remembered |

<div align="center">
<img src="docs/screenshots/settings.png" alt="Settings — 9 languages, sounds, graphics card, video encoder, Vulkan, keep awake, logs" width="70%">
<br><sub><b>Settings</b> — 9 languages, each listed under its own name.</sub>
</div>

## Installation

Everything is included — FFmpeg, ffprobe, yt-dlp and the AI engines. You never need a command line to use the app.

### Windows 10 / 11 (64-bit)

| | |
| :-- | :-- |
| ⭐ **[MediaFlow-Studio-Setup.exe](https://github.com/Noxuu58/mediaflow-studio/releases/latest/download/MediaFlow-Studio-Setup.exe)** | Recommended. Installs for your account — no admin rights — and adds a desktop shortcut. |
| 📦 [MediaFlow-Studio-Portable.exe](https://github.com/Noxuu58/mediaflow-studio/releases/latest/download/MediaFlow-Studio-Portable.exe) | No install. Run it from anywhere, even a USB drive. |

Double-click the file, click **Install**, done.

> **Windows protected your PC?** The app isn't code-signed yet, so SmartScreen may warn on first launch. Click **More info → Run anyway**.

### macOS (Apple Silicon or Intel)

1. Download the `.dmg` for your Mac: **[Apple Silicon (M1, M2, M3, M4…)](https://github.com/Noxuu58/mediaflow-studio/releases/latest/download/MediaFlow-Studio-mac-arm64.dmg)** or **[Intel](https://github.com/Noxuu58/mediaflow-studio/releases/latest/download/MediaFlow-Studio-mac-x64.dmg)** (Apple menu → *About This Mac* tells you which).
2. Open it and drag **MediaFlow Studio** to **Applications**.
3. The app isn't signed with an Apple Developer certificate yet, so macOS blocks it the first time. Run this once in **Terminal**, then open the app normally:

   ```bash
   xattr -cr "/Applications/MediaFlow Studio.app"
   ```

### Linux (64-bit)

- **AppImage** — any distribution, updates itself: download **[MediaFlow-Studio-x86_64.AppImage](https://github.com/Noxuu58/mediaflow-studio/releases/latest/download/MediaFlow-Studio-x86_64.AppImage)**, then

  ```bash
  chmod +x MediaFlow-Studio-x86_64.AppImage
  ./MediaFlow-Studio-x86_64.AppImage
  ```

  If it doesn't start on Ubuntu 22.04 or later, install FUSE 2 once: `sudo apt install libfuse2`.
- **Debian / Ubuntu** — download **[MediaFlow-Studio-amd64.deb](https://github.com/Noxuu58/mediaflow-studio/releases/latest/download/MediaFlow-Studio-amd64.deb)**, then `sudo apt install ./MediaFlow-Studio-amd64.deb` and start it from your applications menu.

AI Enhance on Linux needs your graphics card's Vulkan driver (on Ubuntu: `sudo apt install mesa-vulkan-drivers`, or the NVIDIA driver).

### Stay up to date

When a new version is out, the app shows an *Update available* banner. On Windows (Setup) and with the Linux AppImage, one click downloads it in the background and a second one restarts on the new version. The Windows portable version, macOS and the `.deb` open the download page instead. You can also click **Check for updates** in the sidebar.

Sites change often: if a link stops working, click **Update** at the bottom of the Downloader to refresh the built-in yt-dlp.

**Uninstall** like any other app: *Settings → Apps* on Windows, drag to the Trash on macOS, `sudo apt remove mediaflow-studio` (or delete the AppImage) on Linux.

## Shortcuts

On macOS, use <kbd>⌘ Cmd</kbd> wherever this list says <kbd>Ctrl</kbd>.

| Keys | Action |
| :-- | :-- |
| <kbd>Ctrl</kbd> + <kbd>O</kbd> | Add files |
| <kbd>Ctrl</kbd> + <kbd>Enter</kbd> | Start (convert · extract · export · download) |
| <kbd>Esc</kbd> | Cancel (closes an open list first, never cancels by accident) |
| <kbd>Ctrl</kbd> + <kbd>,</kbd> | Settings |
| <kbd>Ctrl</kbd> + <kbd>V</kbd> | Paste a link (Downloader) |
| <kbd>Space</kbd> | Play / pause (Trimmer) |
| <kbd>I</kbd> · <kbd>O</kbd> | Set in / out point (Trimmer) |
| <kbd>←</kbd> <kbd>→</kbd> | One frame · with <kbd>Shift</kbd> one second (Trimmer) |

## For developers

<details>
<summary><b>Build from source</b></summary>

<br>

Requires Node.js 20+ (22 recommended) on Windows, macOS or Linux. Each OS builds its own installers.

```bash
git clone https://github.com/Noxuu58/mediaflow-studio.git
cd mediaflow-studio
npm ci
npm start          # run the app
npm test           # test suite (downloads ffprobe and the AI engines for your OS the first time)
npm run dist       # installers for the OS you are on, in dist/
```

| Build on | `npm run dist` gives |
| :-- | :-- |
| Windows | `MediaFlow-Studio-Setup.exe`, `MediaFlow-Studio-Portable.exe` |
| macOS | `MediaFlow-Studio-mac-arm64.dmg` on Apple Silicon, `MediaFlow-Studio-mac-x64.dmg` on Intel |
| Linux | `MediaFlow-Studio-x86_64.AppImage`, `MediaFlow-Studio-amd64.deb` (needs `unzip`) |

`npm run dist` downloads yt-dlp, ffprobe and the AI engines built for your OS and CPU and checks each one against a pinned or published SHA-256 before bundling it.
Build each Mac on its own CPU (or pass `-- --arm64` / `-- --x64` on a Mac of that kind): the bundled FFmpeg is the one npm installed for the machine.
Every push is built and tested on Windows, Ubuntu and both kinds of Mac by GitHub Actions (`.github/workflows/release.yml`), which keeps the installers as build artifacts.
If `npm` blocked Electron's install script, run `node node_modules/electron/install.js` once.

</details>

<details>
<summary><b>Publish a release</b></summary>

<br>

```powershell
npm version patch          # 1.0.0 → 1.0.1
git push
git push --tags            # the tag starts .github/workflows/release.yml
```

GitHub Actions tests and builds on Windows, Linux and macOS, then publishes all the installers in one release; installed apps then offer the update.
Full guide: **[RELEASING.md](RELEASING.md)**.

</details>

<details>
<summary><b>Project structure</b></summary>

<br>

```
src/
  main.js           Electron main process
  convert.js        FFmpeg engine — convert, trim, extract, preview strip
  download.js       yt-dlp engine — parts of videos, playlists (uses Electron's built-in Node for YouTube)
  errors.js         raw FFmpeg / yt-dlp errors → short codes the window explains in your language
  log.js            main.log (uncaught errors, failed jobs with the tool's output)
  presets.js        personal presets: JSON import / export, every value checked
  compress.js       target-size compressor (bitrate from duration, two libx264 passes)
  silence.js        Auto-Cut: silencedetect, cut list, cut file, FCP 7 XML and CMX 3600 EDL
  gif.js            GIF (palettegen / paletteuse) and animated WebP
  inspect.js        metadata inspector and cleaner (remux for media, byte-level for JPEG / PNG / WebP)
  i18n.js           translation engine (picks the language, fills {placeholders}, plurals)
  locales/          one file per language: en · fr · es · de · pt · it · zh · ja · ko
  sfx.js            UI sounds, synthesized (no audio files)
  app.js            sidebar, navigation, drag & drop, shared helpers
  settings.js       Settings panel (language, sounds, graphics card, encoder, Vulkan, keep awake, logs)
  ai.js             AI engine — Real-ESRGAN + RIFE (ncnn / Vulkan), GPU detection
  styles.css        the whole design system
  tools/
    queue.js        reusable file queue (Converter, Audio Extractor, AI Enhance, Compressor, Auto-Cut, GIF)
    converter.js · downloader.js · trimmer.js · extractor.js · enhancer.js
    compressor.js · autocut.js · gif.js · inspector.js
build/              icon, installer artwork, installer.nsh
scripts/            fetch-ytdlp.js
test/               node:test suites
```

**Add a tool** — a new file in `src/tools/` calling `App.register({...})` + one `<script>` line in `index.html`.
**Add a language** — copy `src/locales/en.js`, translate it, add its `<script>` line in `index.html` and its code to `ORDER` in `src/i18n.js`. `npm test` checks that no key is missing.

</details>

## Credits

[FFmpeg](https://ffmpeg.org) (GPL-3.0) · [yt-dlp](https://github.com/yt-dlp/yt-dlp) (Unlicense) · [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) (BSD-3-Clause) · [RIFE ncnn Vulkan](https://github.com/nihui/rife-ncnn-vulkan) (MIT) · [Electron](https://www.electronjs.org) (MIT) — all bundled in the app.

Only download content you have the right to download.

<br>

<div align="center">
<sub>Made with ♥ for video editors.</sub>
</div>
