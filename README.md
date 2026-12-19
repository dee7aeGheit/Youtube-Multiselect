# Multiselect for YouTube — unofficial maintenance version

An unofficial maintenance version of **Multiselect for YouTube**, originally developed by **Pollux**. This version was created because the original extension stopped working for the maintainer and an update was not available at the time. The original author deserves credit for the extension and its functionality.

## Important information

- **All modifications to the original extension in this maintenance version were made entirely by AI (ChatGPT).** The code may contain bugs, security issues or unintended behavior.
- **Not all features have been tested on the live YouTube website.** Automated regression tests and simulated responses covered a range of operations, and the maintainer tested their own workflow, but this is not comprehensive real-world testing.
- **This is a personal, irregularly maintained project.** No regular development, update schedule or support is promised. Updates will only be made when something stops working for the maintainer or a feature is missing from their own workflow.

This is not an official release by Pollux, Google or YouTube. Use at your own risk. YouTube changes can break the extension without notice.

## Features

- Select multiple videos, including unwatched videos, with an option to exclude upcoming live streams and premieres when recognizable from available metadata.
- Add videos to playlists, copy or cut selections, paste video lists, and move selected videos to the beginning or end of a playlist.
- Reorder, reverse and remove selected playlist items where supported; filter selections, find duplicates and export or import video lists.
- Large playlist changes use sequential batches of up to 100 operations with fixed delays, progress reporting and controls to pause, resume or stop where supported.
- Local diagnostic logs can be exported from the extension's options or popup.

## Installation (Google Chrome)

The extension is distributed here as unpacked source, not through the Chrome Web Store. The manifest declares Chrome 106 or later; not every Chrome version has been individually tested.

1. On this repository's main page, choose **Code → Download ZIP** (or clone the repository).
2. Extract the ZIP to a permanent folder. The selected folder must contain `manifest.json` directly.
3. In Chrome, open `chrome://extensions/`.
4. Enable **Developer mode** and choose **Load unpacked**.
5. Select the extracted folder containing `manifest.json`.
6. If the original or another version of Multiselect is installed, disable it to avoid overlapping behavior. Refresh any open YouTube tabs.

## Usage

Open YouTube and use the extension's multiselect button or the default **Ctrl+M** shortcut. The available actions depend on the current page, the video metadata loaded by YouTube and the signed-in account's playlist permissions. Scroll or load more videos as needed before selecting a large set. Check the selection count and target playlist before confirming changes.

Start with a small selection or a disposable playlist. Bulk operations change real playlists and may be partially completed if interrupted or rejected by YouTube. Stopping an operation does not roll back changes already accepted by YouTube.

## Updates

To update an existing unpacked installation, replace the four extension files in the **same folder** with the files from the newer version. Then click **Reload** on `chrome://extensions/` and refresh the YouTube tab. Keeping the same installation folder helps preserve the extension's identity and stored settings. There is no automatic update mechanism or release schedule.

## Technical details and privacy

- Manifest V3; one JavaScript file with English text, styles and icons embedded, plus two minimal HTML files and the manifest. No build step or external dependencies are required.
- Uses YouTube's internal web interface (InnerTube) and the user's existing signed-in YouTube session. No separate YouTube Data API key, OAuth setup or quota project is required. InnerTube is unofficial and subject to change.
- The extension requests `storage` for settings, internal clipboard and local diagnostics, and `scripting` plus access to `https://www.youtube.com/*` to operate on YouTube. It does not include an external telemetry service. Playlist operations send requests to YouTube as part of the selected actions.
- The internal video-list clipboard is kept in extension storage; its contents are transferred into the YouTube page when needed for a user-initiated operation. System clipboard access is explicit and subject to browser permissions. Code running in YouTube's page context is not fully isolated from the website.
- Diagnostic logs are local and designed to avoid sensitive session data. Review exported logs before sharing them publicly. Do not post passwords, cookies, authorization headers, private playlist content or account details in an issue.

## Project status and attribution

Original extension: **Multiselect for YouTube by Pollux**. This repository is an unofficial set of AI-generated maintenance changes, not a claim of authorship of the original work. No new license is asserted for the original code or assets; the original license has not been verified.

See [CHANGELOG.md](CHANGELOG.md) for the history of the maintenance versions.
