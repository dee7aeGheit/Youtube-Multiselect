# Changelog

## 4.10 — 2026-12-19

First public repository version of this unofficial maintenance project.

- Removed unused code, state, old Firefox-specific paths and dead renderer hooks.
- Renamed key functions and variables for readability; reorganized settings and worker lifecycle code.
- Improved older-version settings migrations and added validation of matching bridge schemas.
- Preserved fixed bulk transaction settings, playlist operations and the version 4.9 clipboard behavior.
- Automated regression tests passed for mocked bulk additions (1,000 videos), moving 600 videos in both directions, selection, renderer adapters, clipboard, diagnostics, settings and migration. The maintainer confirmed the version works in their own workflow; not every feature was exercised live.

## 4.9

- Validated per-document messages and narrowed privileged background actions.
- Moved the internal clipboard into extension storage; only counts are synchronized by default, with the video list retrieved during an explicit paste.
- Added clipboard and bridge diagnostics.

## 4.8

- Removed inherited donation-related flows and obsolete private-account checks and storage keys.
- Restricted system clipboard reading to explicit actions; retained internal copy and paste.

## 4.7

- Added selection of unwatched videos, including an option to exclude upcoming streams.
- Fixed batch sizes and delays so the transaction settings dialog is not required.

## 4.6

- Reworked MAIN-world injection using the service worker and improved correlated diagnostic logging.
- Improved startup and command forwarding.

## 4.5–4.4

- Improved initialization, retry behavior, toolbar fallback and diagnostics.
- Added sequential batch handling, confirmed results, progress, pause/resume and stopping on ambiguous writes.

## 4.3–4.1

- Improved native DOM selection, handling of recycled video renderers and dialog hooks.
- Consolidated InnerTube response handling and introduced timeouts and more robust pagination.
- Fixed the null dialog-field error; consolidated JavaScript, styles, icons and English messages into a single executable script.

Original extension: **Multiselect for YouTube by Pollux**. All maintenance changes listed here were made by AI. This history records local maintenance builds; the original extension's earlier version history is not reproduced.
