# Clearframe Tube

[Deutsche Anleitung](README.de.md)

Clearframe Tube is a Chrome extension for a less distracting YouTube. Keep search and playback within reach while choosing which feeds, recommendations, and navigation items appear.

| English · dark | Deutsch · hell |
| --- | --- |
| <img src="docs/screenshots/popup-en-dark.png" alt="Clearframe Tube popup in English in dark mode" width="300"> | <img src="docs/screenshots/popup-de-light.png" alt="Clearframe Tube popup in German in light mode" width="300"> |

## Install

1. Download this repository through **Code → Download ZIP** and extract it, or clone the repository.
2. Open `chrome://extensions` in Chrome and enable **Developer mode**.
3. Select **Load unpacked** and choose the folder containing `manifest.json`.
4. Refresh any YouTube tabs that were already open. Open **Clearframe Tube** from Chrome’s Extensions menu.

To update an existing unpacked installation and keep your settings, copy the new files into the folder you originally loaded, then click **Reload** on the extension card at `chrome://extensions`.

## Choose a language

Open the popup and select **English** or **Deutsch** in the top-right menu. The popup updates immediately and remembers your choice. German is the default.

## Controls

| Control | Default | What it does |
| --- | --- | --- |
| Focus mode | On | Applies your filters across open YouTube tabs. Pausing restores the hidden elements and keeps your choices. |
| Hide the home feed | On | Hides recommendations and loading placeholders on Home. |
| Hide Subscriptions on Home | Off | Hides the Subscriptions item and clearly identified subscription groups in the sidebar on Home. |
| Hide Shorts | Off | Hides recognized Shorts items from navigation and feeds. Direct Shorts links still open. |
| Hide related videos | On | Hides recommendations beside or below the video while keeping the playlist queue and live chat available. |
| Hide end-of-video recommendations | On | Hides the recommendation grid after playback while keeping creator end screens and replay available. |
| Turn off autoplay for recommended videos | On | Turns off YouTube’s autoplay for recommended follow-up videos when its switch state can be determined. |
| Hide comments | Off | Hides the comments section and recognized previews. |
| Disable playlists | Off | Hides playlist cards and the queue. A regular click on a recognized video link drops playlist parameters while keeping timestamps and other parameters. |

## Privacy and scope

The extension uses Chrome’s local storage for settings. Its content script runs on desktop pages at `www.youtube.com`. It loads no external resources. Mobile YouTube and embedded players are outside its scope.

YouTube can retain its autoplay setting. To restore autoplay for recommended videos, pause Focus mode or disable the autoplay filter, then turn autoplay back on in YouTube’s player. Playlist progression remains available when playlists are enabled. A directly opened playlist URL can still use YouTube’s playlist context.

## Testing

The extension was loaded in Chrome for Testing. Browser fixtures checked the filters, YouTube-style navigation, multi-tab updates, local video events, and the language selector across popup openings. YouTube was unreachable from the test environment, so live playback and layout checks are still open.
