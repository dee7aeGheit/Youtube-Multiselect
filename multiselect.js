/**
 * Multiselect for YouTube — local maintenance build v4.10 (2026-12-19)
 * Original extension author: Pollux. Local maintenance changes only.
 * Changelog: English-only; consolidated JS/CSS/assets; fixed null dialog reads;
 * added bounded diagnostic events, service availability checks, startup checks,
 * timeout for missing DOM targets and alternative continuation response paths.
 * v4.2: shared transport, native response validation, safer write confirmation,
 * current session context, robust pagination and media export.
 * v4.3: native DOM selection, scoped selection identity, recycled renderer checks,
 * native toggle and sort input, resilient dialog hooks.
 * v4.4: sequential batch writes, configurable size and delay, pause/resume,
 * strict order snapshots, stop on ambiguous writes, native bulk playlist picker.
 * v4.5: resilient startup, bridge handshake, account-menu retry, native toggle
 * with floating fallback, isolated optional startup failures and diagnostics.
 * v4.6: explicit MAIN-world injection by service worker; correlated,
 * acknowledged diagnostics across all contexts; no runtime-world guessing.
 * v4.7: unwatched selection with optional upcoming exclusion; fixed automatic bulk settings.
 * v4.8 (privacy): removed inherited donation flows and private account/display blocking;
 * logged-in session and operation safeguards retained. Legacy private fields purged.
 * Explicit system clipboard read only; internal copy/paste preserved.
 * v4.9: validated per-document message envelopes; narrow worker actions; extension-owned
 * clipboard with count-only synchronization and user-initiated list retrieval.
 * v4.10: remove dead Firefox/legacy rendering paths and unused state; readable
 * lifecycle, playlist actions and settings; version migration and bridge schema audit.
 * No OAuth or external logging. One executable JS file, two HTML entry points.
 */
'use strict';
(() => {
    const EN_MESSAGES = { "addToPlaylist": "Save to playlist",
        "addToQueue": "Add to queue",
        "addToWatchLater": "Save to Watch later",
        "alreadyRemoved": "Video already removed",
        "bottomCenter": "bottom center",
        "bottomLeft": "bottom left",
        "callout1": "Here you switch the multiple selection on and off or with these",
        "callout2": "Here is the action bar for multiple selection.",
        "callout3": "Here you can close the action bar again.",
        "callout5": "Here you can see how many videos you have selected.",
        "callout6": "Here you can select all videos.",
        "callout7": "Here you can deselect all selected videos again.",
        "callout8": "Here is a menu with additional functions.",
        "cancel": "Cancel",
        "caseSensitive": "Case sensitive",
        "channelName": "Channel name",
        "chooseOutputFormat": "Please select an output format",
        "clickToClose": "Click to close",
        "close": "Close",
        "collapse": "Collapse",
        "confirmRemoveContent": "Are you sure you want to remove the selected videos from this list?",
        "copy": "Copy",
        "ctrl": "Ctrl",
        "custom": "custom",
        "customMenuWidth": "Custom menu width",
        "cut": "Cut",
        "del": "Del",
        "deselectAllVideos": "Deselect all videos",
        "duration": "Duration",
        "end": "End",
        "esc": "Esc",
        "expand": "Expand",
        "exportHistory": "Export history",
        "exportPlaylist": "Export playlist",
        "exportSelection": "Export selection",
        "exportingHistory": "History is exported",
        "exportingPlaylist": "Playlist is exported",
        "extensionDescription": "Move, sort, and copy videos in your playlists faster and easier.",
        "extensionName": "Multiselect for YouTube",
        "filterHelpTooltip": "Regular expression syntax",
        "findDuplicatesBackwards": "Find duplicates backwards",
        "hint100": "Generally",
        "hint101": "You can enable and disable multiple selection with the blue icon button in the header bar",
        "hint101a": "If multiple selection is disabled, key bindings are also disabled",
        "hint102": "If you navigate to another page, the current selection is lost",
        "hint103": "If you continue navigating in the same direction in a menu or on a page, you go from first to last and from last to first item",
        "hint104": "When the Custom Menu Width option is enabled, you can adjust the width of the left menu using the mouse",
        "hint105": "In this version, the clipboard is a small memory within the extension and not the operating system clipboard",
        "hint106": "The theme (dark/light) is automatically adopted from YouTube™",
        "hint200": "Selecting videos",
        "hint201": "You can select or deselect a video with a mouse click",
        "hint202": "You can select or deselect a focused video with Spacebar/Enter",
        "hint203": "A focused video has a turquoise border",
        "hint203a": "If you don't see a focus or no video has been focused yet, press a navigation key",
        "hint204": "A selected video will be highlighted in steel blue and will have a check mark in the bottom right corner",
        "hint205": "Hold down the Shift key to select multiple consecutive videos",
        "hint205a": "Click or focus on the first video to select, hold Shift and click or focus on the last video to select",
        "hint206": "You can select videos with the filter",
        "hint207": "You can save the IDs of the selected videos to a file",
        "hint207a": "Output formats: JSON, TEXT, HTML",
        "hint208": "When multiple selection is enabled, videos that cannot be selected are highlighted in violet red",
        "hint300": "Playlists",
        "hint301": "You can only add videos to your own playlists, including Watch later",
        "hint302": "You can only delete videos in your own playlists, including Watch later, Liked videos, and History",
        "hint302a": "Videos are only deleted if you confirm the security prompt",
        "hint303": "Videos are added to the top or bottom of a playlist as configured in the playlist settings",
        "hint304": "You can add videos from a file",
        "hint304a": "Import formats: JSON, TEXT, HTML",
        "home": "Home",
        "importVideos": "Import videos",
        "ins": "Ins",
        "invalidData": "Invalid data",
        "invalidFilter": "Invalid regular expression",
        "invertFilter": "Invert filter",
        "kbActivateFocusedMenuItem": "Activates the focused menu item",
        "kbCloseMenu": "Closes the menu",
        "kbCopySelectedVideos": "Copies the selected videos to the clipboard",
        "kbCutSelectedVideos": "Copies the selected videos to the clipboard and deletes them from your playlist or history (with security prompt)",
        "kbDeleteSelectedVideos": "Deletes the selected videos or the focused video from your playlist or history (with confirmation prompt)",
        "kbFocusAboveVideo": "Focuses the previous/above video",
        "kbFocusBelowVideo": "Focuses the next/below video",
        "kbFocusFirstMenuItem": "Focuses the first menu item",
        "kbFocusFirstVideo": "Focuses the first video",
        "kbFocusLastMenuItem": "Focuses the last menu item",
        "kbFocusLastVideo": "Focuses the last video (loads the next batch of videos)",
        "kbFocusNextMenuItem": "Focuses the next menu item",
        "kbFocusNextSelectedVideo": "Focuses the next selected video",
        "kbFocusNextVideo": "Focuses the next video",
        "kbFocusPreviousMenuItem": "Focuses the previous menu item",
        "kbFocusPreviousSelectedVideo": "Focuses the previous selected video",
        "kbFocusPreviousVideo": "Focuses the previous video",
        "kbPasteVideos": "Pastes the videos from the clipboard into the current playlist",
        "kbToggleAllVideos": "Selects or deselects all videos",
        "kbToggleFocusedVideo": "Selects or deselects the focused video",
        "keys": "Keys",
        "loadEntireHistory": "Load entire history",
        "loadEntirePage": "Load entire page",
        "loadEntirePlaylist": "Load entire playlist",
        "loadingEntireHistory": "Loading entire history",
        "loadingEntirePage": "Loading entire page",
        "loadingEntirePlaylist": "Loading entire playlist",
        "localeDir": "ltr",
        "moveAfter": "Move down here",
        "moveToBottom": "Move to bottom",
        "moveToTop": "Move to top",
        "news": "<span>4.2 local maintenance build</span><p>InnerTube response verification, safer playlist edits, improved continuation and media parsers.</p>",
        "noDuplicatesFound": "No duplicates found",
        "noRemovalConfirmation": "Delete without security query",
        "noUnavailablesFound": "No unavailable videos found",
        "oldAddToPlaylist": "Use the old 'Save to playlist' dialog",
        "paste": "Paste",
        "positioning": "Position action bar and filter",
        "preserveSelection": "Keep selection after copying",
        "reloadRequired": "<p>The extension has been updated.</p><p>Please reload this page.</p>",
        "remove": "Remove",
        "removeVideos": "Remove from this list",
        "resetCallouts": "Repeat introductory tour",
        "reverseOrder": "Reverse order",
        "selectAllVideos": "Select all videos",
        "selectDuplicates": "Select duplicates",
        "selectUnavailables": "Select unavailable videos",
        "selectWithFilter": "Select with filter",
        "selected": "selected",
        "shortcuts": "Keyboard shortcuts",
        "shortcutsHeadline1": "Navigation on the website",
        "shortcutsHeadline2": "Navigation in the action bar and context menu",
        "showPlaylistNames": "Show playlist names in the left navigation menu",
        "showVideoIndex": "Show the video index in your playlists",
        "sortPlaylistNames": "Sort playlist names alphabetically",
        "tabHints": "Hints",
        "tabSettings": "Settings",
        "tabShortcuts": "Key bindings",
        "tabWhatsNew": "What's new",
        "title": "Title",
        "toggleMultiSelectMode": "Turn Multiselect on/off",
        "watched": "Watched" };
    const message = key => EN_MESSAGES[key] || "";
    const OPTIONS_HTML = "<main>\n      <div class=\"tabs\">\n        <input type=\"radio\" name=\"tabs\" id=\"whats-new\" checked=\"checked\" />\n        <input type=\"radio\" name=\"tabs\" id=\"hints\" />\n        <input type=\"radio\" name=\"tabs\" id=\"shortcuts\" />\n        <input type=\"radio\" name=\"tabs\" id=\"settings\" />\n        <nav>\n          <label for=\"whats-new\" data-text=\"tabWhatsNew\"></label>\n          <label for=\"hints\" data-text=\"tabHints\"></label>\n          <label for=\"shortcuts\" data-text=\"tabShortcuts\"></label>\n          <label for=\"settings\" data-text=\"tabSettings\"></label>\n        </nav>\n        <figure>\n          <div class=\"whats-new\">\n            <div>\n              <section data-html=\"news\"></section>\n            </div>\n          </div>\n          <div class=\"hints\">\n            <div>\n              <div>\n                <h3 data-text=\"hint100\"></h3>\n                <ul>\n                  <li data-text=\"hint101\"></li>\n                  <ul>\n                    <li data-text=\"hint101a\"></li>\n                  </ul>\n                  <li data-text=\"hint102\"></li>\n                  <li data-text=\"hint103\"></li>\n                  <li data-text=\"hint104\"></li>\n                  <li data-text=\"hint105\"></li>\n                  <li data-text=\"hint106\"></li>\n                </ul>\n                <h3 data-text=\"hint200\"></h3>\n                <ul>\n                  <li data-text=\"hint206\"></li>\n                  <li data-text=\"hint201\"></li>\n                  <li data-text=\"hint202\"></li>\n                  <li data-text=\"hint203\"></li>\n                  <ul>\n                    <li data-text=\"hint203a\"></li>\n                  </ul>\n                  <li data-text=\"hint204\"></li>\n                  <li data-text=\"hint208\"></li>\n                  <li data-text=\"hint205\"></li>\n                  <ul>\n                    <li data-text=\"hint205a\"></li>\n                  </ul>\n                  <li data-text=\"hint207\"></li>\n                  <ul>\n                    <li data-text=\"hint207a\"></li>\n                  </ul>\n                </ul>\n                <h3 data-text=\"hint300\"></h3>\n                <ul>\n                  <li data-text=\"hint301\"></li>\n                  <li data-text=\"hint302\"></li>\n                  <ul>\n                    <li data-text=\"hint302a\"></li>\n                  </ul>\n                  <li data-text=\"hint303\"></li>\n                  <li data-text=\"hint304\"></li>\n                  <ul>\n                    <li data-text=\"hint304a\"></li>\n                  </ul>\n                </ul>\n              </div>\n            </div>\n          </div>\n          <div class=\"shortcuts\">\n            <div>\n              <div>\n                <h3 data-text=\"shortcutsHeadline1\"></h3>\n                <div><kbd data-text=\"home\"></kbd></div>\n                <div data-text=\"kbFocusFirstVideo\"></div>\n                <div><kbd data-text=\"end\"></kbd></div>\n                <div data-text=\"kbFocusLastVideo\"></div>\n                <div><kbd>↑</kbd></div>\n                <div data-text=\"kbFocusAboveVideo\"></div>\n                <div><kbd>↓</kbd></div>\n                <div data-text=\"kbFocusBelowVideo\"></div>\n                <div><kbd>←</kbd> , <kbd>⇧</kbd>+<kbd>↹</kbd></div>\n                <div data-text=\"kbFocusPreviousVideo\"></div>\n                <div><kbd>→</kbd> , <kbd>↹</kbd></div>\n                <div data-text=\"kbFocusNextVideo\"></div>\n                <div><kbd data-text=\"ctrl\"></kbd>+<kbd>←</kbd></div>\n                <div data-text=\"kbFocusPreviousSelectedVideo\"></div>\n                <div><kbd data-text=\"ctrl\"></kbd>+<kbd>→</kbd></div>\n                <div data-text=\"kbFocusNextSelectedVideo\"></div>\n                <div><kbd><span class=\"space-bar\">␣</span></kbd> , <kbd>↵</kbd></div>\n                <div data-text=\"kbToggleFocusedVideo\"></div>\n                <div><kbd data-text=\"ctrl\"></kbd>+<kbd>A</kbd></div>\n                <div data-text=\"kbToggleAllVideos\"></div>\n                <div><kbd data-text=\"ctrl\"></kbd>+<kbd>C</kbd> , <kbd data-text=\"ctrl\"></kbd>+<kbd\n                    data-text=\"ins\"></kbd>\n                </div>\n                <div data-text=\"kbCopySelectedVideos\"></div>\n                <div><kbd data-text=\"ctrl\"></kbd>+<kbd>V</kbd> , <kbd>⇧</kbd>+<kbd data-text=\"ins\"></kbd></div>\n                <div data-text=\"kbPasteVideos\"></div>\n                <div><kbd data-text=\"ctrl\"></kbd>+<kbd>X</kbd> , <kbd>⇧</kbd>+<kbd data-text=\"del\"></kbd></div>\n                <div data-text=\"kbCutSelectedVideos\"></div>\n                <div><kbd data-text=\"del\"></kbd></div>\n                <div data-text=\"kbDeleteSelectedVideos\"></div>\n              </div>\n              <div>\n                <h3 data-text=\"shortcutsHeadline2\"></h3>\n                <div><kbd data-text=\"home\"></kbd></div>\n                <div data-text=\"kbFocusFirstMenuItem\"></div>\n                <div><kbd data-text=\"end\"></kbd></div>\n                <div data-text=\"kbFocusLastMenuItem\"></div>\n                <div><kbd>↑</kbd> , <kbd>←</kbd> , <kbd>⇧</kbd>+<kbd>↹</kbd></div>\n                <div data-text=\"kbFocusPreviousMenuItem\"></div>\n                <div><kbd>↓</kbd> , <kbd>→</kbd> , <kbd>↹</kbd></div>\n                <div data-text=\"kbFocusNextMenuItem\"></div>\n                <div><kbd><span class=\"space-bar\">␣</span></kbd> , <kbd>↵</kbd></div>\n                <div data-text=\"kbActivateFocusedMenuItem\"></div>\n                <div><kbd data-text=\"esc\"></kbd></div>\n                <div data-text=\"kbCloseMenu\"></div>\n              </div>\n            </div>\n          </div>\n          <div class=\"settings\"></div>\n        </figure>\n      </div>\n    </main>";
    const OPTIONS_CSS = ":root {\n  --max-width: 1100px;\n}\n\nhtml:not([dark]) {\n  --primary-color: rgb(15, 15, 15);\n  --primary-background-color: rgb(247, 247, 245);\n  --panel-color: rgb(221, 225, 231);\n  --button-color: rgb(221, 225, 231);\n  --border-color: rgb(221, 225, 231);\n  --box-shadow: -5px -5px 9px rgba(255, 255, 255, 0.45), 5px 5px 9px rgba(94, 104, 121, 0.3);\n  --box-shadow-hover: -5px -5px 9px rgba(255, 255, 255, 0.9), 5px 5px 9px rgba(94, 104, 121, 0.6);\n  --box-shadow-active: inset -3px -3px 5px rgba(255, 255, 255, 0.9), inset 3px 3px 5px rgba(94, 104, 121, 0.6);\n  --brightness: brightness(100%);\n  --brightness-hover: brightness(96%);\n  --brightness-active: brightness(92%);\n  --tab-inactive-color: rgb(179, 179, 179);\n  --tab-inactive-color-hover: rgb(204, 204, 204);\n}\nhtml[dark] {\n  --primary-color: rgb(240, 240, 240);\n  --primary-background-color: rgb(53, 53, 53);\n  --panel-color: rgb(0, 0, 0);\n  --button-color: rgb(44, 44, 44);\n  --border-color: rgb(44, 44, 44);\n  --box-shadow: 1px 1px 2px rgba(0, 255, 255, 0.4), 2px 2px 4px rgba(0, 255, 255, 0.4), 4px 4px 8px rgba(0, 255, 255, 0.4);\n  --box-shadow-active: 0px 0px 2px rgba(0, 255, 255, 0.9), 2px 2px 4px rgba(0, 255, 255, 0.9);\n  --box-shadow-hover: var(--box-shadow-active), 4px 4px 8px rgba(0, 255, 255, 0.9);\n  --brightness: brightness(90%);\n  --brightness-hover: brightness(100%);\n  --brightness-active: brightness(110%);\n  --tab-inactive-color: rgb(77, 77, 77);\n  --tab-inactive-color-hover: rgb(102, 102, 102);\n}\n\nbody {\n  font-family: \"Segoe UI\", Tahoma, sans-serif;\n  font-size: 14px;\n  color: var(--primary-color);\n  user-select: none;\n  margin: 0;\n  padding: 8px;\n}\n\nkbd {\n  font-family: inherit;\n  background-color: var(--button-color);\n  border-radius: 3px;\n  box-shadow: var(--box-shadow);\n  display: inline-block;\n  line-height: 1;\n  padding: 2px 6px;\n  margin: 0 1px;\n}\n\n#popup {\n  background-color: var(--panel-color);\n  border: 1px solid var(--border-color);\n}\n\n#options {\n  background-color: var(--primary-background-color);\n}\n\nimg {\n  pointer-events: none;\n}\n\n#popup > header {\n  padding: 8px;\n  display: flex;\n  align-items: center;\n  width: max-content;\n}\n#popup > header img {\n  vertical-align: middle;\n}\n#popup > header > span {\n  padding-left: 10px;\n}\n#popup > header > button {\n  background-color: rgb(44, 44, 44);\n  border: none;\n  padding: 0;\n  margin-left: 20px;\n  cursor: pointer;\n  border-radius: 50%;\n  box-shadow: var(--box-shadow);\n}\n#popup > header > button:hover {\n  box-shadow: var(--box-shadow-hover);\n}\n#popup > header > button:active {\n  box-shadow: var(--box-shadow-active);\n}\nhtml[dark] > #popup > header > button:active {\n  translate: 2px 2px;\n}\n\n.whats-new > div > section {\n  margin: 20px;\n}\n.whats-new > div > section > span {\n  font-size: 20px;\n  display: block;\n  padding: 3px 0;\n}\n\n.whats-new,\n.hints,\n.shortcuts {\n  padding: 20px 3px 20px 10px;\n}\n.whats-new > div,\n.hints > div,\n.shortcuts > div {\n  overflow: auto;\n  max-height: calc(100vh - 170px);\n}\n.hints > div > div,\n.shortcuts > div > div {\n  padding: 0 20px 0 10px;\n}\n\n.hints > div > div > h3 {\n  margin-block-end: 4px;\n}\n.hints > div > div > ul {\n  margin-block-start: 4px;\n  list-style-type: \"🔹  \";\n}\n.hints > div > div > ul > ul {\n  list-style-type: \"👉  \";\n}\n\n.shortcuts {\n  line-height: 19px;\n}\n.shortcuts > div > div {\n  display: grid;\n  grid-template-columns: 1fr 4fr;\n  /* grid-column-gap: 20px; */\n  grid-row-gap: 8px;\n}\n.shortcuts > div > div > h3 {\n  grid-column: span 2;\n}\n.shortcuts > div > div > div:nth-last-child(2) {\n  margin-bottom: 10px;\n}\n.shortcuts .space-bar {\n  line-height: 0;\n  font-size: 32px;\n  position: relative;\n  top: -6px;\n}\n\n.settings {\n  padding: 20px;\n}\n.settings > ul {\n  padding-inline-start: 0;\n  width: max-content;\n}\n.settings > ul > li,\n.settings > ul > div > div {\n  list-style: none;\n  border-radius: 8px;\n}\n.settings > ul > li[separator] {\n  margin-top: 10px;\n}\n.settings > ul > li:hover,\n.settings > ul > div > div:hover {\n  background-color: var(--button-color);\n  box-shadow: var(--box-shadow);\n}\n.settings > ul > li:active,\n.settings > ul > div > div:active {\n  background-color: var(--button-color);\n  box-shadow: var(--box-shadow-active);\n}\n.settings > ul > li > label,\n.settings > ul > div > div > label {\n  display: flex;\n  align-items: center;\n  padding: 0 8px;\n  cursor: pointer;\n}\n.settings > ul > li > label > input,\n.settings > ul > div > div > label > input {\n  cursor: pointer;\n}\n.settings > ul > li > label > span,\n.settings > ul > div > div > label > span {\n  padding: 0 8px 0 4px;\n}\n.settings > ul > div {\n  padding: 10px 8px;\n}\n.settings > ul > div > div > label > input {\n  margin-top: 2px;\n}\n\n:is(#options-buttons, #diagnostic-buttons) {\n  margin: 6px 14px;\n}\n:is(#options-buttons, #diagnostic-buttons) > button {\n  height: 30px;\n  margin: 6px 0;\n  font-size: 14px;\n  cursor: pointer;\n  border-radius: 4px;\n  border: none;\n  color: inherit;\n  background-color: var(--button-color);\n  box-shadow: var(--box-shadow);\n  filter: blur(0);\n  transition: all 0.2s;\n}\n:is(#options-buttons, #diagnostic-buttons) > button:hover {\n  box-shadow: var(--box-shadow-hover);\n}\n:is(#options-buttons, #diagnostic-buttons) > button:active {\n  box-shadow: var(--box-shadow-active);\n}\nhtml[dark] :is(#options-buttons, #diagnostic-buttons) > button:active {\n  translate: 2px 2px;\n}\n\nmain {\n  margin: 2em auto;\n  max-width: var(--max-width);\n  width: var(--max-width);\n}\n\n.tabs > figure {\n  margin-left: 0;\n  clear: both;\n}\n\n.tabs > input,\n.tabs > figure > div {\n  display: none;\n}\n.tabs > figure > div {\n  background-color: var(--panel-color);\n  border-radius: 0px 6px 6px 6px;\n}\n.tabs > nav > label {\n  line-height: 19px;\n  float: left;\n  padding: 15px;\n  border-top-left-radius: 6px;\n  border-top-right-radius: 6px;\n  background-color: var(--tab-inactive-color);\n  cursor: pointer;\n}\n.tabs > nav > label:hover {\n  background-color: var(--tab-inactive-color-hover);\n}\n.tabs > nav > label:active {\n  background-color: var(--panel-color);\n}\n\n#whats-new:checked ~ figure .whats-new,\n#hints:checked ~ figure .hints,\n#shortcuts:checked ~ figure .shortcuts,\n#settings:checked ~ figure .settings {\n  display: block;\n}\n#whats-new:checked ~ nav label[for=\"whats-new\"],\n#hints:checked ~ nav label[for=\"hints\"],\n#shortcuts:checked ~ nav label[for=\"shortcuts\"],\n#settings:checked ~ nav label[for=\"settings\"] {\n  background-color: var(--panel-color);\n}\n";
    const ACTION_ICONS = { "24": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAABFUlEQVR4nLSWOw6CQBCGZwlq7H006gX0JNrQWGvFCezUSu28gKW2NjTGixgvAI2P3gcJyEjWwAKyZHe/hAC75PuXGQLowFAZn/u+722CwxaI4RCfmIQdLY9OtgQ5xdZTBmXJkbYGitGCkvi4gSBzowGrYTMxroMEUD4z6r/z6f4iL4CVP1wvNi8UwMoX1hWW1i12TW6Ts2rLI0f0IiukteWV5wZEmQxq8HTDhy0qR3GWPDcAV4ZNoyWKiun8P3luALI+3L97tg88cq6AtBBeOXcADamWwoeOV14oAMGVF0X9yw4UkxbggDzsRAB+5nACxLEJIWaiya9d9xjsOiAJ5T3AO8Cat2R81ZD3thf7kdAk1jyVDwAAAP//DaIV8wAAAAZJREFUAwAFjWoDbkrBGAAAAABJRU5ErkJggg==", "48": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAB/ElEQVR4nOyZu07DMBSGj5OA6ABIFZeFF+AiYOMROrB0QQwMvAQDFTABG4JXgIoJGLowlZeoxASsDNwqAUMppQT/tEEoUuJcbOyKfFKVNHGl74/jY6t2KAK5ldpE27EP+GmBfwZJL6/kUpVZ1nrzcOqaiVp35Wv8NE9mUbfdj1lH1Kr75E2TB/k2s/eFAajz2hgKK0QJoPudD2PYoh4nC6Abp3/10v194f1oRlhaVbNVHKOBPkYbp3fCtlEG8Z8C+c3i6M93UQijAvjl1xZHvo9hIYwJ4Jf3EIUwIkCQvEej9Rl4T3sAkfx25Z52Kg+B97UGSCsPtAWQIQ+kTGSQ2V0aj9VehjxI3QNx67ZMeZAqQNy6LVseJA4Qt26rkAeJA4TVZn8IVfIgcYC980fK9VmBYgjx1uqsE8PkIZ5UHqQaA3hy6ImgChQm7v0+jTxIXYXQEyBOGQUy5IGUiSxuCFnyQNpMHDWETHkgdSkhCiFbHkhfCwWFUCEPlCzm/CFUyQNlq1FvngCq5IHS5TSevGqyP7Z0kwXQzb8I8ELm8iwO4NIFmUtVGICRXeKHJzKPOmuzkjBAszx5xXcD53hXnJAZrxMczrj8QvN4+ibSTNwoz9/ywzIZSFZGddP7e2TUGRRD3gX/npluRHt2luF1XohlcJ2PhGVgnY/FFwAAAP//A9XghwAAAAZJREFUAwAct+K8wiMFFQAAAABJRU5ErkJggg==" };
    const api = globalThis.chrome;
    const LOG_KEY = "msfyDiagnostics";
    const DIAG_EVENT = "msfy-v410-diagnostic";
    const VALID_CODES = new Set(["INIT_REQUEST",
        "INIT_READY",
        "INIT_FAILED",
        "SESSION_NOT_READY",
        "DIALOG_NO_FIELD",
        "SERVICE_UNAVAILABLE",
        "SERVICE_NO_PROMISE",
        "SERVICE_FAILED",
        "SERVICE_REQUEST",
        "SERVICE_RESPONSE",
        "COMMAND_UNAVAILABLE",
        "COMMAND_DISPATCH",
        "ACTION_EVENT_FAILED",
        "DOM_WAIT_TIMEOUT",
        "MESSAGE_FAILED",
        "CONTINUATION_UNKNOWN",
        "BUNDLE_CONTENT",
        "BUNDLE_WORKER",
        "PRIVACY_CLEANUP_FAILED",
        "INSTALL_MIGRATION_FAILED",
        "OPTIONS_INIT_FAILED",
        "BRIDGE_REJECTED",
        "CLIPBOARD_STORED",
        "CLIPBOARD_FAILED",
        "CLIPBOARD_READ",
        "CLIPBOARD_LEGACY_CLEARED",
        "BUNDLE_OPTIONS",
        "ICON_FAILED",
        "AUTH_MISSING",
        "CONFIG_MISSING",
        "READ_REQUEST",
        "READ_RESPONSE",
        "READ_FAILED",
        "HTTP_LIMIT",
        "HTTP_AUTH",
        "HTTP_FAILED",
        "REQUEST_TIMEOUT",
        "RESPONSE_REJECTED",
        "WRITE_ACK",
        "WRITE_UNCERTAIN",
        "WRITE_BUSY",
        "RENDER_DATA_UNKNOWN",
        "CONTINUATION_LOOP",
        "INITIAL_PAGE_UNKNOWN",
        "SELECTION_INVALID",
        "REFRESH_FAILED",
        "DIALOG_LAYOUT_UNKNOWN",
        "DOM_SCAN_ACTIVE",
        "DOM_SCAN_FAILED",
        "SELECTION_UNMOUNTED",
        "RENDER_RECYCLED",
        "BATCH_START",
        "BATCH_ACK",
        "BATCH_PAUSED",
        "BATCH_RESUMED",
        "BATCH_STOPPED",
        "BATCH_UNCERTAIN",
        "BATCH_COMPLETE",
        "BATCH_VERIFY_OK",
        "BATCH_VERIFY_FAILED",
        "BATCH_CONTEXT_CHANGED",
        "BATCH_CONFIG_INVALID",
        "MAIN_BOOT_FAILED",
        "INIT_BRIDGE_READY",
        "INIT_BRIDGE_FAILED",
        "INIT_OPTIONS_READY",
        "INIT_ACCOUNT_REQUEST",
        "INIT_ACCOUNT_CONFIRMED",
        "INIT_ACCOUNT_FAILED",
        "INIT_OPTIONAL_FAILED",
        "INIT_CSS_RULE_FAILED",
        "TOGGLE_MOUNTED",
        "TOGGLE_FALLBACK",
        "TOGGLE_MOUNT_FAILED",
        "INIT_RETRY",
        "INIT_POLICY_FAILED",
        "BRIDGE_INJECT_REQUEST",
        "BRIDGE_INJECT_RESULT",
        "BRIDGE_INJECT_FAILED",
        "BRIDGE_MAIN_MISSING",
        "MAIN_ENTRY",
        "MAIN_LISTENERS_READY",
        "MAIN_STARTED",
        "MAIN_DUPLICATE",
        "MAIN_INIT_STATE",
        "MAIN_EXCEPTION",
        "MAIN_OPTIONS_REQUEST",
        "CONTENT_OPTIONS_REQUEST",
        "CONTENT_OPTIONS_SENT",
        "CONTENT_OPTIONS_FAILED",
        "COMMAND_RECEIVED",
        "COMMAND_FORWARDED",
        "COMMAND_FAILED",
        "CONTENT_COMMAND",
        "MAIN_COMMAND",
        "TOGGLE_REQUEST",
        "MODE_CHANGED",
        "MODE_FAILED",
        "SELECTION_SCAN",
        "FILTER_UNWATCHED",
        "FILTER_FAILED",
        "BATCH_SETTINGS",
        "DIAG_DELIVERY_FAILED",
        "CONTENT_BOOT_FAILED",
        "WORKER_CONNECT",
        "CONTENT_CONNECT_FAILED"]);
    const BUILD = "4.10", LOG_LIMIT = 2000, FALLBACK_KEY = "msfyDiagFallback:";
    const randomId = () => {
        try {
            return crypto.randomUUID();
        }
        catch (_) {
            return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12);
        }
    };
    const instanceId = randomId();
    let eventSeq = 0;
    const SAFE_FIELDS = new Set(["stage",
        "reason",
        "errorType",
        "property",
        "line",
        "column",
        "readyState",
        "body",
        "app",
        "loggedIn",
        "options",
        "ready",
        "busy",
        "policy",
        "handler",
        "attempt",
        "active",
        "mounted",
        "selected",
        "total",
        "confirmed",
        "uncertain",
        "batch",
        "batches",
        "count",
        "ok",
        "mode",
        "frame",
        "bridge",
        "role",
        "watched",
        "scheduled",
        "unknown",
        "excluded",
        "excludeScheduled",
        "size",
        "delay",
        "metadata",
        "dom"]);
    function safeDetails(value) {
        const result = {};
        if (!value || typeof value !== "object")
            return result;
        for (const [key, item] of Object.entries(value)) {
            if (!SAFE_FIELDS.has(key))
                continue;
            if (typeof item === "boolean" || item === null || typeof item === "number" && Number.isFinite(item) && Math.abs(item) <= 1e9)
                result[key] = item;
            else if (typeof item === "string" && /^[A-Za-z0-9_ -]{1,60}$/.test(item))
                result[key] = item;
        }
        return result;
    }
    function safeError(err) {
        const errorType = typeof err?.name === "string" && /^[A-Za-z]{1,40}$/.test(err.name) ? err.name : "Error";
        const text = typeof err?.message === "string" ? err.message : "";
        const reason = /Cannot access|permission|not allowed|host permission/i.test(text) ? "permission" : /frame|document.*not found|tab.*closed/i.test(text) ? "target_unavailable" : /serialize|function.*argument/i.test(text) ? "serialization" : /Receiving end does not exist|message port closed/i.test(text) ? "message_channel" : /timed out|timeout/i.test(text) ? "timeout" : /trusted.?types|policy/i.test(text) ? "trusted_types" : /429/.test(text) ? "http_429" : /401|403/.test(text) ? "http_auth" : /not defined/i.test(text) ? "reference" : /Cannot read properties|is not a function/i.test(text) ? "type_error" : "other";
        const line = String(err?.stack || "").match(/(?:multiselect\.js|<anonymous>):(\d+):(\d+)/), property = text.match(/(?:reading ['"]([A-Za-z_$][\w$]{0,40})['"]|^([A-Za-z_$][\w$]{0,40}) is not defined)/);
        return { ...(line ? { line: +line[1], column: +line[2] } : {}), ...(property ? { property: property[1] || property[2] } : {}), errorType, reason };
    }
    function eventRecord(code, role, details, bridge = instanceId) {
        return { code, role, bridge, eventId: instanceId + ":" + ++eventSeq, details: safeDetails(details), time: new Date().toISOString() };
    }
    const role = typeof document === "undefined" ? "worker" : location.protocol === "chrome-extension:" ? "options" : "isolated";
    let fallbackQueue = Promise.resolve();
    function fallbackRecord(record) {
        if (!api?.storage?.local)
            return;
        const key = FALLBACK_KEY + instanceId;
        fallbackQueue = fallbackQueue.catch(() => { }).then(async () => {
            const all = await api.storage.local.get(null), old = Array.isArray(all[key]) ? all[key] : [];
            old.push({ ...record, details: safeDetails(record.details) }, eventRecord("DIAG_DELIVERY_FAILED", role, { stage: "direct_storage" }, record.bridge));
            await api.storage.local.set({ [key]: old.slice(-200) });
            const keys = Object.keys(all).filter(k => k.startsWith(FALLBACK_KEY) && k !== key).sort((a, b) => String(all[b]?.at?.(-1)?.time || "").localeCompare(String(all[a]?.at?.(-1)?.time || "")));
            if (keys.length > 19)
                await api.storage.local.remove(keys.slice(19));
        }).catch(() => { console.warn("Multiselect: diagnostic storage unavailable"); });
    }
    function sendDiagnostic(record) {
        if (!api?.runtime?.id)
            return Promise.resolve(false);
        const send = () => api.runtime.sendMessage({ type: "msfy-diagnostic", record });
        return Promise.resolve().then(send).then(ack => ack?.ok === true).catch(() => false).then(async (ok) => {
            if (ok)
                return true;
            await new Promise(resolve => setTimeout(resolve, 200));
            try {
                if ((await send())?.ok === true)
                    return true;
            }
            catch (_) { }
            fallbackRecord(record);
            return false;
        });
    }
    const diagnostic = (code, details) => {
        if (VALID_CODES.has(code))
            void sendDiagnostic(eventRecord(code, role, details));
    };
    function installStyle(css) {
        const el = document.createElement("style");
        el.textContent = css;
        (document.head || document.documentElement).appendChild(el);
    }
    function addDiagnosticControls(parent) {
        const block = document.createElement("section");
        block.id = "diagnostic-buttons";
        const title = document.createElement("strong");
        title.textContent = "Diagnostics (local, last 2000 events)";
        block.append(title, document.createElement("br"));
        const button = document.createElement("button");
        button.textContent = "Export diagnostic log";
        button.onclick = async () => {
            const result = await api.storage.local.get(null);
            const fallback = Object.keys(result).filter(k => k.startsWith(FALLBACK_KEY)).flatMap(k => Array.isArray(result[k]) ? result[k] : []);
            const seen = new Set();
            const events = [...(Array.isArray(result[LOG_KEY]) ? result[LOG_KEY] : []), ...fallback].filter(entry => {
                if (!entry.eventId)
                    return true;
                if (seen.has(entry.eventId))
                    return false;
                seen.add(entry.eventId);
                return true;
            }).sort((a, b) => String(a.time).localeCompare(String(b.time)));
            const blob = new Blob([JSON.stringify({ version: BUILD, eventCount: events.length, fallbackCount: fallback.length, events }, null, 2)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "Multiselect_" + BUILD.replace(/\./g, "_") + "_diagnostics_" + new Date().toISOString().replace(/[:.]/g, "-") + ".json";
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 2000);
        };
        const clear = document.createElement("button");
        clear.textContent = "Clear log";
        clear.onclick = async () => { await api.runtime.sendMessage({ type: "msfy-clear-diagnostics" }); clear.textContent = "Cleared"; setTimeout(() => clear.textContent = "Clear log", 1500); };
        block.append(button, document.createElement("br"), clear);
        parent.append(block);
    }
    // Bridge validation is duplicated inside pageEntrypoint because executeScript serializes it independently.
    const MAX_CLIPBOARD_IDS = 50000, MAX_BRIDGE_BYTES = 800000;
    const OPTION_DEFAULTS = Object.freeze({ showVideoIndex: false, preserveSelection: false, sortPlaylistNames: false, showPlaylistNames: false, noRemovalConfirmation: false, findDuplicatesBackwards: false, customMenuWidth: false, oldAddToPlaylist: false, collapsed: false, positioning: "center", callout: 0, menuWidth: 240 });
    const record = value => value !== null && typeof value === "object" && !Array.isArray(value);
    const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
    const safeClipboardIds = value => Array.isArray(value) && value.length <= MAX_CLIPBOARD_IDS && value.every(id => typeof id === "string" && /^[A-Za-z0-9_-]{11}$/.test(id));
    function cleanOption(key, value) {
        if (own(OPTION_DEFAULTS, key) && typeof OPTION_DEFAULTS[key] === "boolean")
            return typeof value === "boolean" ? value : undefined;
        if (key === "positioning")
            return ["left", "center", "custom"].includes(value) ? value : undefined;
        if (key === "callout")
            return Number.isInteger(value) && value >= 0 && value <= 7 ? value : undefined;
        if (key === "menuWidth")
            return Number.isFinite(value) && value >= 240 && value <= 500 ? value : undefined;
        if (key === "barPosition" || key === "filterPosition")
            return record(value) && Number.isFinite(value.x) && Number.isFinite(value.y) && Math.abs(value.x) <= 100000 && Math.abs(value.y) <= 100000 ? { x: value.x, y: value.y } : undefined;
        return undefined;
    }
    function cleanOptions(input) {
        const out = {};
        if (!record(input))
            return out;
        for (const [key, value] of Object.entries(input)) {
            const cleaned = cleanOption(key, value);
            if (cleaned !== undefined)
                out[key] = cleaned;
        }
        return out;
    }
    function readEnvelope(event, bridgeId, direction, last) {
        if (typeof event?.detail !== "string" || event.detail.length > MAX_BRIDGE_BYTES)
            return null;
        try {
            const msg = JSON.parse(event.detail);
            if (!record(msg) || msg.bridge !== bridgeId || msg.direction !== direction || !Number.isSafeInteger(msg.seq) || msg.seq <= last || typeof msg.type !== "string" || msg.type.length > 40)
                return null;
            return msg;
        }
        catch (_) {
            return null;
        }
    }
    const CLIPBOARD_KEY = "msfyClipboard";
    const LEGACY_PRIVATE_KEYS = Object.freeze(["donate", "handle", "average", "blacklisted"]);
    async function purgeLegacyPrivateData() {
        try {
            await api.storage.local.remove([...LEGACY_PRIVATE_KEYS]);
        }
        catch (_) {
            diagnostic("PRIVACY_CLEANUP_FAILED", { stage: "legacy_storage" });
        }
    }
    function runBackground() {
        void purgeLegacyPrivateData();
        let logQueue = Promise.resolve();
        const validId = value => typeof value === "string" && /^[A-Za-z0-9:_-]{1,100}$/.test(value);
        function append(input, sender) {
            const record = typeof input === "string" ? eventRecord(input, "worker") : input;
            if (!record || !VALID_CODES.has(record.code) || !["worker", "options", "isolated", "main"].includes(record.role))
                return Promise.resolve(false);
            const row = { time: new Date().toISOString(), code: record.code, role: record.role, bridge: validId(record.bridge) ? record.bridge : "unknown", eventId: validId(record.eventId) ? record.eventId : randomId(), details: safeDetails(record.details) };
            if (Number.isInteger(sender?.tab?.id))
                row.tab = sender.tab.id;
            if (Number.isInteger(sender?.frameId))
                row.frame = sender.frameId;
            if (typeof record.time === "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(record.time))
                row.eventTime = record.time;
            logQueue = logQueue.catch(() => { }).then(async () => {
                const stored = await api.storage.local.get(LOG_KEY);
                const events = Array.isArray(stored[LOG_KEY]) ? stored[LOG_KEY] : [];
                if (!events.some(item => item.eventId === row.eventId)) {
                    events.push(row);
                    await api.storage.local.set({ [LOG_KEY]: events.slice(-LOG_LIMIT) });
                }
            });
            return logQueue.then(() => true, () => false);
        }
        function isYouTubeSender(sender) {
            if (sender?.id !== api.runtime.id || sender.frameId !== 0 || !Number.isInteger(sender.tab?.id))
                return false;
            try {
                const url = new URL(sender.url);
                return url.protocol === "https:" && url.hostname === "www.youtube.com" && !url.port && !url.username && !url.password;
            }
            catch (_) {
                return false;
            }
        }
        const injectionPending = new Map();
        async function injectMain(sender, bridge) {
            if (!validId(bridge))
                return { ok: false, reason: "invalid_bridge" };
            if (!isYouTubeSender(sender))
                return { ok: false, reason: "invalid_target" };
            const key = sender.documentId || sender.tab.id + ":" + bridge;
            if (injectionPending.has(key))
                return injectionPending.get(key);
            const work = (async () => {
                await append(eventRecord("BRIDGE_INJECT_REQUEST", "worker", { stage: "execute_script" }, bridge), sender);
                try {
                    const target = { tabId: sender.tab.id, ...(sender.documentId ? { documentIds: [sender.documentId] } : { frameIds: [0] }) };
                    const list = await api.scripting.executeScript({ target, world: "MAIN", injectImmediately: true, func: pageEntrypoint, args: [EN_MESSAGES, bridge, [...VALID_CODES]] });
                    const result = list?.[0]?.result;
                    const ok = result?.ok === true;
                    await append(eventRecord("BRIDGE_INJECT_RESULT", "worker", { ok, stage: ok ? "main_returned" : "main_failed", reason: result?.reason }, bridge), sender);
                    return { ok, reason: result?.reason || (!ok ? "empty_result" : undefined) };
                }
                catch (err) {
                    const info = safeError(err);
                    await append(eventRecord("BRIDGE_INJECT_FAILED", "worker", info, bridge), sender);
                    return { ok: false, reason: info.reason };
                }
            })();
            injectionPending.set(key, work);
            try {
                return await work;
            }
            finally {
                injectionPending.delete(key);
            }
        }
        api.runtime.onMessage.addListener((msg, sender, respond) => {
            if (sender.id !== api.runtime.id)
                return;
            if (msg?.type === "msfy-diagnostic") {
                append(msg.record, sender).then(ok => respond({ ok }), () => respond({ ok: false }));
                return true;
            }
            if (msg?.type === "msfy-open-shortcuts" || msg?.type === "msfy-open-options") {
                if (!isYouTubeSender(sender)) {
                    respond({ ok: false });
                    return;
                }
                if (msg.type === "msfy-open-options" && msg.tab !== "settings") {
                    respond({ ok: false });
                    return;
                }
                const work = async () => {
                    if (msg.type === "msfy-open-shortcuts")
                        await api.tabs.create({ url: "chrome://extensions/shortcuts", active: true });
                    else {
                        await api.runtime.openOptionsPage();
                        setTimeout(() => {
                            try {
                                Promise.resolve(api.runtime.sendMessage({ type: "options-tab", value: "settings" })).catch(() => { });
                            }
                            catch (_) { }
                        }, 100);
                    }
                };
                work().then(() => respond({ ok: true }), () => respond({ ok: false }));
                return true;
            }
            if (msg?.type === "msfy-start-main") {
                injectMain(sender, msg.bridge).then(respond, () => respond({ ok: false, reason: "other" }));
                return true;
            }
            if (msg?.type === "msfy-clear-diagnostics" && sender.url?.startsWith(api.runtime.getURL(""))) {
                logQueue = logQueue.catch(() => { }).then(async () => { const all = await api.storage.local.get(null); await api.storage.local.remove([LOG_KEY, ...Object.keys(all).filter(k => k.startsWith(FALLBACK_KEY))]); });
                logQueue.then(() => respond(true), () => respond(false));
                return true;
            }
        });
        append("BUNDLE_WORKER");
        async function setEmbeddedIcon() {
            try {
                const imageData = {};
                for (const [size, url] of Object.entries(ACTION_ICONS)) {
                    const bitmap = await createImageBitmap(await (await fetch(url)).blob());
                    const canvas = new OffscreenCanvas(+size, +size);
                    const ctx = canvas.getContext("2d");
                    ctx.drawImage(bitmap, 0, 0, +size, +size);
                    imageData[size] = ctx.getImageData(0, 0, +size, +size);
                    bitmap.close();
                }
                await api.action.setIcon({ imageData });
            }
            catch (err) {
                append("ICON_FAILED");
            }
        }
        setEmbeddedIcon();
        // Worker lifecycle and command routing. Keep migrations for upgrades from the original extension.
        function versionBefore(value, major, minor) {
            const [a = 0, b = 0] = String(value || "0").split(".").map(Number);
            return a < major || (a === major && b < minor);
        }
        api.action.disable();
        api.runtime.onConnect.addListener(port => {
            if (isYouTubeSender(port.sender)) {
                append(eventRecord("WORKER_CONNECT", "worker", { ok: true }), port.sender);
                api.action.enable(port.sender.tab.id);
            }
        });
        api.runtime.onInstalled.addListener(async (event) => {
            try {
                if (event.reason === api.runtime.OnInstalledReason.INSTALL) {
                    await api.runtime.openOptionsPage();
                }
                else if (event.reason === api.runtime.OnInstalledReason.UPDATE) {
                    const version = event.previousVersion;
                    if (versionBefore(version, 3, 0))
                        await api.storage.local.remove(["hideOnHome", "hideOnTrending", "hideOnSubscriptions", "hideOnLibrary", "hideOnHistory", "hideOnChannel", "hideOnPlaylist", "hideOnWatch", "hideOnResults", "transparentBackgroundColor", "showOnHover"]);
                    if (versionBefore(version, 3, 4)) {
                        await api.storage.local.remove("blockAds");
                        const old = await api.storage.local.get("actionBarLeft");
                        if (old.actionBarLeft)
                            await api.storage.local.set({ positioning: "left" });
                        await api.storage.local.remove("actionBarLeft");
                    }
                    if (versionBefore(version, 3, 6))
                        await api.storage.local.remove("counts");
                    await api.runtime.openOptionsPage();
                }
            }
            catch (err) {
                diagnostic("INSTALL_MIGRATION_FAILED", safeError(err));
            }
        });
        api.commands.onCommand.addListener(async (command, tab) => {
            if (command !== "toggleMultiSelectMode")
                return;
            await append(eventRecord("COMMAND_RECEIVED", "worker", { stage: "toggle" }));
            try {
                const target = tab || (await api.tabs.query({ active: true, lastFocusedWindow: true }))[0];
                if (!Number.isInteger(target?.id))
                    throw Error("No target tab");
                await api.tabs.sendMessage(target.id, { type: "command", value: command });
                await append(eventRecord("COMMAND_FORWARDED", "worker", { ok: true }), { tab: target });
            }
            catch (err) {
                await append(eventRecord("COMMAND_FAILED", "worker", safeError(err)));
            }
        });
    }
    function runContent() {
        let mainSeen = false, injectionStarted = false, diagWindow = 0, diagCount = 0;
        window.addEventListener(DIAG_EVENT, event => {
            try {
                if (typeof event.detail !== "string" || event.detail.length > 4000)
                    return;
                const now = Date.now();
                if (now - diagWindow > 60000) {
                    diagWindow = now;
                    diagCount = 0;
                }
                if (++diagCount > 600)
                    return;
                const rec = JSON.parse(event.detail);
                if (rec?.bridge !== instanceId || !VALID_CODES.has(rec.code) || rec.role !== "main")
                    return;
                if (rec.code === "MAIN_ENTRY" || rec.code === "MAIN_STARTED")
                    mainSeen = true;
                void sendDiagnostic({ ...rec, details: safeDetails(rec.details) });
            }
            catch (_) { }
        }, true);
        async function startMain() {
            if (injectionStarted)
                return;
            injectionStarted = true;
            diagnostic("BRIDGE_INJECT_REQUEST", { stage: "isolated_request" });
            try {
                const result = await api.runtime.sendMessage({ type: "msfy-start-main", bridge: instanceId });
                diagnostic(result?.ok ? "BRIDGE_INJECT_RESULT" : "BRIDGE_INJECT_FAILED", { ok: !!result?.ok, reason: result?.reason, stage: "isolated_response" });
            }
            catch (err) {
                diagnostic("BRIDGE_INJECT_FAILED", safeError(err));
            }
            setTimeout(() => {
                if (!mainSeen)
                    diagnostic("BRIDGE_MAIN_MISSING", { stage: "no_main_hello" });
            }, 4000);
        }
        diagnostic("BUNDLE_CONTENT");
        {
            const e = window, t = document, o = api;
            if (t.querySelector("html[data-cast-api-enabled]") && location.pathname.startsWith("/embed/"))
                return;
            if ("404 Not Found" === t.title)
                return;
            const fromContent = "msfy-from-content", fromMain = "msfy-from-main";
            let outSeq = 0, inSeq = 0, optionsPending = false, clipboardQueue = Promise.resolve(), closed = false;
            let rateStart = 0, rateCount = 0, lastReject = 0, readUntil = 0, writeUntil = 0, openUntil = 0;
            const send = (type, value = null) => {
                if (!closed)
                    e.dispatchEvent(new CustomEvent(fromContent, { detail: JSON.stringify({ bridge: instanceId, direction: "content", seq: ++outSeq, type, value }) }));
            };
            function rejected(stage) {
                const now = Date.now();
                if (!lastReject || now - lastReject > 5000) {
                    lastReject = now;
                    diagnostic("BRIDGE_REJECTED", { stage });
                }
            }
            function gesture(event) {
                if (!event.isTrusted)
                    return;
                const target = event.target, now = Date.now(), key = String(event.key || "").toLowerCase();
                const keyboard = event.type === "keydown", accept = event.type === "click" || keyboard && (key === "enter" || key === " ");
                const inTarget = selector => !!target?.closest?.(selector);
                const activeKeyboard = keyboard && !!t.querySelector('[id^="msfy-toggle-bar-button"] > button[aria-pressed="true"]') && !inTarget('input:not([type="checkbox"]),textarea,[contenteditable="true"]');
                if (activeKeyboard && ((event.ctrlKey && !event.altKey && !event.shiftKey && key === "v") || (event.shiftKey && !event.ctrlKey && !event.altKey && key === "insert")) || accept && inTarget("#msfy-action-paste"))
                    readUntil = now + 1500;
                if (activeKeyboard && event.ctrlKey && !event.altKey && !event.shiftKey && ["c", "x", "insert"].includes(key) ||
                    accept && inTarget("#msfy-action-copy,#msfy-action-cut,#msfy-clear-clipboard,#msfy-system-paste,#msfy-import-videos") ||
                    event.type === "change" && inTarget("#msfy-import-file"))
                    writeUntil = now + 120000;
                if (accept && inTarget("#msfy-options-page,#msfy-callout #shortcuts"))
                    openUntil = now + 1500;
            }
            e.addEventListener("click", gesture, true);
            e.addEventListener("keydown", gesture, true);
            e.addEventListener("change", gesture, true);
            function connect() {
                if (closed)
                    return;
                try {
                    const port = o.runtime.connect();
                    port.onDisconnect.addListener(() => {
                        if (!o.runtime.id)
                            destroy();
                        else
                            setTimeout(connect, 100);
                    });
                }
                catch (err) {
                    diagnostic("CONTENT_CONNECT_FAILED", safeError(err));
                }
            }
            connect();
            async function clipboardIds() {
                const stored = await o.storage.local.get(CLIPBOARD_KEY);
                const ids = stored[CLIPBOARD_KEY];
                return safeClipboardIds(ids) ? ids : [];
            }
            async function clipboardStatus() {
                try {
                    send("clipboard-status", { count: (await clipboardIds()).length });
                }
                catch (_) {
                    diagnostic("CLIPBOARD_FAILED", { stage: "status" });
                    send("clipboard-status", { count: 0 });
                }
            }
            function queueClipboard(action) {
                clipboardQueue = clipboardQueue.catch(() => { }).then(action).catch(() => { diagnostic("CLIPBOARD_FAILED", { stage: "storage" }); return clipboardStatus(); });
                return clipboardQueue;
            }
            async function sendOptions() {
                if (optionsPending || closed)
                    return;
                optionsPending = true;
                try {
                    const keys = [...Object.keys(OPTION_DEFAULTS), "barPosition", "filterPosition", "dark"];
                    const stored = await o.storage.local.get(keys), options = cleanOptions(stored);
                    const dark = t.documentElement.hasAttribute("dark");
                    if (dark !== (stored.dark || false))
                        await o.storage.local.set({ dark });
                    await clipboardQueue;
                    let count = 0;
                    try {
                        count = (await clipboardIds()).length;
                    }
                    catch (_) {
                        diagnostic("CLIPBOARD_FAILED", { stage: "initial_read" });
                    }
                    send("data", { options, count });
                    diagnostic("CONTENT_OPTIONS_SENT");
                }
                catch (err) {
                    diagnostic("CONTENT_OPTIONS_FAILED", safeError(err));
                }
                finally {
                    optionsPending = false;
                }
            }
            function receive(event) {
                if (closed)
                    return;
                const now = Date.now();
                if (now - rateStart > 10000) {
                    rateStart = now;
                    rateCount = 0;
                }
                if (++rateCount > 180) {
                    rejected("rate");
                    return;
                }
                const msg = readEnvelope(event, instanceId, "main", inSeq);
                if (!msg) {
                    rejected("envelope");
                    return;
                }
                inSeq = msg.seq;
                const { type, value } = msg;
                if (type === "data") {
                    if (value !== null)
                        return rejected("data");
                    diagnostic("CONTENT_OPTIONS_REQUEST");
                    void sendOptions();
                    return;
                }
                if (type === "clipboard-set") {
                    if (!(value === null || safeClipboardIds(value)) || now > writeUntil || !writeUntil) {
                        rejected("clipboard_write");
                        return void clipboardStatus();
                    }
                    writeUntil = 0;
                    const ids = value === null ? [] : [...value];
                    void queueClipboard(async () => {
                        try {
                            if (ids.length)
                                await o.storage.local.set({ [CLIPBOARD_KEY]: ids });
                            else
                                await o.storage.local.remove(CLIPBOARD_KEY);
                            diagnostic("CLIPBOARD_STORED", { count: ids.length });
                        }
                        finally {
                            await clipboardStatus();
                        }
                    });
                    return;
                }
                if (type === "clipboard-read") {
                    if (!record(value) || typeof value.requestId !== "string" || !/^[A-Za-z0-9_-]{1,80}$/.test(value.requestId))
                        return rejected("clipboard_request");
                    const requestId = value.requestId;
                    if (now > readUntil || !readUntil) {
                        rejected("clipboard_gesture");
                        return send("clipboard-result", { requestId, ok: false });
                    }
                    readUntil = 0;
                    void queueClipboard(async () => {
                        try {
                            const ids = await clipboardIds();
                            send("clipboard-result", { requestId, ok: true, ids });
                            diagnostic("CLIPBOARD_READ", { count: ids.length });
                        }
                        catch (_) {
                            send("clipboard-result", { requestId, ok: false });
                            diagnostic("CLIPBOARD_FAILED", { stage: "read" });
                        }
                    });
                    return;
                }
                if (["barPosition", "callout", "collapsed", "filterPosition", "menuWidth"].includes(type)) {
                    const cleaned = cleanOption(type, value);
                    if (cleaned === undefined)
                        return rejected("option");
                    o.storage.local.set({ [type]: cleaned }).catch(() => diagnostic("BRIDGE_REJECTED", { stage: "option_storage" }));
                    return;
                }
                if (type === "shortcuts" || type === "options-tab") {
                    if (now > openUntil || !openUntil || (type === "shortcuts" ? value !== null : value !== "settings"))
                        return rejected("navigation");
                    openUntil = 0;
                    o.runtime.sendMessage(type === "shortcuts" ? { type: "msfy-open-shortcuts" } : { type: "msfy-open-options", tab: "settings" }).catch(() => diagnostic("BRIDGE_REJECTED", { stage: "navigation_failed" }));
                    return;
                }
                rejected("unknown_type");
            }
            function runtimeCommand(msg, sender) {
                if (sender?.id !== o.runtime.id || msg?.type !== "command" || msg.value !== "toggleMultiSelectMode")
                    return;
                diagnostic("CONTENT_COMMAND", { stage: "toggle" });
                send("command", msg.value);
            }
            function changes(changeSet, area) {
                if (area !== "local" || !record(changeSet))
                    return;
                if (own(changeSet, CLIPBOARD_KEY))
                    void clipboardStatus();
                const filtered = {};
                for (const [key, change] of Object.entries(changeSet)) {
                    if (!record(change))
                        continue;
                    const value = own(change, "newValue") ? change.newValue : OPTION_DEFAULTS[key];
                    const cleaned = cleanOption(key, value);
                    if (cleaned !== undefined)
                        filtered[key] = cleaned;
                }
                if (Object.keys(filtered).length)
                    send("options-changed", filtered);
            }
            function destroy() {
                send("destroy");
                closed = true;
                e.removeEventListener(fromMain, receive, true);
                e.removeEventListener("click", gesture, true);
                e.removeEventListener("keydown", gesture, true);
                e.removeEventListener("change", gesture, true);
                o.runtime.onMessage.removeListener(runtimeCommand);
                o.storage.onChanged.removeListener(changes);
            }
            e.addEventListener(fromMain, receive, true);
            o.runtime.onMessage.addListener(runtimeCommand);
            o.storage.onChanged.addListener(changes);
            diagnostic("INIT_BRIDGE_READY");
            startMain();
        }
    }
    function runOptions() {
        installStyle(OPTIONS_CSS);
        const doc = document;
        const popup = location.pathname === "/popup.html";
        if (location.pathname.endsWith("/options.html"))
            doc.body.innerHTML = OPTIONS_HTML;
        diagnostic("BUNDLE_OPTIONS");
        const title = message("extensionName") || "Multiselect for YouTube";
        const settings = doc.querySelector(".settings");
        if (!settings) {
            diagnostic("OPTIONS_INIT_FAILED", { stage: "missing_settings" });
            return;
        }
        const definitions = ["showVideoIndex", "preserveSelection", "sortPlaylistNames", "showPlaylistNames", "noRemovalConfirmation", "findDuplicatesBackwards", "customMenuWidth", "oldAddToPlaylist"].map(id => ({ id, default: OPTION_DEFAULTS[id] }));
        definitions.push({ id: "positioning", default: OPTION_DEFAULTS.positioning, group: [{ id: "bottomCenter", value: "center" }, { id: "bottomLeft", value: "left" }, { id: "custom", value: "custom" }] });
        const byId = new Map(definitions.map(item => [item.id, item]));
        const label = key => `<span>${message(key) || key}</span>`;
        function applySetting(definition, raw) {
            const value = cleanOption(definition.id, raw) ?? definition.default;
            const input = doc.getElementById(definition.group ? definition.group.find(item => item.value === value)?.id : definition.id);
            if (input)
                input.checked = definition.group ? true : value;
        }
        async function saveSetting(event) {
            const input = event.target;
            if (input?.name === "tabs")
                return;
            const key = input?.type === "radio" ? input.name : input?.id;
            const definition = byId.get(key);
            if (!definition)
                return;
            const value = cleanOption(key, input.type === "radio" ? input.value : input.checked);
            if (value === undefined)
                return;
            try {
                if (value === definition.default)
                    await api.storage.local.remove(key);
                else
                    await api.storage.local.set({ [key]: value });
            }
            catch (err) {
                diagnostic("OPTIONS_INIT_FAILED", { ...safeError(err), stage: "save_setting" });
            }
        }
        function renderHeading() {
            if (popup) {
                const header = doc.createElement("header");
                header.innerHTML = `<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAABFUlEQVR4nLSWOw6CQBCGZwlq7H006gX0JNrQWGvFCezUSu28gKW2NjTGixgvAI2P3gcJyEjWwAKyZHe/hAC75PuXGQLowFAZn/u+722CwxaI4RCfmIQdLY9OtgQ5xdZTBmXJkbYGitGCkvi4gSBzowGrYTMxroMEUD4z6r/z6f4iL4CVP1wvNi8UwMoX1hWW1i12TW6Ts2rLI0f0IiukteWV5wZEmQxq8HTDhy0qR3GWPDcAV4ZNoyWKiun8P3luALI+3L97tg88cq6AtBBeOXcADamWwoeOV14oAMGVF0X9yw4UkxbggDzsRAB+5nACxLEJIWaiya9d9xjsOiAJ5T3AO8Cat2R81ZD3thf7kdAk1jyVDwAAAP//DaIV8wAAAAZJREFUAwAFjWoDbkrBGAAAAABJRU5ErkJggg=="><span>${title}</span><button id="help"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAwIDI0IDI0IiB3aWR0aD0iMjRweCIgZmlsbD0ieWVsbG93Ij48cGF0aCBkPSJNMCAwaDI0djI0SDB6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyczQuNDggMTAgMTAgMTAgMTAtNC40OCAxMC0xMFMxNy41MiAyIDEyIDJ6bTEgMTdoLTJ2LTJoMnYyem0yLjA3LTcuNzVsLS45LjkyQzEzLjQ1IDEyLjkgMTMgMTMuNSAxMyAxNWgtMnYtLjVjMC0xLjEuNDUtMi4xIDEuMTctMi44M2wxLjI0LTEuMjZjLjM3LS4zNi41OS0uODYuNTktMS40MSAwLTEuMS0uOS0yLTItMnMtMiAuOS0yIDJIOGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0YzAgLjg4LS4zNiAxLjY4LS45MyAyLjI1eiIvPjwvc3ZnPg=="></button>`;
                header.querySelector("#help")?.addEventListener("click", () => api.runtime.openOptionsPage());
                settings.appendChild(header);
            }
            else {
                doc.title = title;
                doc.querySelectorAll("[data-text]").forEach(node => node.innerText = message(node.dataset.text));
                doc.querySelectorAll("[data-html]").forEach(node => node.innerHTML = message(node.dataset.html));
            }
        }
        function renderSettings(stored) {
            const list = doc.createElement("ul");
            list.innerHTML = definitions.map(({ id, group }) => group ? `<div>${label(id)}` + group.map(item => `<div><label for="${item.id}"><input type="radio" name="${id}" id="${item.id}" value="${item.value}">${label(item.id)}</label></div>`).join("") + "</div>" : `<li><label for="${id}"><input type="checkbox" id="${id}">${label(id)}</label></li>`).join("");
            settings.appendChild(list);
            for (const definition of definitions)
                applySetting(definition, stored[definition.id]);
        }
        function renderButtons() {
            const section = doc.createElement("section");
            section.id = "options-buttons";
            section.innerHTML = `<button id="shortcuts">${message("shortcuts")}</button><br><button id="reset-callouts">${message("resetCallouts")}</button>`;
            const shortcutsUrl = (navigator.userAgent.includes("Edg/") ? "edge" : "chrome") + "://extensions/shortcuts";
            section.querySelector("#shortcuts")?.addEventListener("click", event => { event.preventDefault(); api.tabs.create({ url: shortcutsUrl, active: true }); });
            section.querySelector("#reset-callouts")?.addEventListener("click", () => { api.storage.local.set({ callout: 0 }); if (popup)
                window.close(); });
            settings.appendChild(section);
            addDiagnosticControls(settings);
        }
        api.storage.onChanged.addListener((changes, area) => {
            if (area !== "local")
                return;
            for (const [key, change] of Object.entries(changes)) {
                const definition = byId.get(key);
                if (definition)
                    applySetting(definition, change.newValue);
            }
            if (changes.dark)
                location.reload();
        });
        api.runtime.onMessage.addListener((msg, sender) => {
            if (sender?.id === api.runtime.id && msg?.type === "options-tab" && msg.value === "settings") {
                const tab = doc.getElementById("settings");
                if (tab)
                    tab.checked = true;
            }
        });
        void (async () => {
            try {
                const stored = await api.storage.local.get([...byId.keys(), "dark"]);
                if (stored.dark === true)
                    doc.documentElement.setAttribute("dark", "");
                renderHeading();
                renderSettings(stored);
                renderButtons();
                doc.addEventListener("change", saveSetting, true);
            }
            catch (err) {
                diagnostic("OPTIONS_INIT_FAILED", { ...safeError(err), stage: "render_options" });
            }
        })();
    }
    function pageEntrypoint(EN_MESSAGES, bridge, knownCodes) {
        const MAX_CLIPBOARD_IDS = 50000, MAX_BRIDGE_BYTES = 800000;
        const OPTION_DEFAULTS = Object.freeze({ showVideoIndex: false, preserveSelection: false, sortPlaylistNames: false, showPlaylistNames: false, noRemovalConfirmation: false, findDuplicatesBackwards: false, customMenuWidth: false, oldAddToPlaylist: false, collapsed: false, positioning: "center", callout: 0, menuWidth: 240 });
        const record = value => value !== null && typeof value === "object" && !Array.isArray(value);
        const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
        const safeClipboardIds = value => Array.isArray(value) && value.length <= MAX_CLIPBOARD_IDS && value.every(id => typeof id === "string" && /^[A-Za-z0-9_-]{11}$/.test(id));
        const validCount = value => Number.isInteger(value) && value >= 0 && value <= MAX_CLIPBOARD_IDS;
        function cleanOption(key, value) {
            if (own(OPTION_DEFAULTS, key) && typeof OPTION_DEFAULTS[key] === "boolean")
                return typeof value === "boolean" ? value : undefined;
            if (key === "positioning")
                return ["left", "center", "custom"].includes(value) ? value : undefined;
            if (key === "callout")
                return Number.isInteger(value) && value >= 0 && value <= 7 ? value : undefined;
            if (key === "menuWidth")
                return Number.isFinite(value) && value >= 240 && value <= 500 ? value : undefined;
            if (key === "barPosition" || key === "filterPosition")
                return record(value) && Number.isFinite(value.x) && Number.isFinite(value.y) && Math.abs(value.x) <= 100000 && Math.abs(value.y) <= 100000 ? { x: value.x, y: value.y } : undefined;
            return undefined;
        }
        function cleanOptions(input) {
            const out = {};
            if (!record(input))
                return out;
            for (const [key, value] of Object.entries(input)) {
                const cleaned = cleanOption(key, value);
                if (cleaned !== undefined)
                    out[key] = cleaned;
            }
            return out;
        }
        function readEnvelope(event, bridgeId, direction, last) {
            if (typeof event?.detail !== "string" || event.detail.length > MAX_BRIDGE_BYTES)
                return null;
            try {
                const msg = JSON.parse(event.detail);
                if (!record(msg) || msg.bridge !== bridgeId || msg.direction !== direction || !Number.isSafeInteger(msg.seq) || msg.seq <= last || typeof msg.type !== "string" || msg.type.length > 40)
                    return null;
                return msg;
            }
            catch (_) {
                return null;
            }
        }
        let mainOutSeq = 0, mainInSeq = 0;
        const eventName = "msfy-v410-diagnostic", allowed = new Set(knownCodes), runId = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
        let seq = 0, stage = "entry";
        function diagnostic(code, details = {}) {
            if (!allowed.has(code))
                return;
            try {
                window.dispatchEvent(new CustomEvent(eventName, { detail: JSON.stringify({ code, role: "main", bridge, eventId: runId + ":" + ++seq, time: new Date().toISOString(), details }) }));
            }
            catch (_) { }
        }
        function errorDetails(err, stage) {
            const name = typeof err?.name === "string" && /^[A-Za-z]{1,40}$/.test(err.name) ? err.name : "Error";
            const msg = typeof err?.message === "string" ? err.message : "";
            const line = String(err?.stack || "").match(/(?:multiselect\.js|<anonymous>):(\d+):(\d+)/);
            const prop = msg.match(/(?:reading ['"]([A-Za-z_$][\w$]{0,40})['"]|^([A-Za-z_$][\w$]{0,40}) is not defined)/);
            return { stage,
                errorType: name,
                reason: /not defined/.test(msg) ? "reference" : /Cannot read properties|is not a function/.test(msg) ? "type_error" : /policy|trusted.?types/i.test(msg) ? "trusted_types" : /timed out/i.test(msg) ? "timeout" : /429/.test(msg) ? "http_429" : "other",
                ...(line ? { line: +line[1], column: +line[2] } : {}),
                ...(prop ? { property: prop[1] || prop[2] } : {}) };
        }
        diagnostic("MAIN_ENTRY", { stage: "function_entry" });
        const guard = "__msfy_local_v410_main";
        if (window[guard]) {
            diagnostic("MAIN_DUPLICATE");
            return { ok: true, reason: "already_started" };
        }
        window[guard] = true;
        try {
            stage = "main_body";
            "use strict";
            !function (t, e) {
                if (e.querySelector("html[data-cast-api-enabled]") && location.pathname.startsWith("/embed/"))
                    return;
                const n = t.setTimeout;
                const o = Date.now;
                const i = (t, n = e) => n.querySelector(t);
                const r = (t, n = e) => n.querySelectorAll(t);
                const a = (t, e, n, o = !1) => t.addEventListener(e, n, o);
                const c = (t, e, n, o = !1) => t.removeEventListener(e, n, o);
                const s = "ytd-add-to-playlist-renderer";
                const l = "ytd-compact-video-renderer";
                const d = "yt-dialog-view-model";
                const p = "ytd-grid-video-renderer";
                const u = "yt-lockup-view-model";
                const f = "ytd-menu-title-renderer";
                const h = "ytd-playlist-panel-video-renderer";
                const $ = "ytd-playlist-video-renderer";
                const b = "ytd-reel-video-renderer";
                const y = "ytd-rich-grid-media";
                const m = "ytd-rich-item-renderer";
                const _ = "yt-sheet-view-model";
                const x = "ytm-shorts-lockup-view-model-v2";
                const g = "ytd-shorts";
                const v = "ytd-video-renderer";
                const w = "ACTION_ADD_VIDEO";
                const k = "addedVideoId";
                const E = "FEhistory";
                const I = "ACTION_MOVE_VIDEO_AFTER";
                const T = "playlist";
                const M = "FEplaylist_aggregation";
                const z = "channel";
                const A = "commandContext";
                const C = "content";
                const S = "contents";
                const O = "data";
                const P = "description";
                const V = "duration";
                const N = "header";
                const D = "id";
                const R = "innertubeCommand";
                const H = "lockupMetadataViewModel";
                const j = "metadata";
                const F = "name";
                const U = "onTap";
                const B = "playlistEditEndpoint";
                const Y = "rendererContext";
                const q = "setVideoId";
                const J = "thumbnails";
                const W = "time";
                const G = "timeShort";
                const Q = "timeLong";
                const X = "title";
                const Z = "views";
                const K = "watched";
                const tt = "url";
                const et = "positioning";
                const nt = "showPlaylistNames";
                const ot = "sortPlaylistNames";
                const it = "--yt-sys-color-baseline--text-primary";
                const rt = "--yt-sys-color-baseline--text-secondary";
                const at = "--yt-sys-color-baseline--call-to-action";
                const ct = "--yt-sys-color-baseline--menu-background";
                const st = '.ytd-page-manager[role="main"]';
                const lt = ".ytListViewModelHost:has(> .toggleableListItemViewModelHost)";
                const dt = "https://www.youtube.com";
                const ft = "msfy";
                const ht = `${ft}-from-main`;
                const $t = `${ft}-from-content`;
                const bt = `${ft}-trusted-type-policy`;
                const yt = t => t.toString(36);
                const mt = yt(o());
                const _t = `${ft}-toggle-bar-button-${mt}`;
                const vt = `${ft}-wrapper-${mt}`;
                const wt = `${ft}-dialog-${mt}`;
                const kt = `${ft}-sort-${mt}`;
                const Et = `${ft}-toggle-icon`;
                const It = `${ft}-playlist-name-${mt}`;
                const Tt = `${It}-selected`;
                const Mt = "playlist-section-flash";
                const zt = `${ft}-popup-menu`;
                const At = `${zt}-item`;
                const Ct = `${ft}-video-index`;
                const St = `${ft}-video-checkbox`;
                const Ot = `:is([hidden], [is-hidden], [is-dismissed], ${`${$}[style-type="playlist-video-renderer-style-recommended-video"]`}, :has(ytd-ad-slot-renderer, ytd-game-card-renderer, ytd-mini-game-card-view-model, yt-collection-thumbnail-view-model))`;
                const Pt = `${st} ${`:not(${Ot})`} > ${vt} > #${St}`;
                const Dt = "cyan";
                const Rt = "var(--yt-sys-color-baseline--outline, gray)";
                const Ht = "border-radius: 50%";
                const jt = "rgba(0, 0, 0, 0.5)";
                const Ft = "0px 0px 10px 5px rgba(255, 0, 0, 0.5)";
                const Ut = "12px";
                const Bt = "busy";
                const Yt = `${ft}-overlay`;
                const qt = `${ft}-toast`;
                const Jt = `${qt}-fade-in-out`;
                const Wt = `${ft}-splitter`;
                const Gt = `${ft}-progress-bar`;
                const Qt = `${Gt}-close`;
                const Xt = "application/json";
                const Zt = "text/html";
                const Kt = "text/plain";
                const te = [Xt, Kt, Zt];
                const ee = "center";
                const ne = "disabled";
                const oe = "dragging";
                const ie = "position";
                const re = "animationend";
                const ae = "change";
                const ce = "click";
                const se = "contextmenu";
                const le = "fullscreenchange";
                const de = "input";
                const pe = "keydown";
                const ue = "mousedown";
                const fe = "mousemove";
                const he = "mouseup";
                const $e = "resize";
                const ye = "click";
                const _e = "yt-action";
                const xe = "yt-navigate-finish";
                const ge = "yt-navigate-start";
                const ve = "yt-popup-opened";
                const we = "yt-popup-closed";
                const ke = "yt-rich-shelf-renderer-collapse";
                const Ee = "yt-service-request-completed";
                const Ie = "yt-service-request-sent-button-renderer";
                const Te = "yt-open-popup-action";
                const Me = "yt-service-request";
                const optionsState = { ...OPTION_DEFAULTS, barPosition: { x: 0, y: t.innerHeight - 72 }, filterPosition: { x: 0, y: 1 }, filter: { [X]: { value: "", option: !1 }, channel: { value: "", option: !1 }, watched: { value: "100", option: !1 }, duration: { value: "00:00:00", option: !1 } } };
                let Ae;
                let Ce;
                let Se;
                let Le;
                let Oe;
                let Pe;
                let Ve;
                let Ne;
                let De;
                let He;
                let je;
                let Ue = !1;
                let Be = location.pathname.substring(1);
                let Ye = !1;
                let qe = !1;
                let Je = !1;
                let We = !1;
                let Ge = !1;
                let Qe = !1;
                let Xe = !1;
                let Ze = !1;
                let tn = null != e.fullscreenElement;
                let en = !1;
                let nn = !1;
                let on = !1;
                let rn = !1;
                let an = !1;
                let cn = !1;
                let sn = !1;
                let ln = !1;
                let pn = !1;
                let htmlPolicyFailed = false, fn;
                try {
                    fn = typeof trustedTypes !== "undefined" ? trustedTypes.createPolicy(bt, { createHTML: t => t }) : { createHTML: t => t };
                }
                catch (err) {
                    htmlPolicyFailed = true;
                    diagnostic("INIT_POLICY_FAILED", errorDetails(err, "trusted_policy"));
                    fn = { createHTML() { throw Error("Trusted Types policy unavailable"); } };
                }
                try {
                    t.localStorage.removeItem("msfyData");
                    diagnostic("CLIPBOARD_LEGACY_CLEARED");
                }
                catch (_) { }
                let clipboardCount = 0, clipboardRequestSerial = 0, pendingClipboard = null;
                const isValidClipboardList = ids => safeClipboardIds(ids), clipboardSize = () => clipboardCount, hasInternalClipboard = () => clipboardSize() > 0;
                function setInternalClipboard(ids, writeSystem = false) {
                    if (ids !== undefined && !isValidClipboardList(ids))
                        return;
                    const list = ids === undefined ? [] : [...ids];
                    clipboardCount = list.length;
                    sendToContent("clipboard-set", list.length ? list : null);
                    if (writeSystem && list.length)
                        void writeSystemClipboard(list);
                }
                function requestClipboard() {
                    if (pendingClipboard)
                        return Promise.reject(Error("Clipboard request already pending"));
                    const requestId = "clip-" + (++clipboardRequestSerial);
                    return new Promise((resolve, reject) => {
                        const timer = t.setTimeout(() => { pendingClipboard = null; reject(Error("Clipboard request timed out")); }, 5000);
                        pendingClipboard = { requestId, resolve, reject, timer };
                        sendToContent("clipboard-read", { requestId });
                    });
                }
                function receiveClipboard(value) {
                    if (!pendingClipboard || !record(value) || value.requestId !== pendingClipboard.requestId)
                        return;
                    const pending = pendingClipboard;
                    pendingClipboard = null;
                    t.clearTimeout(pending.timer);
                    if (value.ok !== true || !safeClipboardIds(value.ids))
                        pending.reject(Error("Clipboard unavailable; use Paste again"));
                    else
                        pending.resolve([...value.ids]);
                }
                async function writeSystemClipboard(ids) {
                    try {
                        if ((await t.navigator.permissions.query({ name: "clipboard-write" })).state === "granted")
                            await t.navigator.clipboard.writeText(JSON.stringify(ids));
                    }
                    catch (_) { }
                }
                function parseSystemClipboard(value) {
                    if (typeof value !== "string" || value.length > 2000000)
                        return null;
                    try {
                        const ids = JSON.parse(value);
                        return safeClipboardIds(ids) && ids.length ? ids : null;
                    }
                    catch (_) {
                        return null;
                    }
                }
                async function pasteFromSystemClipboard(event) {
                    if (!event?.isTrusted || !rn || Ge || !Ue || en || nn || Fo)
                        return;
                    try {
                        const context = bulkContext();
                        if (!t.navigator.clipboard?.readText)
                            throw Error("Clipboard access unavailable");
                        const ids = parseSystemClipboard(await t.navigator.clipboard.readText());
                        if (!ids)
                            throw Error("Clipboard does not contain a valid video ID list");
                        bulkCheck(context);
                        await pasteVideos(ids);
                    }
                    catch (err) {
                        warnOperation("Paste from system clipboard", err);
                    }
                }
                const playlistBroadcast = function () {
                    const t = `${ft}-broadcast-channel`, e = "message", n = "playlist-added", o = "playlist-removed", i = "playlist-renamed";
                    let r;
                    function s(t) {
                        try {
                            const { type: e, value: r } = t[O];
                            switch (e) {
                                case n:
                                    rr(r[D], r[X]);
                                    break;
                                case o:
                                    ar(r[D]);
                                    break;
                                case i: updatePlaylistSidebar(r[D], r[X], !1);
                            }
                        }
                        catch (t) { }
                    }
                    function l(t) { r && r.postMessage(t); }
                    return { t: function () { r || (r = new BroadcastChannel(t), a(r, e, s, !0)); },
                        o: function () { r && (c(r, e, s, !0), r = null); },
                        i: function (t, e) { r && l({ type: n, value: { id: t, title: e } }); },
                        l: function (t) { r && l({ type: o, value: { id: t } }); },
                        p: function (t, e) { r && l({ type: i, value: { id: t, title: e } }); } };
                }();
                const En = t => +t?.replace(/[^0-9]/g, "");
                const In = t => t instanceof Object && !Array.isArray(t);
                const Tn = () => i(st);
                const Mn = t => t?.[S]?.twoColumnBrowseResultsRenderer?.tabs || t?.[S]?.singleColumnBrowseResultsRenderer?.tabs;
                const zn = items => {
                    if (!Array.isArray(items))
                        return;
                    for (let index = items.length - 1; index >= 0; index--) {
                        const item = items[index];
                        const legacy = item?.continuationItemRenderer, modern = item?.continuationItemViewModel;
                        const candidate = legacy?.continuationEndpoint || legacy?.button?.buttonRenderer?.command || modern?.continuationCommand?.innertubeCommand || modern?.continuationCommand || modern?.rendererContext?.commandContext?.onTap?.innertubeCommand;
                        if (!candidate)
                            continue;
                        const command = candidate?.commandExecutorCommand?.commands?.find(x => x?.continuationCommand?.token) || candidate;
                        if (An(command))
                            return command;
                    }
                };
                const An = command => command?.continuationCommand?.token || command?.nextContinuationData?.continuation || command?.reloadContinuationData?.continuation;
                const Cn = () => !zn(Oe);
                const Sn = (data, index) => {
                    const tabs = Mn(data);
                    if (!Array.isArray(tabs))
                        return;
                    const models = tabs.map(x => x?.tabRenderer || x?.expandableTabRenderer).filter(Boolean);
                    return (index === undefined ? (models.find(x => x.selected) || models[0]) : models.at(index))?.[C];
                };
                const Ln = t => ((t, e = 0) => Sn(t)?.sectionListRenderer?.[S]?.at(e))(t)?.itemSectionRenderer;
                const On = data => { const items = playlistInitialItems(data); return items ? { contents: items } : undefined; };
                const allMountedCheckboxes = () => mountedCheckboxes();
                const selectedCheckboxes = () => mountedCheckboxes().filter(box => box.checked);
                const selectedHosts = () => selectedCheckboxes().map(videoHostForCheckbox);
                const videoHostForCheckbox = t => t?.parentElement?.parentElement;
                const Rn = (t, e) => e(t?.find?.(e));
                const Hn = t => t?.listItemViewModel?.[Y]?.[A]?.[U]?.[R];
                const jn = t => t?.[j]?.[H]?.menuButton?.buttonViewModel?.[U];
                const Fn = t => Hn(t)?.[B]?.actions?.[0]?.[q];
                function setVideoIdForCheckbox(checkbox) { return playlistItemId(videoHostForCheckbox(checkbox)); }
                function playlistItemId(node) {
                    const data = node?.data ?? componentData(node);
                    if (!data)
                        return undefined;
                    const candidates = [data, data.content?.lockupViewModel, data.content?.videoRenderer, data.content?.shortsLockupViewModel];
                    for (const item of candidates) {
                        if (!item)
                            continue;
                        const id = item.setVideoId || Rn(go(jn(item)), Fn) || Rn(go(To(item)?.menuOnTap), Fn);
                        if (typeof id === "string" && id)
                            return id;
                    }
                    return undefined;
                }
                const Bn = () => setVideoIdForCheckbox(Ce);
                const Yn = () => selectedCheckboxes().length > 0;
                const qn = () => [...r('input:not([type="hidden"]):not([type="checkbox"]), textarea')].some(t => t.contains(e.activeElement));
                const clearFocusedSelection = () => Ce = void 0;
                function focusSelection(t) { return t?.focus(), Ce = e.activeElement, Ce; }
                const Gn = t => t?.replace(/[\/|\\:.*?"<>]/g, "_") || "";
                const Qn = (t, e, n) => null != n && (t[e] = n);
                const selectedIdsFromHosts = ([...t] = selectedHosts()) => t.map(rendererAdapters.u).filter(validVideoId);
                const to = Yn;
                const eo = () => hasInternalClipboard() && !en && !nn && Ue;
                const no = t => t.shiftKey && !t.ctrlKey && !t.altKey;
                const oo = (id, icon) => { const key = icon.split(":").pop(), paths = { "close": "M6 6l12 12M18 6L6 18", "more_vert": "M12 5h.01M12 12h.01M12 19h.01", "done": "M4 12l5 5L20 6", "msfy-help": "M9 8a3 3 0 1 1 4 3c-1 .5-1 1-1 3M12 18h.01", "msfy-select-all": "M3 12l5 5L20 5M3 5h7M3 20h17", "msfy-unselect-all": "M4 4l16 16M3 12l5 5L20 5" }; const label = key === "close" ? Le.close : key === "more_vert" ? "Actions" : key === "done" ? "Apply" : key.endsWith("unselect-all") ? Le.deselectAllVideos : key.endsWith("select-all") ? Le.selectAllVideos : Le.filterHelpTooltip; return `<button type="button" class="msfy-native-action" id="${id}" aria-label="${label || "Action"}"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key] || paths.more_vert}"/></svg></button>`; };
                const io = (t, e) => `<tp-yt-paper-tooltip for="${t}" position="top">${e}</tp-yt-paper-tooltip>`;
                const ro = (t = !1, e = 24) => { const n = t ? "currentColor" : "#065fd4"; return `<svg viewBox="0 0 24 24" style="width: ${e}px; height: ${e}px">${`<path d="M2,4H0v18c0,1.1 0.9,2 2,2H20V22H2Z" fill="${n}"/>`}${t ? `<path d="M22,18H6V2H22M22,0H6C4.9,0 4,0.9 4,2v16c0,1.1 0.9,2 2,2h16c1.1,0 2,-0.9 2,-2V2C24,0.9 23.1,0 22,0Z" fill="${n}"/>` : `<path d="M22,0H6C4.9,0 4,0.9 4,2v16c0,1.1 0.9,2 2,2h16c1.1,0 2,-0.9 2,-2V2C24,0.9 23.1,0 22,0Z" fill="${n}"/>`}${`<path d="M12,11 9,8 7,10 12,15 21,6 19,4Z" fill="${t ? "currentColor" : "#ffffff"}"/>`}</svg>`; };
                const ao = t => (t.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation());
                const co = (e, n = ht, o = t) => o.dispatchEvent(new CustomEvent(n, e));
                const sendToContent = (t, e = null) => co({ detail: JSON.stringify({ bridge, direction: "main", seq: ++mainOutSeq, type: t, value: e }) }); // ---- InnerTube transport (v4.2) ----
                const REQUEST_TIMEOUT_MS = 45000;
                function sessionConfig() {
                    const cfg = t.ytcfg;
                    const get = key => {
                        try {
                            return cfg?.get?.(key) ?? cfg?.data_?.[key] ?? je?.[key] ?? t.yt?.config_?.[key];
                        }
                        catch {
                            return je?.[key];
                        }
                    };
                    return { context: get("INNERTUBE_CONTEXT"),
                        apiKey: get("INNERTUBE_API_KEY"),
                        clientName: get("INNERTUBE_CONTEXT_CLIENT_NAME"),
                        clientVersion: get("INNERTUBE_CONTEXT_CLIENT_VERSION"),
                        visitorData: get("VISITOR_DATA"),
                        sessionIndex: get("SESSION_INDEX"),
                        delegatedSessionId: get("DELEGATED_SESSION_ID"),
                        dataSyncId: get("DATASYNC_ID"),
                        loggedIn: get("LOGGED_IN") };
                }
                async function getSessionAuthorization() {
                    const cookies = Object.fromEntries(e.cookie.split(/;\s*/).filter(x => x.includes("=")).map(x => [x.slice(0, x.indexOf("=")), x.slice(x.indexOf("=") + 1)]));
                    const sid = cookies.SAPISID || cookies["__Secure-3PAPISID"];
                    if (!sid) {
                        diagnostic("AUTH_MISSING");
                        throw Error("YouTube session authorization is unavailable; reload or sign in again");
                    }
                    ;
                    const stamp = Math.floor(o() / 1000), digest = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(stamp + " " + sid + " " + dt));
                    return "SAPISIDHASH " + stamp + "_" + Array.from(new Uint8Array(digest), x => x.toString(16).padStart(2, "0")).join("");
                }
                async function readInnerTube(endpoint, payload, authorization) {
                    if (endpoint !== "browse")
                        throw Error("Unsupported direct endpoint");
                    const cfg = sessionConfig();
                    if (!cfg.context?.client?.clientName || !cfg.context?.client?.clientVersion) {
                        diagnostic("CONFIG_MISSING");
                        throw Error("YouTube client configuration is not available");
                    }
                    ;
                    const context = JSON.parse(JSON.stringify(cfg.context));
                    if (authorization && cfg.delegatedSessionId)
                        context.user = { ...context.user, onBehalfOfUser: cfg.delegatedSessionId };
                    const body = { ...payload, context };
                    const headers = { "Content-Type": "application/json", "Cache-Control": "no-cache" };
                    if (authorization)
                        headers.Authorization = authorization;
                    if (cfg.clientName != null)
                        headers["X-YouTube-Client-Name"] = String(cfg.clientName);
                    if (cfg.clientVersion)
                        headers["X-YouTube-Client-Version"] = String(cfg.clientVersion);
                    if (cfg.visitorData)
                        headers["X-Goog-Visitor-Id"] = cfg.visitorData;
                    if (authorization && cfg.sessionIndex != null)
                        headers["X-Goog-AuthUser"] = String(cfg.sessionIndex);
                    const url = "/youtubei/v1/browse" + (cfg.apiKey ? "?key=" + encodeURIComponent(cfg.apiKey) : "");
                    const controller = new AbortController(), timer = t.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
                    try {
                        diagnostic("READ_REQUEST");
                        const response = await fetch(url, { method: "POST", credentials: "same-origin", headers, body: JSON.stringify(body), signal: controller.signal });
                        if (!response.ok) {
                            diagnostic(response.status === 429 ? "HTTP_LIMIT" : response.status === 401 || response.status === 403 ? "HTTP_AUTH" : "HTTP_FAILED");
                            throw Error("YouTube HTTP " + response.status);
                        }
                        ;
                        const data = await response.json();
                        const checked = normalizeResponse(data);
                        diagnostic("READ_RESPONSE");
                        return checked.data;
                    }
                    catch (err) {
                        diagnostic(controller.signal.aborted ? "REQUEST_TIMEOUT" : "READ_FAILED");
                        throw err;
                    }
                    finally {
                        t.clearTimeout(timer);
                    }
                }
                const uo = async (t, e) => await readInnerTube("browse", t, e), selectAllVideos = () => { allMountedCheckboxes().forEach(box => box.checked = true); selectionBar.h(); }, deselectAllVideos = () => {
                    selectionStore.clear();
                    for (const box of r(vt + " > #" + St))
                        box.checked = false;
                    lastSelectionBox = null;
                    selectionBar.h();
                };
                function $o(selector) {
                    return new Promise(resolve => {
                        let found = i(selector);
                        if (found) {
                            resolve(found);
                            return;
                        }
                        const root = e.documentElement;
                        if (!root) {
                            diagnostic("DOM_WAIT_TIMEOUT");
                            resolve(null);
                            return;
                        }
                        let timer;
                        const observer = new MutationObserver(() => {
                            found = i(selector);
                            if (found) {
                                observer.disconnect();
                                t.clearTimeout(timer);
                                resolve(found);
                            }
                        });
                        observer.observe(root, { childList: !0, subtree: !0 });
                        timer = n(() => { observer.disconnect(); diagnostic("DOM_WAIT_TIMEOUT"); resolve(null); }, 30000);
                    });
                }
                const bo = async (t) => new Promise(e => n(e, t));
                function yo(t) {
                    if (t) {
                        const e = {};
                        if (Qn(e, F, t.text), Qn(e, D, t.navigationEndpoint?.browseEndpoint?.browseId), Qn(e, tt, t.navigationEndpoint?.commandMetadata?.webCommandMetadata?.url), Object.keys(e).length)
                            return e;
                    }
                }
                const mo = t => t?.image?.decoratedAvatarViewModel?.[Y]?.[A]?.[U]?.[R]?.browseEndpoint;
                function _o(t) {
                    if (t) {
                        const e = {}, n = t[j]?.[H], o = mo(n);
                        if (Qn(e, F, n?.[j]?.contentMetadataViewModel?.metadataRows?.[0]?.metadataParts?.[0]?.text?.[C]), Qn(e, D, o?.browseId), Qn(e, tt, o?.canonicalBaseUrl), Object.keys(e).length)
                            return e;
                    }
                }
                const xo = t => t?.menu?.menuRenderer?.items;
                const go = t => t?.[R]?.showSheetCommand?.panelLoadingStrategy?.inlineContent?.sheetViewModel?.[C]?.listViewModel?.listItems;
                const vo = t => t?.[C]?.lockupViewModel;
                const wo = t => t?.contentImage?.thumbnailViewModel?.image?.sources;
                const ko = t => t?.[j]?.[H]?.[X]?.[C];
                const Eo = t => t?.overlayMetadata?.primaryText?.[C];
                const Io = t => t?.[U]?.[R]?.reelWatchEndpoint?.videoId;
                const To = t => t?.[C]?.shortsLockupViewModel;
                const Mo = t => t.data?.[C]?.videoRenderer;
                const zo = t => t?.viewCountText?.simpleText;
                const Ao = value => {
                    const text = textValue(value);
                    if (!/^\d+(?::[0-5]?\d){0,2}$/.test(text || ""))
                        return 0;
                    return text.split(":").reverse().map(Number).reduce((sum, x, index) => sum + x * 60 ** index, 0);
                };
                const Co = t => t?.contentImage?.thumbnailViewModel?.overlays?.[0];
                const So = t => t?.thumbnailBottomOverlayViewModel?.badges?.[0] || t?.thumbnailOverlayBadgeViewModel?.thumbnailBadges?.[0];
                const Lo = t => t?.thumbnailBadgeViewModel?.text;
                const Oo = t => Ao(Lo(So(Co(t))));
                const rendererAdapters = function () {
                    const t = t => t?.thumbnailViewModel?.image?.sources?.[0]?.url;
                    const n = t => Ao(Rn(t?.thumbnailOverlays, t => t?.thumbnailOverlayTimeStatusRenderer?.text?.simpleText));
                    const c = () => null;
                    const s = t => componentData(t);
                    const d = t => componentData(t);
                    const f = t => t[O];
                    const b = t => t[O]?.videoId;
                    const y = t => t[O]?.[X]?.simpleText || t[O]?.[X]?.runs?.[0]?.text || "";
                    const _ = t => t[O]?.thumbnail?.thumbnails?.[0]?.url || "";
                    const g = t => yo(t[O]?.shortBylineText?.runs?.[0]);
                    const w = t => Ao(t[O]?.lengthText?.simpleText);
                    const k = t => Hn(t)?.feedbackEndpoint;
                    const E = t => Co(t)?.thumbnailBottomOverlayViewModel?.progressBar?.thumbnailOverlayProgressBarViewModel?.startPercent;
                    const I = t => Rn(t[O]?.thumbnailOverlays, t => t?.thumbnailOverlayResumePlaybackRenderer?.percentDurationWatched);
                    const T = { m: u, _: t => s(t)?.contentId, v: t => s(t)?.[j]?.[H]?.[X]?.[C], k: t => wo(s(t))?.[0]?.url, I: t => _o(s(t)), T: t => Oo(s(t)), M: t => Rn(go(jn(s(t))), k), A: t => E(s(t)), L: !0 };
                    const M = [{ m: v, _: b, v: y, k: _, I: g, T: w, M: t => Rn(xo(t[O]), t => t?.menuServiceItemRenderer?.serviceEndpoint?.feedbackEndpoint), A: I, L: !0 },
                        { m: "ytd-compact-movie-renderer", _: b, v: y, k: _, I: g, T: w, M: c, A: c, L: !0 },
                        { m: l, _: b, v: y, k: _, I: g, T: w, M: c, A: c, L: !0 },
                        { m: "ytd-grid-movie-renderer", _: b, v: y, k: _, I: c, T: w, M: c, A: c, L: !0 },
                        { m: p, _: b, v: y, k: _, I: c, T: t => n(t[O]), M: c, A: I, L: !0 },
                        { m: h, _: b, v: y, k: _, I: g, T: w, M: c, A: I, L: !0 },
                        { m: $, _: b, v: y, k: _, I: c, T: t => +t[O]?.lengthSeconds || 0, M: c, A: I, L: !0 },
                        { m: m,
                            _: t => b(t) || Mo(t)?.videoId || vo(t[O])?.contentId || Io(To(t[O])),
                            v: t => y(t) || Mo(t)?.[X]?.runs?.[0]?.text || ko(vo(t[O])) || Eo(To(t[O])),
                            k: e => { return _(e) || Mo(e)?.thumbnail?.thumbnails?.[0]?.url || t(vo(e[O])?.contentImage) || (n = To(e[O]), t(n?.thumbnailViewModel)); var n; },
                            I: t => g(t) || yo(Mo(t)?.shortBylineText?.runs?.[0]) || function (t) {
                                if (t) {
                                    const e = {};
                                    if (Qn(e, F, t[C]), Qn(e, D, t.commandRuns?.[0]?.[U]?.[R]?.browseEndpoint?.browseId), Qn(e, tt, t.commandRuns?.[0]?.[U]?.[R]?.commandMetadata?.webCommandMetadata?.url), Object.keys(e).length)
                                        return e;
                                }
                            }(vo(t[O])?.[j]?.[H]?.[j]?.contentMetadataViewModel?.metadataRows?.[0]?.metadataParts?.[0]?.text),
                            T: t => n(Mo(t)) || Oo(vo(t[O])) || To(t[O]) && 60 || 0,
                            M: c,
                            A: t => E(vo(t[O])),
                            L: !0 },
                        T,
                        { m: x, _: t => Io(d(t)), v: t => Eo(d(t)), k: e => t(d(e)?.thumbnailViewModel), I: c, T: () => 60, M: t => Rn(go(d(t)?.menuOnTap), k), A: c, L: !0 },
                        { m: `div:has(> ${u})`, _: t => f(t)?.contentId, v: t => f(t)?.[j]?.[H]?.[X]?.[C], k: t => wo(f(t))?.[0]?.url, I: t => _o(f(t)), T: t => Oo(f(t)), M: t => Rn(go(jn(f(t))), k), A: t => E(f(t)), L: !0 },
                        { m: "grid-shelf-view-model", _: c, v: c, k: c, I: c, T: c, M: c, A: c },
                        { m: ".reel-video-in-sequence-thumbnail", _: t => t.__dataHost?.item?.videoId, v: t => t.parentElement.id ? `Short #${t.parentElement.id}` : Le.title, k: t => t.__dataHost?.item?.thumbnail?.thumbnails?.[0]?.url, I: c, T: t => t.parentElement.duration || 60, M: c, A: c }];
                    const z = M.filter(t => t.L).map(t => t.m).join();
                    const A = t => M.find(e => t.matches(e.m));
                    const L = node => {
                        if (!node || !A(node))
                            return undefined;
                        try {
                            const metadata = componentData(node);
                            if (metadata?.contentType && metadata.contentType !== "LOCKUP_CONTENT_TYPE_VIDEO")
                                return undefined;
                            const id = A(node)?._(node);
                            if (validVideoId(id))
                                return id;
                        }
                        catch (_) { }
                        return domVideoId(node);
                    };
                    return { P: A,
                        N: ([...nodes] = selectedHosts()) => nodes.reduce((sum, node) => {
                            try {
                                return sum + (Number(A(node)?.T(node)) || 0);
                            }
                            catch (_) {
                                return sum;
                            }
                        }, 0),
                        u: L,
                        D: node => {
                            for (let item = node?.closest?.(z); item; item = item.parentElement?.closest?.(z)) {
                                const id = L(item);
                                if (id)
                                    return id;
                            }
                            return undefined;
                        },
                        R: scheduleSelectionScan };
                }();
                let Vo; // ---- Native response normalization and acknowledgement ----
                function normalizeResponse(value) {
                    if (!value || typeof value !== "object" || Array.isArray(value))
                        throw Error("YouTube returned no usable response");
                    const wrapped = Object.prototype.hasOwnProperty.call(value, "data");
                    const data = wrapped ? value.data : value;
                    if (value.ok === false || value.success === false || typeof value.status === "number" && value.status >= 400 || !data || typeof data !== "object" || Array.isArray(data) || value.error || data.error || data.success === false || Array.isArray(data.errors) && data.errors.length) {
                        diagnostic("RESPONSE_REJECTED");
                        throw Error("YouTube rejected the request");
                    }
                    ;
                    const statuses = [value.status, data.status, ...(Array.isArray(data.playlistEditResults) ? data.playlistEditResults.map(x => x?.status) : [])];
                    if (statuses.some(x => typeof x === "string" && /FAIL|ERROR|REJECT|DENIED|PARTIAL|CANCEL/i.test(x))) {
                        diagnostic("RESPONSE_REJECTED");
                        throw Error("YouTube reported a failed or partial operation; inspect the playlist before retrying");
                    }
                    ;
                    if (Array.isArray(data.feedbackResponses) && data.feedbackResponses.some(x => x?.isProcessed === false)) {
                        diagnostic("RESPONSE_REJECTED");
                        throw Error("YouTube rejected a feedback operation");
                    }
                    ;
                    return wrapped ? value : { data };
                }
                function confirmPlaylistEdit(result, expectedCount) {
                    const data = result.data;
                    if (data.status === "STATUS_SUCCEEDED" || result.status === "STATUS_SUCCEEDED") {
                        diagnostic("WRITE_ACK");
                        return result;
                    }
                    if (Array.isArray(data.playlistEditResults) && data.playlistEditResults.length && (expectedCount === undefined || data.playlistEditResults.length === expectedCount) && data.playlistEditResults.every(x => x?.status === "STATUS_SUCCEEDED")) {
                        diagnostic("WRITE_ACK");
                        return result;
                    }
                    diagnostic("WRITE_UNCERTAIN");
                    throw Error("Playlist result not confirmed; refresh and inspect it before retrying");
                }
                function boundedRequest(promise, limit = REQUEST_TIMEOUT_MS) { return new Promise((resolve, reject) => { const timer = t.setTimeout(() => { diagnostic("REQUEST_TIMEOUT"); reject(Error("YouTube request timed out; inspect the playlist before retrying")); }, limit); Promise.resolve(promise).then(value => { t.clearTimeout(timer); resolve(value); }, err => { t.clearTimeout(timer); reject(err); }); }); }
                const sendNativeServiceRequest = async (command, app = Vo) => {
                    const handler = app?.endpointHandlerActionMap?.[Me];
                    if (typeof handler !== "function") {
                        diagnostic("SERVICE_UNAVAILABLE");
                        throw Error("YouTube service handler unavailable");
                    }
                    ;
                    try {
                        diagnostic("SERVICE_REQUEST", { stage: command?.playlistEditEndpoint ? "playlist_edit" : command?.signalServiceEndpoint ? "signal" : command?.addToPlaylistServiceEndpoint ? "playlist_options" : "other", count: command?.playlistEditEndpoint?.actions?.length });
                        const result = handler.call(app.endpointHandlerActionMap, app, command);
                        const promise = result?.ajaxPromise ?? (typeof result?.then === "function" ? result : undefined);
                        if (!promise || typeof promise.then !== "function") {
                            diagnostic("SERVICE_NO_PROMISE");
                            throw Error("No request confirmation available; inspect before retrying");
                        }
                        ;
                        const checked = normalizeResponse(await boundedRequest(promise));
                        diagnostic("SERVICE_RESPONSE");
                        return command?.playlistEditEndpoint ? confirmPlaylistEdit(checked, command.playlistEditEndpoint.actions?.length) : checked;
                    }
                    catch (err) {
                        diagnostic("SERVICE_FAILED", errorDetails(err, "native_service"));
                        throw err;
                    }
                };
                const Do = (command, app = Vo) => {
                    if (typeof app?.resolveCommand !== "function") {
                        diagnostic("COMMAND_UNAVAILABLE");
                        throw Error("YouTube command handler unavailable");
                    }
                    ;
                    diagnostic("COMMAND_DISPATCH");
                    return app.resolveCommand(command);
                };
                function buildPlaylistEdit(t, e, n, o = q) {
                    if (typeof e !== "string" || !e || !Array.isArray(n) || !n.length || n.some(id => o === k ? !validVideoId(id) : typeof id !== "string" || !id))
                        throw Error("Invalid or incomplete playlist selection");
                    const i = { playlistId: e, actions: n.map(e => ({ [o]: e, action: t })) };
                    return o !== k && (i.params = "CAFAAQ%3D%3D"), { commandMetadata: { webCommandMetadata: { sendPost: !0, apiUrl: "/youtubei/v1/browse/edit_playlist" } }, playlistEditEndpoint: i };
                }
                function Ho(t) { return { commandMetadata: { webCommandMetadata: { sendPost: !0, apiUrl: "/youtubei/v1/like/removelike" } }, likeEndpoint: { status: "INDIFFERENT", target: { videoId: t } } }; }
                function jo(t) {
                    if (t) {
                        const e = "/playlist?list=" + t, n = { endpoint: { commandMetadata: { webCommandMetadata: { url: e, rootVe: 5754, webPageType: "WEB_PAGE_TYPE_PLAYLIST", apiUrl: "/youtubei/v1/browse" } }, browseEndpoint: { browseId: "VL" + t } }, pageType: T, url: e, reload: !1 };
                        Vo.onYtNavigate({ detail: n });
                    }
                }
                let Fo, Uo;
                function Bo(t = i("#" + Gt), n, o) {
                    if (!t) {
                        (t = e.createElement("div"))[D] = Gt;
                        const n = `<header><span></span>${oo(Qt, "close")}</header>`;
                        t.innerHTML = fn.createHTML(`${n}<div></div>`), a(i("#" + Qt, t), ye, () => { Uo = !0, t.style.animation = "", t.style.display = "none"; }), e.body.appendChild(t);
                    }
                    const r = Math.min(100, Math.round(100 * o)) + "%";
                    return t.firstElementChild.firstElementChild.textContent = n, t.lastElementChild.style.width = r, t.lastElementChild.textContent = r, t.style.display = "", t;
                }
                function Yo(t) { t && (t.style.animation = "", t.style.display = "none"), Fo = !1, Uo = !1; }
                function qo(bar) {
                    if (!bar || Uo) {
                        Yo(bar);
                        return;
                    }
                    const anim = `${Gt}-fade-out`;
                    let done = false, timer;
                    function finish() {
                        if (done)
                            return;
                        done = true;
                        t.clearTimeout(timer);
                        c(bar, re, onEnd, true);
                        Yo(bar);
                    }
                    function onEnd(event) {
                        if (event.animationName === anim)
                            finish();
                    }
                    a(bar, re, onEnd, true);
                    bar.style.animation = `3s ${anim} forwards`;
                    timer = n(finish, 3300);
                }
                const Jo = value => {
                    const data = value?.data || value;
                    if (!data || typeof data !== "object")
                        return undefined;
                    for (const key of ["onResponseReceivedActions", "onResponseReceivedEndpoints", "onResponseReceivedCommands"]) {
                        for (const action of Array.isArray(data[key]) ? data[key] : []) {
                            const node = action?.appendContinuationItemsAction || action?.reloadContinuationItemsCommand;
                            if (Array.isArray(node?.continuationItems))
                                return node.continuationItems;
                        }
                    }
                    const containers = data.continuationContents;
                    for (const name of ["playlistVideoListContinuation", "sectionListContinuation", "richGridContinuation", "gridContinuation", "itemSectionContinuation", "playlistPanelContinuation"]) {
                        const node = containers?.[name];
                        if (!node)
                            continue;
                        const items = Array.isArray(node.contents) ? node.contents : Array.isArray(node.items) ? node.items : undefined;
                        if (items) {
                            const next = (Array.isArray(node.continuations) ? node.continuations.map(An).find(Boolean) : undefined);
                            if (next && !zn(items))
                                return [...items, { continuationItemRenderer: { continuationEndpoint: { commandMetadata: { webCommandMetadata: { apiUrl: "/youtubei/v1/browse", sendPost: true } }, continuationCommand: { token: next, request: "CONTINUATION_REQUEST_TYPE_BROWSE" } } } }];
                            return items;
                        }
                    }
                    diagnostic("CONTINUATION_UNKNOWN");
                    return undefined;
                };
                const Wo = t => t?.sidebar?.playlistSidebarRenderer?.items;
                const Go = t => Wo(t)?.[0]?.playlistSidebarPrimaryInfoRenderer;
                const Qo = t => t?.runs?.map(t => t.text).join("") || t?.simpleText || "";
                const Xo = t => { let e = ""; return t || an && (t = Go(Pe)?.stats) ? e = Qo(t?.at(0)) : We && (e = Pe.header?.pageHeaderRenderer?.content?.pageHeaderViewModel?.metadata?.contentMetadataViewModel?.metadataRows?.[1]?.metadataParts?.[1]?.text?.content), En(e); };
                const Zo = t => Qo(t?.at(-1)); // ---- Playlist data adapters & pagination ----
                function validVideoId(value) { return typeof value === "string" && /^[A-Za-z0-9_-]{11}$/.test(value); }
                function textValue(value) {
                    if (typeof value === "string")
                        return value;
                    if (!value || typeof value !== "object")
                        return undefined;
                    if (typeof value.simpleText === "string")
                        return value.simpleText;
                    if (typeof value.content === "string")
                        return value.content;
                    if (Array.isArray(value.runs))
                        return value.runs.map(x => x?.text || "").join("");
                    return value.accessibility?.accessibilityData?.label;
                }
                function componentData(node) {
                    const data = node?.componentProps?.data;
                    try {
                        return typeof data === "function" ? data.call(node.componentProps) : data ?? node?.data;
                    }
                    catch {
                        diagnostic("RENDER_DATA_UNKNOWN");
                        return node?.data;
                    }
                }
                // Inspect video metadata and thumbnail-specific markers only. Titles and descriptions
                // are deliberately not searched for "live" or "upcoming".
                function unwatchedState(host) {
                    let watched = false, upcoming = false, metadata = false, dom = false, explicitZero = false;
                    const pct = value => {
                        if (typeof value !== "number" && (typeof value !== "string" || !/^\d+(?:\.\d+)?%?$/.test(value.trim())))
                            return undefined;
                        const n = parseFloat(value);
                        return Number.isFinite(n) && n >= 0 && n <= 100 ? n : undefined;
                    };
                    const progress = (value, marker = false) => {
                        const n = pct(value);
                        if (n > 0 || (marker && n === undefined))
                            watched = true;
                        if (n === 0)
                            explicitZero = true;
                    };
                    const upcomingStyle = value => typeof value === "string" && /(?:^|_)UPCOMING(?:_|$)|(?:^|_)SCHEDULED(?:_|$)/i.test(value);
                    const upcomingText = value => typeof value === "string" && /^(?:upcoming\b|scheduled\b|starts\b|premieres?\b|zaplanowan[oaey]\b|nadchodząc\w*\b|premier[ayę]\b|rozpocznie się\b)/i.test(value.trim());
                    const seen = new Set();
                    // Restrict recursion to renderer and thumbnail/metadata/badge branches.
                    const branches = /^(?:content|contentImage|thumbnail|thumbnailViewModel|thumbnailOverlays|overlays|thumbnailBottomOverlayViewModel|thumbnailOverlayBadgeViewModel|thumbnailBadges|badges|ownerBadges|metadata|lockupMetadataViewModel|progressBar|thumbnailBadgeViewModel|metadataBadgeRenderer|thumbnailOverlayTimeStatusRenderer|thumbnailOverlayResumePlaybackRenderer|thumbnailOverlayProgressBarViewModel|liveBroadcastDetails|videoRenderer|gridVideoRenderer|compactVideoRenderer|playlistVideoRenderer|playlistPanelVideoRenderer|richItemRenderer|lockupViewModel|shortsLockupViewModel|reelItemRenderer|upcomingEventData|thumbnailOverlayBadgeViewModel|thumbnailBadgeViewModel)$/;
                    function inspect(obj, depth = 0, key = "") {
                        if (!obj || typeof obj !== "object" || depth > 12 || seen.has(obj) || seen.size >= 300)
                            return;
                        seen.add(obj);
                        if (validVideoId(obj.videoId) || validVideoId(obj.contentId) || obj.thumbnailOverlays || obj.thumbnailViewModel || obj.contentImage?.thumbnailViewModel || obj.upcomingEventData || typeof obj.isWatched === "boolean")
                            metadata = true;
                        if (Array.isArray(obj)) {
                            for (const item of obj)
                                inspect(item, depth + 1, key);
                            return;
                        }
                        if (obj.isWatched === true || obj.isUnwatched === false)
                            watched = true;
                        if (obj.percentDurationWatched !== undefined)
                            progress(obj.percentDurationWatched);
                        if (/ResumePlayback|ProgressBar/.test(key))
                            progress(obj.percentDurationWatched ?? obj.startPercent ?? obj.percentWatched, true);
                        if (obj.isUpcoming === true || obj.upcomingEventData && typeof obj.upcomingEventData === "object")
                            upcoming = true;
                        if (obj.scheduledStartTime && !obj.isLiveNow && !obj.actualStartTime) {
                            const raw = obj.scheduledStartTime, value = /^\d+$/.test(String(raw)) ? Number(raw) * (String(raw).length <= 10 ? 1000 : 1) : Date.parse(raw);
                            if (value > Date.now())
                                upcoming = true;
                        }
                        if (/(?:Badge|TimeStatus)/.test(key)) {
                            if ([obj.style, obj.badgeStyle, obj.icon?.iconType].some(upcomingStyle))
                                upcoming = true;
                            if ([obj.label, typeof obj.text === "string" ? obj.text : textValue(obj.text)].some(upcomingText))
                                upcoming = true;
                        }
                        for (const [k, v] of Object.entries(obj))
                            if (branches.test(k))
                                inspect(v, depth + 1, k);
                    }
                    const model = componentData(host);
                    for (const root of [model, host.data]) {
                        if (root && typeof root === "object")
                            inspect(root);
                    }
                    try {
                        progress(rendererAdapters.P(host)?.A(host));
                    }
                    catch (_) { }
                    const progressNodes = host.querySelectorAll("ytd-thumbnail-overlay-resume-playback-renderer, yt-thumbnail-overlay-progress-bar-view-model, .ytThumbnailOverlayProgressBarHost, .ytThumbnailOverlayProgressBarProgressBar");
                    for (const node of progressNodes) {
                        if (node.hidden || node.hasAttribute("hidden"))
                            continue;
                        const bar = node.querySelector("#progress, [role=progressbar], .ytThumbnailOverlayProgressBarProgressBar") || node;
                        const value = bar.getAttribute("aria-valuenow") ?? bar.style?.width ?? "";
                        const n = pct(value);
                        if (n === 0)
                            explicitZero = true;
                        if (n > 0 || (n === undefined && !explicitZero))
                            watched = true;
                        dom = true;
                    }
                    for (const node of host.querySelectorAll("ytd-thumbnail-overlay-time-status-renderer, yt-thumbnail-badge-view-model, ytd-badge-supported-renderer, [overlay-style=UPCOMING], ytd-upcoming-event-data-renderer")) {
                        if (node.hidden || node.hasAttribute("hidden"))
                            continue;
                        if (node.localName === "ytd-upcoming-event-data-renderer" || [node.getAttribute("overlay-style"), node.getAttribute("badge-style"), node.getAttribute("data-style")].some(upcomingStyle) || [node.getAttribute("aria-label"), node.textContent].some(upcomingText)) {
                            upcoming = true;
                            dom = true;
                        }
                    }
                    return { watched, upcoming, metadata, dom, known: metadata || dom || watched || upcoming || explicitZero };
                }
                function selectUnwatched(excludeScheduled) {
                    if (!rn || Ge || Fo)
                        return;
                    try {
                        scanSelection();
                        const boxes = allMountedCheckboxes(), counts = { total: boxes.length, selected: 0, watched: 0, scheduled: 0, unknown: 0, excluded: 0, metadata: 0, dom: 0, excludeScheduled };
                        const results = boxes.map(box => {
                            try {
                                const host = videoHostForCheckbox(box);
                                if (!validVideoId(rendererAdapters.u(host))) {
                                    counts.unknown++;
                                    return false;
                                }
                                const state = unwatchedState(host);
                                if (state.metadata)
                                    counts.metadata++;
                                if (state.dom)
                                    counts.dom++;
                                if (state.watched)
                                    counts.watched++;
                                if (state.upcoming)
                                    counts.scheduled++;
                                if (!state.known) {
                                    counts.unknown++;
                                    return false;
                                }
                                if (state.watched)
                                    return false;
                                if (excludeScheduled && state.upcoming) {
                                    counts.excluded++;
                                    return false;
                                }
                                counts.selected++;
                                return true;
                            }
                            catch (_) {
                                counts.unknown++;
                                return false;
                            }
                        });
                        deselectAllVideos();
                        boxes.forEach((box, index) => box.checked = results[index]);
                        selectionBar.h();
                        diagnostic("FILTER_UNWATCHED", counts);
                        if (counts.unknown)
                            zr("Skipped " + counts.unknown + " items with unknown viewing status.");
                    }
                    catch (err) {
                        diagnostic("FILTER_FAILED", errorDetails(err, "select_unwatched"));
                        zr("Could not select unwatched videos.");
                    }
                }
                function playlistInitialItems(data) {
                    const root = Sn(data);
                    if (!root)
                        return undefined;
                    function scan(node, depth = 0) {
                        if (!node || depth > 8)
                            return undefined;
                        for (const key of ["playlistVideoListRenderer", "richGridRenderer", "gridRenderer", "playlistPanelRenderer"]) {
                            const selected = node[key];
                            if (selected) {
                                const items = selected.contents ?? selected.items;
                                if (Array.isArray(items))
                                    return items;
                            }
                        }
                        for (const key of ["sectionListRenderer", "itemSectionRenderer"]) {
                            const items = node[key]?.contents;
                            if (Array.isArray(items)) {
                                if (items.some(x => x?.playlistVideoRenderer || x?.lockupViewModel || x?.richItemRenderer || x?.videoRenderer))
                                    return items;
                                for (const child of items) {
                                    const found = scan(child, depth + 1);
                                    if (found)
                                        return found;
                                }
                            }
                        }
                        return undefined;
                    }
                    return scan(root);
                }
                function nextPageToken(items, seen) {
                    const token = An(zn(items));
                    if (!token)
                        return undefined;
                    if (seen.has(token) || seen.size >= 2000) {
                        diagnostic("CONTINUATION_LOOP");
                        throw Error("Repeated or excessive continuation pages; export stopped");
                    }
                    ;
                    seen.add(token);
                    return token;
                }
                function requirePage(value) {
                    const items = Jo(value);
                    if (!Array.isArray(items))
                        throw Error("Unrecognized YouTube page response; export stopped without saving incomplete data");
                    return items;
                }
                function selectedPlaylistIds() {
                    assertMountedSelection();
                    const selected = [...selectedCheckboxes()];
                    const ids = selected.map(setVideoIdForCheckbox);
                    if (!selected.length || ids.some(x => typeof x !== "string" || !x) || new Set(ids).size !== ids.length) {
                        diagnostic("SELECTION_INVALID");
                        throw Error("Selection has missing or repeated playlist item IDs");
                    }
                    return ids;
                }
                function selectedVideoIds() {
                    assertMountedSelection();
                    const selected = [...selectedHosts()], ids = selected.map(rendererAdapters.u);
                    if (!selected.length || ids.some(x => !validVideoId(x))) {
                        diagnostic("SELECTION_INVALID");
                        throw Error("Selection has missing video IDs");
                    }
                    return ids;
                }
                // ---- Bulk edit engine (v4.4) ----
                const BULK_DEFAULTS = Object.freeze({ size: 100, delay: 800 }), BULK_MAX_SIZE = 100, BULK_MAX_DELAY = 10000;
                let playlistWritePending = false, bulkDialog = null, bulkPicker = null;
                const uncertainTargets = new Set();
                function bulkSettings(size, delay) {
                    if (!Number.isInteger(size) || size < 1 || size > BULK_MAX_SIZE || !Number.isInteger(delay) || delay < 500 || delay > BULK_MAX_DELAY) {
                        diagnostic("BATCH_CONFIG_INVALID");
                        throw Error("Batch size: 1–100; delay: 500–10000 ms.");
                    }
                    return { size, delay };
                }
                function batchPlan(command, size) {
                    const endpoint = command?.playlistEditEndpoint, actions = endpoint?.actions;
                    if (typeof endpoint?.playlistId !== "string" || !endpoint.playlistId || !Array.isArray(actions) || !actions.length)
                        throw Error("No playlist actions");
                    if (!Number.isInteger(size) || size < 1 || size > BULK_MAX_SIZE)
                        throw Error("Invalid batch size");
                    const batches = [];
                    for (let offset = 0; offset < actions.length; offset += size) {
                        const part = actions.slice(offset, offset + size).map(action => ({ ...action }));
                        const next = { ...endpoint, actions: part };
                        // Removal UI updates must match only the current batch, not the entire selection.
                        if (endpoint.clientActions) {
                            if (!endpoint.clientActions.every(item => item.playlistRemoveVideosAction))
                                throw Error("Unsupported bulk client action");
                            next.clientActions = endpoint.clientActions.map(item => ({ ...item, playlistRemoveVideosAction: { ...item.playlistRemoveVideosAction, setVideoIds: part.map(action => action.setVideoId) } }));
                        }
                        batches.push({ ...command, playlistEditEndpoint: next });
                    }
                    return batches;
                }
                function sameOrder(a, b) { return a.length === b.length && a.every((id, index) => id === b[index]); }
                function expectedOrder(initial, actions) {
                    const list = [...initial];
                    if (new Set(list).size !== list.length)
                        throw Error("Playlist contains repeated item IDs");
                    for (const action of actions) {
                        const id = action.setVideoId, index = list.indexOf(id);
                        if (index < 0)
                            throw Error("Selected playlist item no longer exists");
                        list.splice(index, 1);
                        if (action.action === "ACTION_REMOVE_VIDEO")
                            continue;
                        if (action.action === "ACTION_MOVE_VIDEO_AFTER") {
                            const anchor = action.movedSetVideoIdPredecessor;
                            if (anchor) {
                                const at = list.indexOf(anchor);
                                if (at < 0)
                                    throw Error("Move anchor no longer exists");
                                list.splice(at + 1, 0, id);
                            }
                            else
                                list.unshift(id);
                        }
                        else if (action.action === "ACTION_MOVE_VIDEO_BEFORE") {
                            const anchor = action.movedSetVideoIdSuccessor;
                            if (anchor) {
                                const at = list.indexOf(anchor);
                                if (at < 0)
                                    throw Error("Move anchor no longer exists");
                                list.splice(at, 0, id);
                            }
                            else
                                list.push(id);
                        }
                        else
                            throw Error("Unsupported order mutation");
                    }
                    return list;
                }
                function strictPageIds(items) {
                    if (!Array.isArray(items))
                        throw Error("Unrecognized playlist response");
                    const ids = [];
                    function visit(item, depth = 0) {
                        if (!item || typeof item !== "object" || depth > 8)
                            throw Error("Unknown playlist item");
                        if (item.continuationItemRenderer || item.continuationItemViewModel) {
                            if (depth)
                                throw Error("Nested playlist continuation cannot be verified");
                            return;
                        }
                        const wrapper = item.richItemRenderer?.content || item.richGridMedia?.content;
                        if (wrapper) {
                            visit(wrapper, depth + 1);
                            return;
                        }
                        const nested = item.itemSectionRenderer?.contents;
                        if (Array.isArray(nested)) {
                            for (const child of nested)
                                visit(child, depth + 1);
                            return;
                        }
                        const row = item.playlistVideoRenderer || item.playlistPanelVideoRenderer || item.lockupViewModel || item.videoRenderer;
                        if (typeof row?.setVideoId !== "string" || !row.setVideoId)
                            throw Error("Playlist snapshot contains an unknown or missing item ID");
                        ids.push(row.setVideoId);
                    }
                    for (const item of items)
                        visit(item);
                    return ids;
                }
                async function readOrder(id, check = () => { }) {
                    const result = [], seen = new Set();
                    let data = await readInnerTube("browse", { browseId: "VL" + id, params: "wgYCCAA%3D" }, await getSessionAuthorization());
                    check();
                    // Use the recognized playlist list only; unknown/partial layouts are unsafe for verification.
                    let items = playlistInitialItems(data);
                    if (!Array.isArray(items))
                        throw Error("Playlist order cannot be read in this layout");
                    for (;;) {
                        check();
                        result.push(...strictPageIds(items));
                        const rawTokens = items.filter(item => item?.continuationItemRenderer || item?.continuationItemViewModel);
                        const token = nextPageToken(items, seen);
                        if (rawTokens.length && !token || rawTokens.length > 1)
                            throw Error("Playlist continuation is ambiguous");
                        if (!token)
                            break;
                        await bo(500);
                        check();
                        data = await readInnerTube("browse", { continuation: token }, await getSessionAuthorization());
                        check();
                        items = requirePage(data);
                    }
                    if (new Set(result).size !== result.length)
                        throw Error("Repeated playlist item IDs in snapshot");
                    return result;
                }
                function bulkContext() {
                    const cfg = sessionConfig();
                    return JSON.stringify([location.href, cfg.sessionIndex ?? null, cfg.delegatedSessionId ?? null, cfg.loggedIn ?? null, cfg.dataSyncId ?? null, cfg.context?.user?.onBehalfOfUser ?? null]);
                }
                function bulkCheck(context) {
                    if (Ge || bulkContext() !== context) {
                        diagnostic("BATCH_CONTEXT_CHANGED");
                        throw Error("Page or account changed. Inspect the playlist before continuing.");
                    }
                }
                // Pure orchestration; injected I/O allows testing without YouTube or live playlists.
                async function executeBatches(command, settings, io) {
                    const batches = batchPlan(command, settings.size), total = command.playlistEditEndpoint.actions.length;
                    const state = { confirmed: 0, total, batch: 0, batches: batches.length, uncertain: 0, phase: "preflight", verified: false, message: "" };
                    let expected = null, lastResult = null;
                    const emit = () => io.update({ ...state });
                    const verify = async () => {
                        if (expected === null)
                            return;
                        state.phase = "verifying";
                        emit();
                        let actual = await io.read();
                        io.check();
                        if (!sameOrder(actual, expected)) {
                            await io.delay(1500);
                            io.check();
                            actual = await io.read();
                            io.check();
                        }
                        if (!sameOrder(actual, expected)) {
                            diagnostic("BATCH_VERIFY_FAILED");
                            throw Error("Playlist order differs from the expected result. No more requests will be sent.");
                        }
                        state.verified = true;
                        diagnostic("BATCH_VERIFY_OK");
                    };
                    try {
                        diagnostic("BATCH_START", { total, batches: batches.length });
                        emit();
                        io.check();
                        if (io.verifyOrder) {
                            expected = await io.read();
                            io.check();
                            expectedOrder(expected, command.playlistEditEndpoint.actions);
                        }
                        for (let index = 0; index < batches.length; index++) {
                            io.check();
                            const resumed = await io.wait();
                            io.check();
                            if (io.stopped()) {
                                state.phase = "stopped";
                                diagnostic("BATCH_STOPPED");
                                emit();
                                return { ...state, lastResult };
                            }
                            if (resumed && expected !== null) {
                                await verify();
                                state.verified = false;
                                io.check();
                                if (io.stopped()) {
                                    state.phase = "stopped";
                                    diagnostic("BATCH_STOPPED");
                                    emit();
                                    return { ...state, lastResult };
                                }
                            }
                            const batch = batches[index], actions = batch.playlistEditEndpoint.actions;
                            const after = expected === null ? null : expectedOrder(expected, actions);
                            state.phase = "sending";
                            state.batch = index + 1;
                            state.verified = false;
                            emit();
                            try {
                                lastResult = await io.send(batch);
                            }
                            catch (err) {
                                state.uncertain = actions.length;
                                diagnostic("BATCH_UNCERTAIN", { batch: state.batch, confirmed: state.confirmed, uncertain: state.uncertain, total });
                                throw err;
                            }
                            state.confirmed += actions.length;
                            expected = after;
                            state.phase = "acknowledged";
                            diagnostic("BATCH_ACK", { batch: state.batch, confirmed: state.confirmed, total });
                            emit();
                            io.check();
                            if (index + 1 < batches.length) {
                                await io.delay(settings.delay);
                                io.check();
                            }
                        }
                        await verify();
                        state.phase = "complete";
                        diagnostic("BATCH_COMPLETE", { confirmed: state.confirmed, total });
                        emit();
                        return { ...state, lastResult };
                    }
                    catch (err) {
                        state.phase = "failed";
                        state.message = err?.message || "Operation failed";
                        emit();
                        return { ...state, lastResult };
                    }
                }
                function makeBulkDialog(title) {
                    const d = e.createElement("dialog");
                    d.className = wt + " msfy-bulk-dialog";
                    Object.assign(d.style, { padding: "24px", minWidth: "340px", maxWidth: "min(540px,90vw)", maxHeight: "85vh", overflow: "auto", fontSize: "14px", borderRadius: "12px", color: "var(--yt-spec-text-primary,#222)", background: "var(--yt-spec-base-background,#fff)" });
                    const heading = e.createElement("h2");
                    heading.textContent = title;
                    heading.style.margin = "0 0 16px";
                    d.append(heading);
                    e.body.append(d);
                    return d;
                }
                function bulkButton(label, action) {
                    const button = e.createElement("button");
                    button.type = "button";
                    button.textContent = label;
                    button.onclick = action;
                    Object.assign(button.style, { padding: "8px 14px", margin: "5px", borderRadius: "18px", cursor: "pointer", color: "inherit", background: "transparent", border: "1px solid currentColor" });
                    return button;
                }
                function bulkParagraph(dialog, text) {
                    const p = e.createElement("p");
                    p.textContent = text;
                    Object.assign(p.style, { margin: "10px 0", whiteSpace: "pre-wrap" });
                    dialog.append(p);
                    return p;
                }
                function bulkProgress(command, label, context, verifyOrder) {
                    const dialog = makeBulkDialog(label), total = command.playlistEditEndpoint.actions.length;
                    bulkDialog = dialog;
                    bulkParagraph(dialog, total + " selected items. Do not edit this playlist in another tab during the operation.");
                    const status = bulkParagraph(dialog, "Ready"), progress = e.createElement("progress");
                    progress.max = total;
                    progress.value = 0;
                    progress.style.width = "100%";
                    dialog.append(progress);
                    let paused = false, stop = false, running = false, finished = false, resumeSignal = null, wasPaused = false;
                    const controls = e.createElement("div");
                    dialog.append(controls);
                    const notify = () => { const signal = resumeSignal; resumeSignal = null; signal?.(); };
                    const pause = bulkButton("Pause", () => {
                        paused = !paused;
                        pause.textContent = paused ? "Resume" : "Pause";
                        if (paused) {
                            wasPaused = true;
                            diagnostic("BATCH_PAUSED");
                            status.textContent += "\nPause requested; waiting for current request.";
                        }
                        else {
                            diagnostic("BATCH_RESUMED");
                            notify();
                        }
                    });
                    const cancel = bulkButton("Stop", () => {
                        stop = true;
                        paused = false;
                        pause.disabled = true;
                        cancel.disabled = true;
                        notify();
                        if (!running)
                            finish({ phase: "stopped", confirmed: 0, total, uncertain: 0, message: "" });
                        else
                            status.textContent += "\nStop requested; waiting for current request.";
                    });
                    let resolve;
                    function finish(result) {
                        if (finished)
                            return;
                        finished = true;
                        running = false;
                        stop = true;
                        notify();
                        pause.disabled = true;
                        cancel.disabled = true;
                        close.disabled = false;
                        show(result);
                        resolve(result);
                        if (result.phase === "complete")
                            t.setTimeout(() => {
                                if (dialog.open)
                                    close.click();
                            }, 1200);
                    }
                    function show(state) {
                        progress.value = state.confirmed;
                        const labels = { preflight: "Reading initial state",
                            sending: "Sending batch " + state.batch + " / " + state.batches,
                            acknowledged: "Batch " + state.batch + " / " + state.batches + " acknowledged",
                            verifying: "Checking playlist order",
                            complete: state.verified ? "Complete — order verified" : "Complete — server acknowledged",
                            stopped: "Stopped",
                            failed: "Stopped — operation not fully verified" };
                        status.textContent = (labels[state.phase] || state.phase) + "\nConfirmed: " + state.confirmed + " / " + state.total + (state.uncertain ? "\nUncertain: " + state.uncertain + " (do not retry blindly)" : "") + (state.message ? "\n" + state.message : "") + ((state.phase === "stopped" || state.phase === "failed") && (state.confirmed || state.uncertain) ? "\nInspect the playlist before starting another operation." : "");
                    }
                    const start = async () => {
                        if (running || finished)
                            return;
                        let settings;
                        try {
                            settings = bulkSettings(BULK_DEFAULTS.size, BULK_DEFAULTS.delay);
                            diagnostic("BATCH_SETTINGS", settings);
                            bulkCheck(context);
                        }
                        catch (err) {
                            finish({ phase: "failed", confirmed: 0, total, uncertain: 0, message: err?.message });
                            return;
                        }
                        running = true;
                        pause.disabled = false;
                        try {
                            const result = await executeBatches(command, settings, {
                                verifyOrder,
                                read: () => readOrder(command.playlistEditEndpoint.playlistId, () => bulkCheck(context)),
                                check: () => bulkCheck(context),
                                stopped: () => stop,
                                wait: async () => {
                                    while (paused && !stop) {
                                        status.textContent = "Paused. Confirmed: " + progress.value + " / " + total;
                                        await new Promise(r => resumeSignal = r);
                                    }
                                    const resuming = wasPaused && !stop;
                                    wasPaused = false;
                                    return resuming;
                                },
                                send: batch => sendNativeServiceRequest(batch),
                                delay: bo,
                                update: show
                            });
                            finish(result);
                        }
                        catch (err) {
                            finish({ phase: "failed", confirmed: progress.value, total, uncertain: 0, message: err?.message });
                        }
                    };
                    const close = bulkButton("Close", () => {
                        if (finished) {
                            dialog.close();
                            dialog.remove();
                            if (bulkDialog === dialog)
                                bulkDialog = null;
                        }
                    });
                    pause.disabled = true;
                    close.disabled = true;
                    controls.append(pause, cancel, close);
                    dialog.addEventListener("cancel", event => {
                        event.preventDefault();
                        if (finished)
                            close.click();
                        else
                            cancel.click();
                    });
                    dialog.addEventListener("close", () => {
                        if (!finished) {
                            stop = true;
                            paused = false;
                            notify();
                            if (!running)
                                finish({ phase: "stopped", confirmed: 0, total, uncertain: 0, message: "" });
                        }
                        if (bulkDialog === dialog)
                            bulkDialog = null;
                        dialog.remove();
                    });
                    dialog.showModal();
                    return new Promise(r => { resolve = r; start(); });
                }
                async function editPlaylist(command, label = "Edit playlist") {
                    const id = command?.playlistEditEndpoint?.playlistId;
                    if (playlistWritePending || Fo) {
                        diagnostic("WRITE_BUSY");
                        throw Error("Another operation is still running");
                    }
                    if (uncertainTargets.has(id)) {
                        diagnostic("WRITE_UNCERTAIN");
                        throw Error("A previous operation was incomplete or uncertain. Inspect the playlist and reload before making further changes.");
                    }
                    if (bulkDialog?.open)
                        throw Error("Close the previous operation report first");
                    playlistWritePending = true;
                    try {
                        const actions = command?.playlistEditEndpoint?.actions || [];
                        const verifyOrder = actions.some(action => ["ACTION_MOVE_VIDEO_AFTER", "ACTION_MOVE_VIDEO_BEFORE", "ACTION_REMOVE_VIDEO"].includes(action.action));
                        const result = await bulkProgress(command, label, bulkContext(), verifyOrder);
                        if (result.phase !== "complete") {
                            if (result.uncertain || result.confirmed > 0)
                                uncertainTargets.add(id);
                            throw Error((result.phase === "stopped" ? "Stopped" : "Not completed") + " — " + result.confirmed + "/" + result.total + " acknowledged" + (result.uncertain ? ", " + result.uncertain + " uncertain" : "") + (result.message ? ": " + result.message : "") + ". Inspect before trying again.");
                        }
                        return result.lastResult;
                    }
                    finally {
                        playlistWritePending = false;
                    }
                }
                function warnOperation(label, err) { zr("⚠️ " + label + ": " + (err?.message || "Operation failed; inspect before retrying")); }
                function refreshPlaylist(id) {
                    if (id === Se && typeof Vo?.onYtNavigate === "function")
                        try {
                            jo(id);
                        }
                        catch {
                            diagnostic("REFRESH_FAILED");
                        }
                    else
                        diagnostic("REFRESH_FAILED");
                }
                let pageLoading = false;
                function mergePage(list, token, items) {
                    if (!Array.isArray(list) || !Array.isArray(items) || !token || An(zn(list)) !== token)
                        return false;
                    const index = list.findLastIndex(item => An(zn([item])) === token);
                    if (index < 0)
                        return false;
                    list.splice(index, 1, ...items);
                    return true;
                }
                async function Ko() {
                    if (playlistWritePending || Fo || !Array.isArray(Oe))
                        return;
                    let bar;
                    const startUrl = location.href, seen = new Set();
                    Fo = true;
                    Uo = false;
                    pageLoading = true;
                    try {
                        const expected = Xo();
                        selectionBar.j = expected || 100;
                        const label = an ? Le.loadingEntirePlaylist : en ? Le.loadingEntireHistory : Le.loadingEntirePage;
                        while (!Uo && location.href === startUrl) {
                            const command = zn(Oe), token = nextPageToken(Oe, seen);
                            if (!token)
                                break;
                            const result = await sendNativeServiceRequest(command);
                            if (Uo || location.href !== startUrl)
                                break;
                            const items = requirePage(result);
                            mergePage(Oe, token, items);
                            const loaded = selectionBar.F();
                            bar = Bo(bar, label, expected ? loaded / expected : Math.sqrt(loaded) / 100);
                        }
                        if (!Uo && location.href === startUrl && bar)
                            Bo(bar, label, 1);
                    }
                    catch (err) {
                        warnOperation("Load", err);
                    }
                    finally {
                        pageLoading = false;
                        selectionBar.j = 0;
                        qo(bar);
                    }
                }
                function ti(o) { const i = new Blob([o], { type: Xt }), r = URL.createObjectURL(i), a = e.createElement("a"); a.href = r, a.download = ft + "_export_playlist_" + Gn(Be), e.body.appendChild(a), a.click(), n(() => a.remove(), t.URL.revokeObjectURL(r)); }
                async function exportPlaylist(t = Se, e = !0) {
                    if (t && !Fo && !playlistWritePending) {
                        const exportId = t;
                        Fo = !0;
                        Uo = false;
                        let n;
                        try {
                            const o = e && await getSessionAuthorization();
                            let i = await uo({ browseId: "VL" + t, params: "wgYCCAA%3D" }, o);
                            const r = function (t) {
                                const e = t?.[j]?.playlistMetadataRenderer, n = Go(t)?.stats, o = { [D]: exportId, [X]: e?.[X], [P]: e?.[P] || "", numVideos: Xo(n), lastUpdated: Zo(n), isEditable: Xe, canReorder: Xe };
                                return Qn(o, "numViews", (t => t?.length > 2 ? En(Qo(t?.at(1))) : void 0)(n)), Qn(o, z, yo((t => Wo(t)?.[1]?.playlistSidebarSecondaryInfoRenderer)(t)?.videoOwner?.videoOwnerRenderer?.[X]?.runs?.[0])), Qn(o, "privacy", function (t) {
                                    const e = Go(t)?.privacyForm?.dropdownFormFieldRenderer?.dropdown?.dropdownRenderer?.entries;
                                    if (e) {
                                        const t = e.find(t => t.privacyDropdownItemRenderer?.isSelected);
                                        if (t) {
                                            const e = t.privacyDropdownItemRenderer;
                                            return { value: e.int32Value, type: e.icon?.iconType.toLowerCase().replace("privacy_", ""), icon: e.icon?.iconType, text: e.label?.simpleText };
                                        }
                                    }
                                }(t)), o;
                            }(i), a = [];
                            let c = On(i)?.[S];
                            if (!Array.isArray(c)) {
                                diagnostic("INITIAL_PAGE_UNKNOWN");
                                throw Error("Playlist layout not recognized");
                            }
                            ;
                            extractVideoRecords(a, c);
                            const s = Le.exportingPlaylist, seen = new Set();
                            let l;
                            for (; !Uo && (l = nextPageToken(c, seen));)
                                n = Bo(n, s, r.numVideos ? a.length / r.numVideos : Math.min(.95, a.length / (a.length + 100))), i = await uo({ continuation: l }, o), c = requirePage(i), extractVideoRecords(a, c);
                            n && !Uo && Bo(n, s, 1), r.videos = a, Uo || ti(JSON.stringify(r, null, 2));
                        }
                        catch (t) {
                            zr("⚠️   " + t.message);
                        }
                        finally {
                            qo(n);
                        }
                    }
                }
                function extractVideoRecords(out, items, depth = 0) {
                    if (!Array.isArray(items) || depth > 8)
                        return;
                    for (const item of items) {
                        if (!item || typeof item !== "object")
                            continue;
                        const legacy = item.playlistVideoRenderer || item.playlistPanelVideoRenderer || item.videoRenderer || item.gridVideoRenderer;
                        const modern = item.lockupViewModel;
                        const shorts = item.shortsLockupViewModel;
                        const rich = item.richItemRenderer?.content || item.richGridMedia?.content;
                        if (rich) {
                            extractVideoRecords(out, [rich], depth + 1);
                            continue;
                        }
                        if (item.reelShelfRenderer?.items) {
                            extractVideoRecords(out, item.reelShelfRenderer.items, depth + 1);
                            continue;
                        }
                        if (item.itemSectionRenderer?.contents) {
                            extractVideoRecords(out, item.itemSectionRenderer.contents, depth + 1);
                            continue;
                        }
                        if (item.richShelfRenderer?.contents) {
                            extractVideoRecords(out, item.richShelfRenderer.contents, depth + 1);
                            continue;
                        }
                        if (!legacy && !modern && !shorts)
                            continue;
                        const record = {};
                        if (legacy) {
                            const id = legacy.videoId, setId = legacy.setVideoId;
                            if (!validVideoId(id) && !(typeof setId === "string" && setId))
                                continue;
                            if (validVideoId(id))
                                record.id = id;
                            Qn(record, q, setId);
                            Qn(record, X, textValue(legacy.title));
                            const length = Number(legacy.lengthSeconds);
                            if (legacy.lengthSeconds != null && Number.isFinite(length))
                                record[W] = length;
                            Qn(record, G, textValue(legacy.lengthText));
                            Qn(record, Q, legacy.lengthText?.accessibility?.accessibilityData?.label);
                            Qn(record, J, legacy.thumbnail?.thumbnails);
                            Qn(record, z, yo(legacy.shortBylineText?.runs?.[0]));
                            Qn(record, P, textValue(legacy.descriptionSnippet));
                            Qn(record, Z, zo(legacy));
                            const url = legacy.navigationEndpoint?.commandMetadata?.webCommandMetadata?.url;
                            if (typeof url === "string" && url.startsWith("/"))
                                record[tt] = dt + url;
                        }
                        else if (modern) {
                            if (!validVideoId(modern.contentId) || modern.contentType && modern.contentType !== "LOCKUP_CONTENT_TYPE_VIDEO")
                                continue;
                            record.id = modern.contentId;
                            record[tt] = dt + "/watch?v=" + record.id;
                            Qn(record, q, modern.setVideoId);
                            Qn(record, X, textValue(ko(modern)));
                            const badge = So(Co(modern)), shortTime = textValue(Lo(badge));
                            if (shortTime) {
                                record[W] = Ao(shortTime);
                                record[G] = shortTime;
                            }
                            Qn(record, Q, badge?.thumbnailBadgeViewModel?.rendererContext?.accessibilityContext?.label);
                            Qn(record, J, wo(modern));
                            Qn(record, z, _o(modern));
                        }
                        else {
                            const id = Io(shorts);
                            if (!validVideoId(id))
                                continue;
                            record.id = id;
                            record.isShort = true;
                            Qn(record, X, textValue(Eo(shorts)));
                            Qn(record, Z, textValue(shorts.overlayMetadata?.secondaryText));
                            Qn(record, J, shorts.thumbnail?.sources || shorts.thumbnailViewModel?.image?.sources);
                            const url = shorts?.[U]?.[R]?.commandMetadata?.webCommandMetadata?.url;
                            if (typeof url === "string" && url.startsWith("/"))
                                record[tt] = dt + url;
                        }
                        out.push(record);
                    }
                }
                async function exportHistory() {
                    if (Fo || playlistWritePending)
                        return;
                    Fo = !0;
                    Uo = false;
                    let t;
                    try {
                        const e = await getSessionAuthorization();
                        let n = await uo({ browseId: E }, e), o = Sn(n)?.sectionListRenderer?.[S];
                        if (Array.isArray(o)) {
                            const i = n[N]?.pageHeaderRenderer?.pageTitle || "History", r = [];
                            ii(r, o);
                            const a = Le.exportingHistory;
                            let c, s = 100;
                            const seen = new Set();
                            for (; !Uo && (c = nextPageToken(o, seen));)
                                r.length > s && (s *= 10), t = Bo(t, a, r.length / s), n = await uo({ continuation: c }, e), o = requirePage(n), ii(r, o);
                            if (t && !Uo && Bo(t, a, 1), !Uo) {
                                const t = { title: i, sections: r };
                                ti(JSON.stringify(t, null, 2));
                            }
                        }
                        else {
                            diagnostic("INITIAL_PAGE_UNKNOWN");
                            throw Error("History layout not recognized");
                        }
                    }
                    catch (t) {
                        zr("⚠️   " + t.message);
                    }
                    finally {
                        qo(t);
                    }
                }
                function ii(t, e) {
                    if (Array.isArray(e))
                        for (const n of e) {
                            const e = n.itemSectionRenderer;
                            if (e) {
                                const n = [];
                                if (extractVideoRecords(n, e?.[S]), n.length) {
                                    const o = e?.[N]?.itemSectionHeaderRenderer?.[X], i = o?.runs?.[0]?.text || o?.simpleText;
                                    t.push({ title: i, videos: n });
                                }
                            }
                        }
                }
                const selectionFilter = function () {
                    const n = `${ft}-select-filter`, o = `${n}-close`;
                    let r, c;
                    function s() { actionMenu.U(), r && (r.remove(), r = null), selectionBar.h(); }
                    function l() {
                        if (c && (c(), c = null), r) {
                            const t = optionsState[et];
                            r.getAttribute(ie) !== t && (r.setAttribute(ie, t), "custom" === t && (c = Mr(r, "filterPosition")));
                        }
                    }
                    return { t: function () {
                            if (!r) {
                                r = e.createElement("div"), r[D] = n;
                                const c = n + "-help";
                                const d = oo(o, "close") + io(o, Le.close);
                                const p = oo(c, `${ft}:${ft}-help`) + io(c, Le.filterHelpTooltip);
                                const u = oo("done", "icons:done");
                                const f = `<header><yt-icon icon="icons:filter-list"></yt-icon>${`<span id="${X}">${Le.selectWithFilter}</span>`}${p}${d}</header>`;
                                const h = `<input type="radio" name="source" value="${X}" id="source-title" checked><label for="source-title">${Le.title}</label>`;
                                const $ = `<input type="radio" name="source" value="${z}" id="source-channel"><label for="source-channel">${Le.channelName}</label>`;
                                const b = `<input type="radio" name="source" value="${K}" id="source-watched"><label for="source-watched">${Le.watched}</label>`;
                                const y = `<input type="radio" name="source" value="${V}" id="source-duration"><label for="source-duration">${Le.duration}</label>`;
                                const m = `<section><input id="value"><output style="display: none; width: 3em; text-align: right;"><span></span> %</output>${u}</section>`;
                                const _ = n + "-case-sensitive";
                                const x = `<footer>${`<div><input type="checkbox" id="${_}"><label for="${_}">${Le.caseSensitive}</label></div>`}</footer>`;
                                r.innerHTML = fn.createHTML(`<div id="drag-handle"><hr><hr></div><div id="content">${f}<div id="choice">${h}${$}${b}${y}</div>${m}${x}</div>`);
                                const g = encodeURI("https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Cheatsheet");
                                a(i("#content > header > #" + c, r), ye, () => t.open(g, "_blank")), a(i("#" + o, r), ye, s);
                                let v = optionsState.filter[X];
                                const w = i("section > input", r);
                                w.style.width = "80%";
                                const k = w.nextElementSibling;
                                a(w, de, () => { v.value = w.value, "range" === w.type && (k.firstElementChild.innerHTML = fn.createHTML(v.value)); });
                                const E = i(`#${_}`, r);
                                E.checked = v.option, a(E, ae, () => { v.option = E.checked; }), a(i("#source-title", r), ae, () => { v = optionsState.filter[X], w.style.width = "80%", w.removeAttribute("type"), w.removeAttribute("min"), w.removeAttribute("max"), w.removeAttribute("step"), w.value = v.value, w.focus(), k.style.display = "none", E.checked = v.option, E.nextElementSibling.textContent = Le.caseSensitive; }), a(i("#source-channel", r), ae, () => { v = optionsState.filter.channel, w.style.width = "80%", w.removeAttribute("type"), w.removeAttribute("min"), w.removeAttribute("max"), w.removeAttribute("step"), w.value = v.value, w.focus(), k.style.display = "none", E.checked = v.option, E.nextElementSibling.textContent = Le.caseSensitive; }), a(i("#source-watched", r), ae, () => { v = optionsState.filter.watched, w.style.width = "70%", w.removeAttribute("step"), w.setAttribute("type", "range"), w.setAttribute("min", "0"), w.setAttribute("max", "100"), w.value = v.value, w.focus(), k.style.display = "block", k.firstElementChild.innerHTML = fn.createHTML(v.value), E.checked = v.option, E.nextElementSibling.textContent = Le.invertFilter; }), a(i("#source-duration", r), ae, () => { v = optionsState.filter.duration, w.style.width = "80%", w.removeAttribute("min"), w.removeAttribute("max"), w.setAttribute("type", W), w.setAttribute("step", "1"), w.value = v.value, w.focus(), k.style.display = "none", E.checked = v.option, E.nextElementSibling.textContent = Le.invertFilter; });
                                const I = () => i('input[name="source"]:checked', r)?.value || X, T = () => function (t, e, n) {
                                    if (t)
                                        try {
                                            const o = n === K ? t : n === V ? Ao(t) : new RegExp(t, e ? "i" : ""), i = allMountedCheckboxes();
                                            for (const t of i) {
                                                const i = videoHostForCheckbox(t), r = rendererAdapters.P(i);
                                                if (r)
                                                    switch (n) {
                                                        case X:
                                                            o.test(r.v(i)) && (t.checked = !0);
                                                            break;
                                                        case z:
                                                            {
                                                                const e = r.I(i);
                                                                (o.test(e?.name) || o.test(e?.url)) && (t.checked = !0);
                                                            }
                                                            break;
                                                        case K:
                                                            {
                                                                const n = r.A(i) || 0;
                                                                (e ? n >= o : n <= o) && (t.checked = !0);
                                                            }
                                                            break;
                                                        case V: {
                                                            const n = r.T(i) || 0;
                                                            n && (e ? n >= o : n <= o) && (t.checked = !0);
                                                        }
                                                    }
                                            }
                                            selectionBar.h();
                                        }
                                        catch (t) {
                                            zr("👎   " + Le.invalidFilter);
                                        }
                                }(w.value, !E.checked, I());
                                a(w, "keyup", t => "Enter" === t.key && T()), a(i("#content > section > #done", r), ye, T), e.body.appendChild(r), l(), focusSelection(w), selectionBar.h();
                            }
                        },
                        o: s,
                        B: l,
                        get _() { return n; },
                        get Y() { return o; },
                        get q() { return null != r; } };
                }();
                function addToQueue() {
                    try {
                        const ids = selectedVideoIds();
                        const t = function () {
                            const t = ids, e = t[0];
                            return { commandMetadata: { webCommandMetadata: { sendPost: !0 } }, signalServiceEndpoint: { signal: "CLIENT_SIGNAL", actions: [{ addToPlaylistCommand: { videoIds: t,
                                                listType: "PLAYLIST_EDIT_LIST_TYPE_QUEUE",
                                                openMiniplayer: !0,
                                                onCreateListCommand: { createPlaylistServiceEndpoint: { params: "CAQ%3D", videoIds: t }, commandMetadata: { webCommandMetadata: { sendPost: !0, apiUrl: "/youtubei/v1/playlist/create" } } },
                                                videoCommand: { commandMetadata: { webCommandMetadata: { url: "/watch?v=" + e, webPageType: "WEB_PAGE_TYPE_WATCH", rootVe: 3832 } }, watchEndpoint: { videoId: e } } } }] } };
                        }();
                        Do(t), !optionsState.preserveSelection && deselectAllVideos();
                    }
                    catch (err) {
                        warnOperation("Queue", err);
                    }
                }
                async function addToWatchLater() {
                    try {
                        const ids = selectedVideoIds();
                        await editPlaylist(buildPlaylistEdit(w, "WL", ids, k), "Save to Watch later");
                        if (!optionsState.preserveSelection)
                            deselectAllVideos();
                    }
                    catch (err) {
                        warnOperation("Watch later", err);
                    }
                }
                async function reverseSelectedVideos() {
                    try {
                        const ids = selectedPlaylistIds(), anchor = ids.pop();
                        if (!ids.length)
                            return;
                        const command = buildPlaylistEdit(I, Se, ids);
                        command[B].actions.forEach(x => x.movedSetVideoIdPredecessor = anchor);
                        const id = Se;
                        await editPlaylist(command, "Reverse order");
                        if (id === Se) {
                            deselectAllVideos();
                            refreshPlaylist(id);
                        }
                    }
                    catch (err) {
                        warnOperation("Reverse order", err);
                    }
                }
                async function moveSelectionAfter() {
                    try {
                        const anchor = Bn();
                        if (!anchor)
                            return;
                        const ids = selectedPlaylistIds().reverse().filter(x => x !== anchor);
                        if (!ids.length)
                            return;
                        const id = Se, command = buildPlaylistEdit(I, id, ids);
                        command[B].actions.forEach(x => x.movedSetVideoIdPredecessor = anchor);
                        await editPlaylist(command, "Move after");
                        if (id === Se) {
                            deselectAllVideos();
                            refreshPlaylist(id);
                        }
                    }
                    catch (err) {
                        warnOperation("Move after", err);
                    }
                }
                async function moveSelectionToTop() {
                    try {
                        const ids = selectedPlaylistIds().reverse(), id = Se;
                        await editPlaylist(buildPlaylistEdit(I, id, ids), "Move to top");
                        if (id === Se) {
                            deselectAllVideos();
                            refreshPlaylist(id);
                        }
                    }
                    catch (err) {
                        warnOperation("Move to top", err);
                    }
                }
                async function moveSelectionToBottom() {
                    try {
                        const ids = selectedPlaylistIds(), id = Se;
                        await editPlaylist(buildPlaylistEdit("ACTION_MOVE_VIDEO_BEFORE", id, ids), "Move to bottom");
                        if (id === Se) {
                            deselectAllVideos();
                            refreshPlaylist(id);
                        }
                    }
                    catch (err) {
                        warnOperation("Move to bottom", err);
                    }
                }
                async function addToPlaylist(t) {
                    if (playlistWritePending || bulkDialog?.open || bulkPicker?.open) {
                        warnOperation("Save to playlist", Error("Another operation is still running"));
                        return;
                    }
                    let e;
                    try {
                        e = validVideoId(t) ? [t] : selectedVideoIds();
                    }
                    catch (err) {
                        warnOperation("Save to playlist", err);
                        return;
                    }
                    if (e.length > 1 || uncertainTargets.size) {
                        try {
                            await bulkSave(e);
                        }
                        catch (err) {
                            warnOperation("Save to playlist", err);
                        }
                        return;
                    }
                    await nativeSave(e);
                }
                async function nativeSave(e) {
                    if (e.length) {
                        const t = { addToPlaylistServiceEndpoint: { videoId: e[0] } };
                        try {
                            const n = await sendNativeServiceRequest(t), o = n?.[O]?.[S]?.[0]?.addToPlaylistRenderer;
                            if (o) {
                                const t = o.actions?.[1]?.buttonRenderer?.command?.commandExecutorCommand?.commands?.[1]?.showDialogCommand?.panelLoadingStrategy?.inlineContent?.dialogViewModel?.customContent?.createPlaylistDialogFormViewModel;
                                t && (t.videoIds = e);
                                const n = e.map(t => ({ action: w, addedVideoId: t })), i = e.map(t => ({ action: "ACTION_REMOVE_VIDEO_BY_VIDEO_ID", removedVideoId: t }));
                                o.playlists?.forEach(t => {
                                    const o = t.playlistAddToOptionRenderer;
                                    if (o) {
                                        e.length > 1 && (o.containsSelectedVideos = "NONE");
                                        const t = o.addToPlaylistServiceEndpoint?.[B];
                                        t && (t.actions = n);
                                        const r = o.removeFromPlaylistServiceEndpoint?.[B];
                                        r && (r.actions = i);
                                    }
                                });
                                !function (t, e = null, n = !0, o = Vo) { e && void 0 === e[0] || co({ bubbles: !0, composed: !0, detail: { actionName: t, optionalAction: n, args: e, disableBroadcast: !1, returnValue: [] } }, _e, o); }(Te, [{ openPopupAction: { popupType: "DIALOG", popup: { addToPlaylistRenderer: o } } }, Vo]);
                            }
                            else {
                                diagnostic("DIALOG_LAYOUT_UNKNOWN");
                                throw Error("Add-to-playlist dialog layout not recognized");
                            }
                        }
                        catch (t) {
                            zr("⚠️   " + t.message);
                        }
                    }
                }
                function bulkPlaylistOptions(response) {
                    const data = response?.data || response;
                    const renderer = data?.contents?.find?.(item => item?.addToPlaylistRenderer)?.addToPlaylistRenderer || data?.actions?.find?.(item => item?.openPopupAction?.popup?.addToPlaylistRenderer)?.openPopupAction?.popup?.addToPlaylistRenderer;
                    if (!Array.isArray(renderer?.playlists))
                        throw Error("Playlist picker layout not recognized");
                    const options = [], seen = new Set();
                    for (const item of renderer.playlists) {
                        const option = item?.playlistAddToOptionRenderer, endpoint = option?.addToPlaylistServiceEndpoint?.playlistEditEndpoint || option?.removeFromPlaylistServiceEndpoint?.playlistEditEndpoint;
                        if (typeof endpoint?.playlistId !== "string" || !endpoint.playlistId || seen.has(endpoint.playlistId))
                            continue;
                        const title = textValue(option.title) || textValue(option.playlistTitle) || endpoint.playlistId;
                        options.push({ id: endpoint.playlistId, title });
                        seen.add(endpoint.playlistId);
                    }
                    if (!options.length)
                        throw Error("No editable destination playlist found");
                    return options.sort((a, b) => a.title.localeCompare(b.title));
                }
                function chooseBulkPlaylist(options, count) {
                    const dialog = makeBulkDialog("Save " + count + " videos to playlist");
                    bulkPicker = dialog;
                    bulkParagraph(dialog, "Choose an existing playlist. Create a new playlist in YouTube first if needed.");
                    const select = e.createElement("select");
                    select.setAttribute("aria-label", "Destination playlist");
                    select.style.width = "100%";
                    select.style.padding = "8px";
                    const placeholder = e.createElement("option");
                    placeholder.value = "";
                    placeholder.textContent = "Choose a playlist";
                    select.append(placeholder);
                    for (const option of options) {
                        const node = e.createElement("option");
                        node.value = option.id;
                        node.textContent = option.title;
                        select.append(node);
                    }
                    dialog.append(select);
                    return new Promise(resolve => {
                        let done = false;
                        const finish = id => {
                            if (done)
                                return;
                            done = true;
                            dialog.close();
                            dialog.remove();
                            bulkPicker = null;
                            resolve(id);
                        };
                        const go = bulkButton("Continue", () => {
                            if (select.value)
                                finish(select.value);
                        });
                        go.disabled = true;
                        select.onchange = () => go.disabled = !select.value;
                        dialog.append(go);
                        if (count <= BULK_MAX_SIZE && !uncertainTargets.size) {
                            dialog.append(bulkButton("Native create/remove options", () => finish({ native: true })));
                            bulkParagraph(dialog, "Native options are not batch-verified.");
                        }
                        dialog.append(bulkButton("Cancel", () => finish(null)));
                        dialog.addEventListener("cancel", event => { event.preventDefault(); finish(null); });
                        dialog.addEventListener("close", () => finish(null));
                        dialog.showModal();
                    });
                }
                async function bulkSave(ids) {
                    if (playlistWritePending || Fo || bulkPicker?.open || bulkDialog?.open)
                        throw Error("Another operation is still running");
                    const context = bulkContext();
                    // Lock while requesting the destination list and awaiting the user's choice.
                    playlistWritePending = true;
                    let options, id;
                    try {
                        const response = await sendNativeServiceRequest({ addToPlaylistServiceEndpoint: { videoId: ids[0] } });
                        bulkCheck(context);
                        options = bulkPlaylistOptions(response);
                        id = await chooseBulkPlaylist(options, ids.length);
                        bulkCheck(context);
                    }
                    finally {
                        playlistWritePending = false;
                    }
                    if (!id)
                        return;
                    if (id.native) {
                        await nativeSave(ids);
                        return;
                    }
                    await editPlaylist(buildPlaylistEdit(w, id, ids, k), "Save to " + (options.find(option => option.id === id)?.title || "playlist"));
                    if (!optionsState.preserveSelection)
                        deselectAllVideos();
                    if (id === Se) {
                        updatePlaylistSidebar();
                        refreshPlaylist(id);
                    }
                }
                function copyVideos() {
                    try {
                        const ids = selectedVideoIds();
                        setInternalClipboard(ids, true);
                        actionAnimation.J("copy");
                    }
                    catch (err) {
                        warnOperation("Copy", err);
                    }
                }
                async function pasteVideos(input) {
                    const id = Se;
                    try {
                        let ids;
                        if (Array.isArray(input))
                            ids = input;
                        else {
                            const context = bulkContext();
                            ids = await requestClipboard();
                            bulkCheck(context);
                        }
                        if (!Array.isArray(ids) || !ids.length || ids.length > 50000 || ids.some(id => !validVideoId(id)))
                            throw Error("Invalid or empty clipboard");
                        if (Array.isArray(input))
                            setInternalClipboard(ids);
                        actionAnimation.J("paste");
                        await editPlaylist(buildPlaylistEdit(w, id, ids, k), "Paste videos");
                        if (id === Se) {
                            updatePlaylistSidebar();
                            if (!optionsState.preserveSelection)
                                deselectAllVideos();
                            refreshPlaylist(id);
                        }
                    }
                    catch (err) {
                        warnOperation("Paste", err);
                    }
                    finally {
                        selectionBar.j = 0;
                    }
                }
                async function $i() {
                    const ids = selectedPlaylistIds(), command = buildPlaylistEdit("ACTION_REMOVE_VIDEO", Se, ids);
                    command[B].clientActions = [{ playlistRemoveVideosAction: { setVideoIds: [...ids] } }];
                    const result = await editPlaylist(command, "Remove videos");
                    refreshPlaylist(command.playlistEditEndpoint.playlistId);
                    if (ln) {
                        const target = i("ytd-playlist-byline-renderer"), byline = result?.data?.newHeader?.playlistHeaderRenderer?.byline;
                        if (target && byline)
                            target.data = byline;
                    }
                }
                async function removeSelectedVideos(t) {
                    t && actionAnimation.J("cut");
                    try {
                        assertMountedSelection();
                        const e = selectedHosts();
                        selectionBar.j = en || nn ? e.length : 0, t && setInternalClipboard(selectedIdsFromHosts(e), true), en ? await async function (t) {
                            for (const e of t) {
                                const n = rendererAdapters.P(e)?.M(e);
                                if (n) {
                                    const o = n.actions.slice(0, e === t[t.length - 1] ? 3 : 2), i = n.feedbackToken;
                                    await sendNativeServiceRequest({ feedbackEndpoint: { feedbackToken: i, actions: o } }), e.setAttribute("hidden", "");
                                }
                            }
                        }(e) : nn ? await async function (t) {
                            for (const e of t) {
                                const t = e[O];
                                if (t) {
                                    const n = Ho(t.contentId);
                                    const result = await sendNativeServiceRequest(n);
                                    if (result.data.status === "STATUS_SUCCEEDED" || result.data.responseContext?.consistencyTokenJar)
                                        e.setAttribute("hidden", "");
                                    else {
                                        diagnostic("WRITE_UNCERTAIN");
                                        throw Error("Unlike result not confirmed; refresh and inspect before retrying");
                                    }
                                }
                            }
                        }(e) : await $i(), deselectAllVideos();
                    }
                    catch (t) {
                        const e = t.args?.[1];
                        zr("👎   " + (400 === e?.code && Le.alreadyRemoved || e?.message || t?.message || Le.invalidData));
                    }
                    finally {
                        selectionBar.j = 0;
                    }
                }
                function confirmRemoveVideos(t) { n(() => optionsState.noRemovalConfirmation ? removeSelectedVideos(t) : removeConfirmation.W()?.then(e => e && removeSelectedVideos(t))); }
                function cutVideos() { confirmRemoveVideos(!0); }
                function selectDuplicates() {
                    const t = optionsState.findDuplicatesBackwards ? [...allMountedCheckboxes()].reverse() : allMountedCheckboxes(), e = {};
                    let n = !1;
                    for (const o of t) {
                        const t = rendererAdapters.u(videoHostForCheckbox(o));
                        t && (e[t] = (e[t] || 0) + 1, e[t] > 1 && (o.checked = !0, n = !0));
                    }
                    !n && zr("👍   " + Le.noDuplicatesFound), selectionBar.G();
                }
                const xi = t => "UC" === mo(t?.[j]?.[H])?.browseId;
                function selectUnavailableVideos() {
                    const t = allMountedCheckboxes();
                    let e = !1;
                    for (const n of t) {
                        const t = videoHostForCheckbox(n)?.[O];
                        (nn ? xi(t) : t?.isPlayable === false || !validVideoId(rendererAdapters.u(videoHostForCheckbox(n))) && !!setVideoIdForCheckbox(n)) && (n.checked = !0, e = !0);
                    }
                    !e && zr("👍   " + Le.noUnavailablesFound), selectionBar.G();
                }
                const vi = function () {
                    const t = `${ft}-choose-format-${mt}`, n = !0;
                    let o, r, s;
                    const l = () => +(o && i("section > label > input[type=radio][name=type]:checked", o))?.value, d = t => { c(e, pe, s, n), o.close(t), r(t), r = null; }, p = () => {
                        if (!o) {
                            o = e.createElement("dialog"), o[D] = t, o.className = wt, o.innerHTML = fn.createHTML(`<form method="dialog"><header></header><section><label><input type="radio" name="type" value="0" checked>JSON</label><label><input type="radio" name="type" value="1">TEXT</label><label><input type="radio" name="type" value="2">HTML</label></section><footer><button id="cancel">${Le.cancel}</button><button id="submit">${Le.save || "Speichern"}</button></footer></form>`);
                            const n = i("button#cancel", o), r = i("button#submit", o);
                            a(n, ye, () => d(-1)), a(r, ye, () => d(l())), s = t => {
                                switch (t.key) {
                                    case "Escape":
                                        d(-1);
                                        break;
                                    case " ":
                                    case "Enter":
                                        d(t.target === r ? l() : -1);
                                        break;
                                    case "Tab":
                                    case "ArrowLeft":
                                    case "ArrowRight": t.target === n ? r.focus() : n.focus();
                                }
                                ao(t);
                            }, e.body.appendChild(o);
                        }
                    };
                    return { W() {
                            if (!o?.open)
                                return !o && p(), i("header", o).textContent = Le.chooseOutputFormat, a(e, pe, s, n), o.showModal(), new Promise(t => r = t);
                        }, X() { o && (c(e, pe, s, n), o.remove(), o = null); }, get _() { return t; } };
                }();
                const exportSelection = function () {
                    function o(t) {
                        switch (t) {
                            case 0: return JSON.stringify(selectedIdsFromHosts());
                            case 1: return selectedIdsFromHosts().join("\n");
                            case 2: return [...selectedCheckboxes()].map(t => {
                                const e = videoHostForCheckbox(t), n = rendererAdapters.P(e);
                                if (n) {
                                    const t = n._(e), o = n.v(e), i = n.k(e);
                                    if (t && o && i)
                                        return `<a href="${dt}/watch?v=${t}" style="display:block"><img src="${i}" style="width:150px"><span style="margin:5px">${o}</span></a>`;
                                }
                                return "";
                            }).join("\n");
                        }
                    }
                    return () => {
                        vi.W().then(i => {
                            const r = te[i];
                            if (r) {
                                try {
                                    assertMountedSelection();
                                }
                                catch (err) {
                                    warnOperation("Export", err);
                                    return;
                                }
                                const a = o(i), c = new Blob([a], { type: r }), s = URL.createObjectURL(c), l = e.createElement("a");
                                l.href = s, l.download = ft + "_export_from_" + Gn(Be), e.body.appendChild(l), l.click(), n(() => l.remove(), t.URL.revokeObjectURL(s));
                            }
                        });
                    };
                }();
                const importVideos = () => {
                    const t = e.createElement(de);
                    t.id = "msfy-import-file", t.type = "file", t.accept = te.toString(), t.onchange = e => {
                        const o = e.target?.files?.[0];
                        o && function (t) {
                            if (t) {
                                const e = new FileReader;
                                e.onload = e => {
                                    try {
                                        function n(t, e) {
                                            switch (t) {
                                                case Xt: return e = JSON.parse(e), In(e) ? e.videos?.map(t => t[D]) : [...e.matchAll(/"([\w-]{11})"/g)].map(t => t[1]);
                                                case Kt: return [...e.matchAll(/([\w-]{11})([\r\n\s]|$)/g)].map(t => t[1]);
                                                case Zt: return [...e.matchAll(/\/watch\?v=([\w-]{11})([\r\n\s"]|$)/g)].map(t => t[1]);
                                            }
                                        }
                                        const o = n(t.type, e.target.result);
                                        if (!isValidClipboardList(o))
                                            throw new Error;
                                        pasteVideos(o);
                                    }
                                    catch (i) {
                                        zr("👎   " + Le.invalidData);
                                    }
                                }, e.readAsText(t);
                            }
                        }(o), n(() => t.remove());
                    }, e.body.appendChild(t), t.click();
                };
                const actionMenu = function () {
                    let n, o, s, l, d, p, u, f, h, $;
                    const b = `${ft}-clear-clipboard`;
                    const y = `${ft}-action-paste`;
                    const systemPaste = `${ft}-system-paste`;
                    const m = [{ _: `${ft}-options-page`, Z: () => sendToContent("options-tab", "settings"), K: "icons:settings", tt: () => Le.tabSettings, et: () => !0, nt: () => $ > 2 ? 'separator="bottom"' : void 0 },
                        { _: `${ft}-action-add-to-queue`, Z: addToQueue, K: "add_to_queue_tail", tt: () => Le.addToQueue, et: () => d },
                        { _: `${ft}-action-add-to-watch-later`, Z: addToWatchLater, K: "watch_later", tt: () => Le.addToWatchLater, et: () => d && !ln && on },
                        { _: `${ft}-action-add-to-playlist`, Z: addToPlaylist, K: "playlist_add", tt: () => Le.addToPlaylist, et: () => d && on },
                        { _: `${ft}-action-remove-videos`, Z: confirmRemoveVideos, K: "delete", tt: () => Le.removeVideos, et: () => d && (p || nn) },
                        { _: `${ft}-action-move-to-top`, Z: moveSelectionToTop, K: "vertical_align_top", tt: () => Le.moveToTop, et: () => d && u && !en && !l },
                        { _: `${ft}-action-move-to-bottom`, Z: moveSelectionToBottom, K: "vertical_align_bottom", tt: () => Le.moveToBottom, et: () => d && u && !en && !l },
                        { _: `${ft}-action-reverse`,
                            Z: reverseSelectedVideos,
                            K: "icons:swap-vert",
                            tt: () => Le.reverseOrder,
                            et: () => s > 1 && u && (() => {
                                const t = selectedCheckboxes();
                                let e;
                                for (const n of t) {
                                    const t = videoHostForCheckbox(n);
                                    if (e && e !== t)
                                        return !1;
                                    e = t.nextElementSibling;
                                }
                                return !0;
                            })() },
                        { _: `${ft}-action-select-duplicates`, Z: selectDuplicates, K: "icons:find-in-page", tt: () => Le.selectDuplicates, et: () => !d && p && !Ze },
                        { _: `${ft}-action-select-unavailables`, Z: selectUnavailableVideos, K: "icons:visibility-off", tt: () => Le.selectUnavailables, et: () => !d && (p || nn) && pn },
                        { _: `${ft}-action-select-unwatched`, Z: () => selectUnwatched(false), K: "icons:visibility-off", tt: () => "Select all unwatched", et: () => !f && !en && !Fo },
                        { _: `${ft}-action-select-unwatched-no-upcoming`, Z: () => selectUnwatched(true), K: "icons:visibility-off", tt: () => "Select all unwatched (exclude upcoming)", et: () => !f && !en && !Fo },
                        { _: `${ft}-action-select-filter`, Z: selectionFilter.t, K: "icons:filter-list", tt: () => Le.selectWithFilter, et: () => !(selectionFilter.q || f) },
                        { _: `${ft}-import-videos`, Z: importVideos, K: "icons:file-upload", tt: () => Le.importVideos, et: () => u && !en && !nn },
                        { _: `${ft}-download-selection`, Z: exportSelection, K: "icons:file-download", tt: () => Le.exportSelection, et: () => d },
                        { _: `${ft}-download-playlist`, Z: exportPlaylist, K: "icons:cloud-download", tt: () => Le.exportPlaylist, et: () => an && !Fo },
                        { _: `${ft}-download-history`, Z: exportHistory, K: "icons:cloud-download", tt: () => Le.exportHistory, et: () => en && !Fo },
                        { _: `${ft}-action-load-entire-playlist`, Z: Ko, K: "icons:archive", tt: () => Le.loadEntirePlaylist, et: () => an && !(Fo || Cn()) },
                        { _: `${ft}-action-load-entire-history`, Z: Ko, K: "icons:archive", tt: () => Le.loadEntireHistory, et: () => en && !(Fo || Cn()) },
                        { _: `${ft}-action-load-entire-page`, Z: Ko, K: "icons:archive", tt: () => Le.loadEntirePage, et: () => !(sn || an || en || Fo || Cn()) },
                        { _: `${ft}-action-copy`, Z: copyVideos, K: "icons:content-copy", tt: () => Le.copy, et: () => d, nt: () => 'separator="top"' },
                        { _: `${ft}-action-cut`, Z: cutVideos, K: "icons:content-cut", tt: () => Le.cut, et: () => d && (p || nn) },
                        { _: y, Z: pasteVideos, K: "icons:content-paste", tt: () => `${Le.paste} (${clipboardSize()})`, et: () => hasInternalClipboard() && u && !en && !nn, nt: () => d ? void 0 : 'separator="top"', ot: `<button id="${b}">❌</button>` },
                        { _: systemPaste, Z: pasteFromSystemClipboard, K: "icons:content-paste", tt: () => "Paste from system clipboard", et: () => u && !en && !nn && !Fo },
                        { _: `${ft}-action-move-after`, Z: moveSelectionAfter, K: "arrow_back", tt: () => Le.moveAfter, et: () => h && d && u && !l && Bn() }];
                    function _(t) {
                        t.stopPropagation();
                        const e = t.target.closest?.("[id]")?.id;
                        if (e)
                            if (e === b)
                                setInternalClipboard(), i(`.${At}:has(> #${y})`, n)?.remove();
                            else {
                                const entry = m.find(item => item._ === e);
                                if (entry) {
                                    actionMenu.U();
                                    entry._ === systemPaste ? entry.Z(t) : entry.Z();
                                }
                            }
                    }
                    const x = (() => { const t = (t = o.at(0)) => (o.at(o.indexOf(t) - 1) || o.at(-1)).focus(), e = (t = o.at(-1)) => (o.at(o.indexOf(t) + 1) || o.at(0)).focus(), n = { Escape: () => actionMenu.U(), Home: () => o.at(0).focus(), End: () => o.at(-1).focus(), Tab: (n, o) => no(o) ? t(n) : e(n), ArrowUp: t, ArrowLeft: t, ArrowDown: e, ArrowRight: e, " ": (_, event) => _(event), Enter: (_, event) => _(event) }; return { handler: t => n[t] }; })();
                    function g(t) {
                        if (!qn()) {
                            const e = x.handler(t.key);
                            if (e) {
                                const n = o.find(e => e === t.target);
                                ao(t), e(n, t);
                            }
                        }
                    }
                    function v() { actionMenu.U(); }
                    function w() { h && actionMenu.U(), selectionBar.it(); }
                    return { W(i, c) {
                            const b = !n || h;
                            if (this.U(), b) {
                                h = "number" == typeof i && "number" == typeof c;
                                const b = selectionBar.rt;
                                s = selectionBar.ct, l = s === b, d = !!s, f = 0 === b, u = Xe && on, p = Ue && !f;
                                const y = m.filter(t => t.et());
                                $ = y.length, y.length && (!function (i, a, c) { n = e.createElement("div"), n[D] = `${ft}-action-menu`, n.innerHTML = fn.createHTML(`<div id="listbox" class="${zt}" tabindex="-1">${i.map(({ _: t, K: e, tt: n, nt: o, ot: i }) => `<div class="${At}" tabindex="-1" ${o?.() || ""}><div id="${t}" tabindex="0"><yt-icon icon="${e}"></yt-icon>${n()}${i || ""}</div></div>`).join("")}</div>`), h ? (n.className = `${ft}-context-menu`, n.style.setProperty("--x", a + t.scrollX + "px"), n.style.setProperty("--y", c + t.scrollY + "px"), n.style.setProperty("--scroll-y", t.scrollY + "px"), e.body.appendChild(n)) : (n.className = `${ft}-bar-menu`, selectionBar.st(n)), o = [...r(`.${At} > div`, n)]; }(y, i, c), a(e, pe, g, !0), a(n, ye, _, !0), a(n, se, ao, !0), a(t, ye, v), a(t, $e, w, !0));
                            }
                        }, U() { n && (c(e, pe, g, !0), c(n, ye, _, !0), c(n, se, ao, !0), c(t, ye, v), c(t, $e, w, !0), n.remove(), n = o = null); } };
                }();
                const Ii = t => (ao(t), actionMenu.U());
                const removeConfirmation = function () {
                    const t = `${ft}-confirm-remove-${mt}`, n = !0;
                    let o, r, s;
                    const l = t => { c(e, pe, s, n), o.close(t), r(t), r = null; }, d = () => {
                        if (!o) {
                            o = e.createElement("dialog"), o[D] = t, o.className = wt, o.innerHTML = fn.createHTML(`<form method="dialog"><header></header><section>${Le.confirmRemoveContent}</section><footer><button id="cancel">${Le.cancel}</button><button id="submit">${Le.remove}</button></footer></form>`);
                            const n = i("button#cancel", o), r = i("button#submit", o);
                            a(n, ye, () => l(!1)), a(r, ye, () => l(!0)), s = t => {
                                switch (t.key) {
                                    case "Escape":
                                        l(!1);
                                        break;
                                    case " ":
                                    case "Enter":
                                        l(t.target === r);
                                        break;
                                    case "Tab":
                                    case "ArrowLeft":
                                    case "ArrowRight": t.target === n ? r.focus() : n.focus();
                                }
                                ao(t);
                            }, e.body.appendChild(o);
                        }
                    };
                    return { W() {
                            if (!o?.open)
                                return !o && d(), i("header", o).textContent = Le.removeVideos, a(e, pe, s, n), o.showModal(), new Promise(t => r = t);
                        }, o: () => { o && (c(e, pe, s, n), o.remove(), o = null); }, get _() { return t; } };
                }();
                let Mi;
                const selectionBar = function () {
                    const r = `${ft}-bar-${mt}`, s = `${ft}:${ft}`;
                    let l, d, p, u, f, h, b, y, m, _ = 0;
                    const x = (t, e) => e ? t.setAttribute(ne, "") : t.removeAttribute(ne);
                    const g = { _: `${ft}-close`, lt() { return oo(this._, "close") + io(this._, Le.close); }, Z: () => setMultiselectMode(!1) };
                    const w = { _: "selection", lt() { return `<span id="${this._}" title="00:00:00"></span><span>${Le.selected}</span>`; }, h() {
                            if (this.dt.textContent = `${u} / ${d}` + (selectionStore.size > u ? ` (+${selectionStore.size - u} not rendered)` : ""), f && !h) {
                                const t = rendererAdapters.N();
                                if (t !== y) {
                                    y = t;
                                    const e = Math.floor(t / 86400), o = (e > 0 ? e + ":" : "") + new Date(1e3 * t).toISOString().substring(11, 19);
                                    this.dt.title = o;
                                }
                            }
                        } };
                    const k = { _: "select", lt() { return oo(this._, s + "-select-all") + io(this._, Le.selectAllVideos); }, h() { x(this.dt, u === d); }, Z: t => (Ii(t), selectAllVideos()) };
                    const E = [g, w, k, { _: "unselect", lt() { return oo(this._, s + "-unselect-all") + io(this._, Le.deselectAllVideos); }, h() { f && x(this.dt, !u); }, Z: t => (Ii(t), deselectAllVideos()) }, { _: "menu", lt() { return oo(this._, "more_vert"); }, Z: t => (ao(t), actionMenu.W()) }];
                    function I() {
                        const e = l.getBoundingClientRect();
                        const n = e.x;
                        const o = e.y;
                        const i = l.clientWidth + 18;
                        const r = l.clientHeight + 2;
                        const a = t.innerWidth - 240 < n + i;
                        const c = t.innerHeight / 2 > o + r;
                        a ? l.classList.add("right-side") : l.classList.remove("right-side"), c ? l.classList.add("bottom-side") : l.classList.remove("bottom-side");
                    }
                    function T() {
                        if (b && (b(), b = null), l) {
                            const t = optionsState[et];
                            l.getAttribute(ie) !== t && (l.setAttribute(ie, t), n(I), "custom" === t && (b = Mr(l, "barPosition", I)));
                        }
                    }
                    function M() {
                        if (rn && l && !Ge) {
                            const t = selectedCheckboxes().length;
                            f = u !== t, f && (u = t);
                            const e = allMountedCheckboxes().length;
                            p = d !== e, p && (d = e), (f || p) && E.forEach(t => t.h?.());
                        }
                    }
                    function z() { h || M(), m = null; }
                    function A() {
                        if (rn && l && !Ge) {
                            const t = allMountedCheckboxes().length;
                            p = d !== t, p && (d = t), w.h(), k.h();
                        }
                        return d;
                    }
                    function C() {
                        if (!h) {
                            A();
                        }
                        m = null;
                    }
                    return { t: function () {
                            if (!l) {
                                const t = E.reduce((t, e) => t + e.lt(), "");
                                l = e.createElement("div"), l[D] = r, l.innerHTML = fn.createHTML(`<div id="drag-handle"><hr><hr></div><div id="content" tabindex="0">${t}</div>`), E.forEach(t => { t.dt = i("#" + t._, l), t.Z && a(t.dt, ye, t.Z, !0); }), a(l, se, ao, !0), e.body.appendChild(l), T();
                            }
                            M();
                        },
                        o: function () { l && (c(l, se, ao, !0), E.forEach(t => t.Z && c(t.dt, ye, t.Z, !0)), l.remove(), l = null); },
                        st(t) { l?.appendChild(t); },
                        h: M,
                        G: function () {
                            if (!h && !m && rn && l && !Ge) {
                                const t = o();
                                t - _ > 200 ? (_ = t, M()) : m = n(z, 200);
                            }
                        },
                        F: A,
                        ut: function () { h || m || !rn || !l || Ge || (m = n(C, 200)); },
                        B: T,
                        it: I,
                        set j(t) { h = t, t ? t > 10 && (l?.classList.add(Bt), e.documentElement.classList.add(Yt)) : (l?.classList.remove(Bt), e.documentElement.classList.remove(Yt)); },
                        get _() { return r; },
                        get ft() { return l?.contains(e.activeElement); },
                        get rt() { return d; },
                        get ct() { return u; },
                        get ht() { return u === d; } };
                }(), actionAnimation = function () {
                    const t = `${ft}-bezel-${mt}`;
                    let n;
                    function o(e) { e.animationName === t && (n.style.display = ""); }
                    return { t: function () { n || (n = e.createElement("div"), n[D] = t, e.body.appendChild(n), a(n, re, o, !0)); },
                        o: function () { n && (c(n, re, o, !0), n.remove(), n = null); },
                        J: function (t) {
                            if (n) {
                                const e = i(`iron-iconset-svg #content-${t} path`);
                                e && (n.innerHTML = fn.createHTML(`<div id="icon"><svg fill="#fff" viewBox="0 0 24 24" width="80%" height="80%">${e.outerHTML}</svg></div>`), n.style.display = "block");
                            }
                        },
                        get _() { return t; } };
                }();
                let Ci, Si;
                function Li(t) { const n = e.createElement("style"); return n[D] = t, e.head.appendChild(n), n; }
                function Oi() { Ci || (Ci = Li(`${ft}-${mt}-main`)); }
                function Pi(style, rules) {
                    const sheet = style?.sheet;
                    if (!sheet)
                        throw Error("Stylesheet unavailable");
                    for (const rule of rules) {
                        try {
                            sheet.insertRule(rule, sheet.cssRules.length);
                        }
                        catch (err) {
                            diagnostic("INIT_CSS_RULE_FAILED", errorDetails(err, "stylesheet_rule"));
                        }
                    }
                }
                const Vi = t => Pi(Ci, t);
                function setSelectionStyles(t) {
                    !Si && function () {
                        Si = Li(`${ft}-${mt}-mode`);
                        const t = [`#${selectionBar._} { display: block; }`,
                            `.msfy-native-position { position:relative; }`,
                            `${vt} { display: flex; }`,
                            `${vt}:hover { background-color: ${Rt}; }`,
                            `${st} ytd-search-pyv-renderer { display: none; }`,
                            `${st} ${Ot} > ${vt} { background-color: rgba(255, 62, 166, 0.4); }`,
                            `${st} ${Ot}:has(> ${vt}) { pointer-events: none; }`,
                            `#${_t} > #button { ${Ht}; background-color: ${Dt}; }`,
                            `#${_t} > #button:hover { background-color: rgb(0, 204, 204); }`,
                            `#${_t} > #button:focus-visible { ${Ht}; background-color: rgb(191, 255, 255); }`,
                            `${$}, ${h}, ${u}.ytd-vertical-list-renderer, ${u}.yt-horizontal-list-renderer, ${u}.ytd-grid-renderer, ${u}.ytd-item-section-renderer, ${u}.ytd-channel-featured-content-renderer, yt-item-section-renderer > #contents > div { position: relative; }`,
                            `ytd-radio-renderer, #content.${$}, #dismissible.${v}, #dismissible.${y}, #dismissible.${p}, #dismissible.${l} { pointer-events: none; }`,
                            `#menu.${$}, #menu.${v}, #menu.${y}, #menu.${p}, #menu.${l}, .ytLockupMetadataViewModelMenuButton { pointer-events: none; opacity: 0; }`,
                            `#reorder.${$}, #mouseover-overlay.ytd-thumbnail, #hover-overlays.ytd-thumbnail { display: none; }`,
                            `#interaction.${v} > .yt-interaction, #interaction.${p} > .yt-interaction, #interaction.${l} > .yt-interaction { border-radius: ${Ut}; }`,
                            "body { user-select: none; }",
                            `#scrubber.${b} { z-index: 2; }`,
                            `${g} #shorts-container.${g} { scrollbar-width: auto; }`];
                        Pi(Si, t);
                    }(), Si.sheet.disabled = !t;
                }
                function setCSSRule(t, e) {
                    if (Ci) {
                        const n = Ci.sheet, o = n.cssRules, i = [...o].findIndex(t => t.cssText === e);
                        t ? -1 === i && n.insertRule(e, o.length) : -1 !== i && n.deleteRule(i);
                    }
                }
                const syncShortsPlayback = function () {
                    let current = null, resume = false;
                    function release() {
                        if (!current)
                            return;
                        current.removeEventListener("playing", pause);
                        if (resume && current.isConnected)
                            current.play().catch(() => { });
                        current = null;
                        resume = false;
                    }
                    function pause() { current?.pause(); }
                    return () => {
                        if (!sn || !Qe || !rn) {
                            release();
                            return;
                        }
                        const video = i(g + " video");
                        if (video !== current) {
                            release();
                            if (!video)
                                return;
                            current = video;
                            resume = !video.paused;
                            video.addEventListener("playing", pause);
                        }
                        pause();
                    };
                }(), setMultiselectMode = function () {
                    const o = (() => {
                        let n, o;
                        const i = (() => {
                            let e;
                            const i = (t, n) => {
                                const o = ((t, n) => {
                                    const o = e.at(t).checked;
                                    t > n && ([t, n] = [n, t]);
                                    for (let i = t; i <= n; i++)
                                        if (e.at(i).checked !== o)
                                            return o;
                                    return !o;
                                })(t, n);
                                t > n && ([t, n] = [n, t]);
                                for (let i = t; i <= n; i++)
                                    e.at(i).checked = o;
                                selectionBar.G();
                            };
                            const r = (t, n) => {
                                let o;
                                for (; o = e.at(t);) {
                                    if (o.checked)
                                        return o;
                                    t += n;
                                }
                            };
                            const a = t => Math.abs(t) < 10;
                            const c = t => n ? r(t - 1, -1) : e.at(t - 1);
                            const s = t => n ? r(t + 1, 1) || r(0, 1) : e.at(t + 1) || e.at(0);
                            const l = t => {
                                const n = e.at(t).getBoundingClientRect();
                                for (let o = t - 1; o >= 0; o--) {
                                    const t = e.at(o), i = t.getBoundingClientRect();
                                    if (i.width && i.height && n.top >= i.bottom && (a(i.left - n.left) || a(i.right - n.right) || i.left < n.left))
                                        return t;
                                }
                                return c(t);
                            };
                            const d = t => {
                                const n = e.at(t).getBoundingClientRect();
                                for (let o = t + 1; o < e.length; o++) {
                                    const t = e.at(o), i = t.getBoundingClientRect();
                                    if (i.width && i.height && i.top >= n.bottom && (a(i.left - n.left) || a(i.right - n.right) || i.right > n.right))
                                        return t;
                                }
                                return s(t);
                            };
                            const p = e => e.top >= (Vo.mastheadHeight || 56) && e.bottom <= t.innerHeight;
                            const u = (t, n, i = o) => { e = [...allMountedCheckboxes()]; const r = e.indexOf(t); var a, c; -1 !== r ? (focusSelection(n(r)), i && ((c = t) && (c.checked = !c.checked, selectionBar.G()))) : focusSelection(Ce && Ce !== t && ((a = Ce) && e.find(t => t === a)) || e.find(t => p(t.getBoundingClientRect())) || e.at(0)), e = null; };
                            const f = (t, n) => {
                                e = [...allMountedCheckboxes()];
                                const r = e.at(n);
                                if (r && (focusSelection(r), r.scrollIntoView(!!n && { block: ee }), o)) {
                                    const n = e.indexOf(t);
                                    -1 !== n && i(n, e.indexOf(r));
                                }
                                e = null;
                            };
                            const h = { Tab: t => u(t, o ? c : s, !1), ArrowUp: t => u(t, l), ArrowDown: t => u(t, d), ArrowLeft: t => u(t, c), ArrowRight: t => u(t, s), Home: t => f(t, 0), End: t => f(t, -1) };
                            return { getHandler: t => h[t] };
                        })(), r = t => {
                            if (qn() || bulkDialog?.open || bulkPicker?.open)
                                return;
                            const e = t.key;
                            switch (n = (t => t.ctrlKey && !t.shiftKey && !t.altKey)(t), o = no(t), e) {
                                case "a": return void (n && (Ii(t), selectionBar.ht ? deselectAllVideos() : selectAllVideos()));
                                case "c": return void (n && to() && (Ii(t), copyVideos()));
                                case "v": return void (n && eo() && (Ii(t), pasteVideos()));
                                case "x": return void (n && Yn() && (Ue || nn) && (Ii(t), confirmRemoveVideos(!0)));
                                case "Insert": return void (n ? to() && (Ii(t), copyVideos()) : o && eo() && (Ii(t), pasteVideos()));
                                case "Delete": return void ((Ue || nn) && (Yn() || Ce?.[D] !== St || (Ce.checked = !0, Ce.blur(), Ce.focus(), selectionBar.G()), Yn() && (Ii(t), confirmRemoveVideos(o))));
                            }
                            if (selectionBar.ft)
                                return;
                            const r = i.getHandler(e);
                            r && (ao(t), r(t.target));
                        }, s = !0;
                        return t => { t ? a(e, pe, r, s) : c(e, pe, r, s); };
                    })();
                    let r = !1;
                    return (t = !r) => {
                        t !== r && (rn = r = t, updateToggle(), setSelectionStyles(t), syncShortsPlayback(), o(t), t ? (optionalInit(() => i("ytd-video-preview")?.stopPlayer?.({ resetWatchEndpointStartTime: false })), optionalInit(() => i("ytd-popup-container > tp-yt-iron-dropdown")?.close?.()), n(() => { clearFocusedSelection(); e.activeElement?.blur?.(); }), selectionBar.t(), actionAnimation.t(), onboardingCallouts.$t(), startSelectionScan()) : (stopSelectionScan(), selectionFilter.o()));
                    };
                }();
                // ---- DOM selection (v4.3) ----
                const selectionStore = new Map(), selectionRecords = new WeakMap(), hostKeys = new WeakMap();
                let selectionSerial = 0;
                let selectionScope = "";
                let lastSelectionBox = null;
                let selectionObserver = null;
                let selectionTimer = null;
                let selectionInterval = null;
                let scanError = false;
                const candidateSelector = [v, l, p, h, $, y, m, u, x, "ytd-compact-movie-renderer", "ytd-grid-movie-renderer", ".reel-video-in-sequence-thumbnail"].join(",");
                const selectionPage = () => location.pathname + location.search;
                function domVideoId(node) {
                    const ids = new Set();
                    for (const anchor of node?.querySelectorAll?.('a[href]') || []) {
                        try {
                            const url = new URL(anchor.getAttribute("href"), location.origin);
                            if (url.hostname !== "www.youtube.com" && url.hostname !== "youtube.com")
                                continue;
                            const id = url.pathname === "/watch" ? url.searchParams.get("v") : url.pathname.match(/^\/shorts\/([A-Za-z0-9_-]{11})(?:\/|$)/)?.[1];
                            if (validVideoId(id))
                                ids.add(id);
                        }
                        catch (_) { }
                    }
                    return ids.size === 1 ? [...ids][0] : undefined;
                }
                function mountedCheckboxes() { return [...r(Pt)].filter(box => { const host = videoHostForCheckbox(box); return host?.isConnected && !host.closest('[hidden],[is-hidden],[is-dismissed],ytd-miniplayer') && selectionRecords.has(box); }); }
                function selectionKey(host, box, id) {
                    let setId;
                    try {
                        setId = setVideoIdForCheckbox(box);
                    }
                    catch (_) { }
                    if (typeof setId === "string" && setId)
                        return "playlist:" + setId;
                    let key = hostKeys.get(host);
                    if (!key) {
                        key = ++selectionSerial;
                        hostKeys.set(host, key);
                    }
                    return "host:" + key + ":" + id;
                }
                function syncSelectionRecord(host, box, id) {
                    const key = selectionKey(host, box, id), previous = selectionRecords.get(box);
                    if (previous && previous.key !== key) {
                        // Renderer recycled, or metadata arrived after first paint. Do not select a different item.
                        if (previous.id === id && previous.key.startsWith("host:") && key.startsWith("playlist:") && selectionStore.has(previous.key)) {
                            selectionStore.delete(previous.key);
                            selectionStore.set(key, { id, key });
                        }
                        if (previous.id !== id)
                            diagnostic("RENDER_RECYCLED");
                    }
                    selectionRecords.set(box, { id, key });
                    box.checked = selectionStore.has(key);
                }
                function assertMountedSelection() {
                    // Re-read recycled nodes before any write, even if a scheduled scan has not run yet.
                    if (rn)
                        scanSelection();
                    const mounted = new Set(selectedCheckboxes().map(box => selectionRecords.get(box)?.key));
                    if ([...selectionStore.keys()].some(key => !mounted.has(key))) {
                        diagnostic("SELECTION_UNMOUNTED");
                        throw Error("Some selected items are not currently rendered. Scroll back or clear the selection before editing.");
                    }
                }
                function removeSelectionWrapper(wrapper) {
                    const host = wrapper?.parentElement;
                    wrapper?.remove();
                    host?.classList.remove("msfy-native-position");
                }
                function mountSelectionCheckbox(host) {
                    if (!host?.isConnected || !host.matches(candidateSelector))
                        return;
                    const id = rendererAdapters.u(host);
                    if (!validVideoId(id) && !playlistItemId(host))
                        return;
                    let wrapper = host.querySelector(":scope > " + vt), box = wrapper?.querySelector("#" + St);
                    if (!box) {
                        wrapper = e.createElement(vt);
                        const index = e.createElement("div");
                        index.id = Ct;
                        box = e.createElement("button");
                        box.id = St;
                        box.type = "button";
                        box.setAttribute("role", "checkbox");
                        box.setAttribute("aria-label", "Select video");
                        const mark = e.createElement("span");
                        mark.textContent = "✓";
                        mark.setAttribute("aria-hidden", "true");
                        box.append(mark);
                        Object.defineProperty(box, "checked", { get() { return this.hasAttribute("checked"); }, set(value) {
                                const checked = !!value, record = selectionRecords.get(this);
                                if (record) {
                                    if (checked)
                                        selectionStore.set(record.key, record);
                                    else
                                        selectionStore.delete(record.key);
                                }
                                this.toggleAttribute("checked", checked);
                                this.setAttribute("aria-checked", String(checked));
                            } });
                        box.addEventListener("click", event => {
                            ao(event);
                            if (!rn)
                                return;
                            const currentId = rendererAdapters.u(host);
                            if (!validVideoId(currentId) && !playlistItemId(host))
                                return;
                            syncSelectionRecord(host, box, currentId);
                            const boxes = allMountedCheckboxes(), previous = lastSelectionBox;
                            focusSelection(box);
                            const checked = !box.checked;
                            if (no(event) && previous && boxes.includes(previous) && boxes.includes(box)) {
                                const first = boxes.indexOf(previous), last = boxes.indexOf(box);
                                for (let pos = Math.min(first, last); pos <= Math.max(first, last); pos++)
                                    boxes[pos].checked = checked;
                            }
                            else
                                box.checked = checked;
                            lastSelectionBox = box;
                            selectionBar.h();
                        });
                        box.addEventListener("contextmenu", event => {
                            if (!rn)
                                return;
                            focusSelection(box);
                            Ii(event);
                            actionMenu.W(event.clientX, event.clientY);
                        });
                        wrapper.append(index, box);
                        host.append(wrapper);
                        if (t.getComputedStyle(host).position === "static")
                            host.classList.add("msfy-native-position");
                    }
                    syncSelectionRecord(host, box, id);
                    return box;
                }
                function scanSelection() {
                    if (!rn || Ge)
                        return;
                    const current = selectionPage();
                    if (selectionScope !== current) {
                        selectionStore.clear();
                        lastSelectionBox = null;
                        selectionScope = current;
                    }
                    const roots = [...r(st)], hosts = [], accepted = new Set();
                    for (const root of roots) {
                        for (const host of root.querySelectorAll(candidateSelector)) {
                            if (host.closest('[hidden],[is-hidden],[is-dismissed],ytd-miniplayer') || host.matches(Ot))
                                continue;
                            let parent = host.parentElement?.closest(candidateSelector), nested = false;
                            while (parent && root.contains(parent)) {
                                if (accepted.has(parent)) {
                                    nested = true;
                                    break;
                                }
                                parent = parent.parentElement?.closest(candidateSelector);
                            }
                            if (nested || !validVideoId(rendererAdapters.u(host)) && !playlistItemId(host))
                                continue;
                            accepted.add(host);
                            hosts.push(host);
                        }
                    }
                    for (const wrapper of r(vt)) {
                        if (!accepted.has(wrapper.parentElement))
                            removeSelectionWrapper(wrapper);
                    }
                    for (let pos = 0; pos < hosts.length; pos++) {
                        const box = mountSelectionCheckbox(hosts[pos]);
                        const index = box?.parentElement?.querySelector("#" + Ct);
                        if (index && index.textContent !== String(pos + 1))
                            index.textContent = String(pos + 1);
                    }
                    selectionBar.G();
                    const counts = hosts.length + ":" + selectionStore.size;
                    if (counts !== lastScanCounts) {
                        lastScanCounts = counts;
                        diagnostic("SELECTION_SCAN", { mounted: hosts.length, selected: selectionStore.size });
                    }
                }
                let lastScanCounts = "";
                function scheduleSelectionScan() {
                    if (!rn || Ge || selectionTimer !== null)
                        return;
                    selectionTimer = n(() => {
                        selectionTimer = null;
                        try {
                            scanSelection();
                            scanError = false;
                        }
                        catch (_) {
                            if (!scanError) {
                                diagnostic("DOM_SCAN_FAILED", errorDetails(_, "selection_scan"));
                                scanError = true;
                            }
                        }
                    }, 250);
                }
                function stopSelectionScan() {
                    selectionObserver?.disconnect();
                    selectionObserver = null;
                    if (selectionTimer !== null)
                        t.clearTimeout(selectionTimer);
                    selectionTimer = null;
                    if (selectionInterval !== null)
                        t.clearInterval(selectionInterval);
                    selectionInterval = null;
                }
                function startSelectionScan() {
                    if (selectionObserver || Ge)
                        return;
                    selectionObserver = new MutationObserver(records => {
                        if (records.some(record => !record.target.closest?.(vt) && (!record.addedNodes.length || [...record.addedNodes].some(node => node.localName !== vt))))
                            scheduleSelectionScan();
                    });
                    selectionObserver.observe(e.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["href", "hidden", "is-hidden", "is-dismissed"] });
                    selectionInterval = t.setInterval(scheduleSelectionScan, 1500);
                    diagnostic("DOM_SCAN_ACTIVE");
                    scheduleSelectionScan();
                }
                function clearSelectionScan() {
                    stopSelectionScan();
                    for (const wrapper of r(vt))
                        removeSelectionWrapper(wrapper);
                    selectionStore.clear();
                    lastSelectionBox = null;
                }
                function refreshSelectionScan() { scheduleSelectionScan(); }
                const embeddedIcons = function () {
                    let t;
                    return { t() {
                            if (!t) {
                                t = e.createElement("iron-iconset-svg"), t.setAttribute(F, ft), t.setAttribute("size", "24"), t.style.display = "none";
                                const n = [`<g id="${ft}-help"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"></path></g>`,
                                    `<g id="${ft}-info"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"></path></g>`,
                                    `<g id="${ft}-select-all"><path d="M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z"></path></g>`,
                                    `<g id="${ft}-unselect-all"><path d="M1.79 12l5.58 5.59L5.96 19 .37 13.41 1.79 12zm.45-7.78L12.9 14.89l-1.28 1.28L7.44 12l-1.41 1.41L11.62 19l2.69-2.69 4.89 4.89 1.41-1.41L3.65 2.81 2.24 4.22zm14.9 9.27L23.62 7 22.2 5.59l-6.48 6.48 1.42 1.42zM17.96 7l-1.41-1.41-3.65 3.66 1.41 1.41L17.96 7z"></path></g>`];
                                t.innerHTML = fn.createHTML(`<svg><defs>${n.join("")}</defs></svg>`), e.head.appendChild(t);
                            }
                        }, o() { t && (t.remove(), t = null); } };
                }();
                async function loadPlaylistSidebar() {
                    try {
                        const t = await getSessionAuthorization();
                        !function (t) { const e = Sn(t)?.richGridRenderer?.[S]; De = e?.map(t => ({ id: vo(t.richItemRenderer)?.contentId, title: ko(vo(t.richItemRenderer)) })); }(await uo({ browseId: M, params: "qAIC" }, t));
                    }
                    catch (t) {
                        zr("⚠️   " + t.message);
                    }
                }
                function updatePlaylistSidebar(t = Se, e = void 0, n = !0) {
                    if (optionsState[nt] && De && Ne) {
                        const o = De.findIndex(e => e[D] === t);
                        if (-1 !== o) {
                            const i = De.splice(o, 1)[0];
                            De.unshift(i);
                            const r = Array.from(Ne.children), a = r.find(e => e.playlistId === t);
                            if (e && e !== i[X] && (a.text = i[X] = e), He)
                                Ne.insertBefore(a, r[0]);
                            else if (e) {
                                const t = r.find(t => t !== a && e.localeCompare(t.text) <= 0);
                                Ne.insertBefore(a, t);
                            }
                            !optionsState.collapsed && n && a.scrollIntoView({ behavior: "smooth", block: "nearest" });
                        }
                    }
                }
                function Xi(t) {
                    if (He = !t, De && Ne) {
                        const e = [...Ne.children];
                        if (t)
                            e.sort((t, e) => t.text.localeCompare(e.text));
                        else {
                            const t = De.map(t => t[D]);
                            e.sort((e, n) => t.indexOf(e.playlistId) - t.indexOf(n.playlistId));
                        }
                        e.forEach(t => Ne.appendChild(t));
                    }
                }
                function Zi(t, n) { const o = e.createElement("a"); return o[D] = "endpoint", o.className = `${It} yt-simple-endpoint ytd-guide-entry-renderer`, o.href = `/playlist?list=${t}`, o.target = "", o.playlistId = t, o.innerText = n, o.onclick = e => { ao(e), jo(t); }, o; }
                let Ki, tr, er;
                async function nr(t) {
                    if (on && (await loadPlaylistSidebar(), De)) {
                        $o("ytd-guide-entry-renderer.ytd-guide-collapsible-section-entry-renderer:has(> a#endpoint[href='/feed/playlists'])").then(n => n && function (t, n) {
                            Ne?.remove(), Ne = e.createElement("div"), Ne.style.display = optionsState.collapsed ? "none" : "flex", Ne.style.flexDirection = "column", Ne.style.fontSize = "14px", t.appendChild(Ne);
                            const o = t.firstElementChild;
                            if (o.classList.add(ft), !Ki) {
                                const i = Ki = e.createElement("tp-yt-paper-checkbox");
                                i[D] = kt, i.checked = optionsState[ot], i[X] = Le.sortPlaylistNames, i.onclick = t => (ao(t), Xi(i.checked)), o.appendChild(i);
                            }
                            if (!tr) {
                                const r = tr = e.createElement("yt-icon-button");
                                r.className = Et, r[X] = optionsState.collapsed ? Le.expand : Le.collapse, r.onclick = t => { ao(t); const e = "flex" === Ne.style.display; r[X] = e ? Le.expand : Le.collapse, Ne.style.display = e ? "none" : "flex", s.icon = e ? "icons:expand-more" : "icons:expand-less", optionsState.collapsed = e, sendToContent("collapsed", e); };
                                const s = e.createElement("yt-icon");
                                s.icon = optionsState.collapsed ? "icons:expand-more" : "icons:expand-less", r.appendChild(s), o.appendChild(r);
                            }
                            if (De.forEach(t => Ne.appendChild(Zi(t[D], t[X]))), optionsState[ot] && Xi(optionsState[ot]), or(), n && !t.style.animation) {
                                function l(e) { e.animationName === Mt && (c(t, e.type, l, !0), t.style.animation = ""); }
                                a(t, re, l, !0), t.style.animation = Mt + " 0.5s linear 5";
                            }
                        }(n, t));
                    }
                }
                function or() {
                    if (optionsState[nt] && De && Ne) {
                        const t = Tt;
                        if (i(`.${t}`)?.classList.remove(t), Se) {
                            const e = i(`.${It}[href="${location.href.replace(dt, "")}"]`);
                            e && (e.classList.add(t), !optionsState.collapsed && e.scrollIntoView({ behavior: "smooth", block: "nearest" }));
                        }
                    }
                }
                function ir() { Ne?.remove(), Ne = null, tr?.remove(), tr = null, Ki?.remove(), Ki = null, De = null; }
                function rr(t, e) { optionsState[nt] && De && t && e && (De.push({ id: t, title: e }), Ne && (Ne.appendChild(Zi(t, e)), updatePlaylistSidebar(t, e))); }
                function ar(t) {
                    if (optionsState[nt] && De && Ne && t) {
                        const e = De.findIndex(e => e[D] === t);
                        if (-1 !== e) {
                            De.splice(e, 1);
                            const n = Array.from(Ne.children).find(e => e.playlistId === t);
                            if (n) {
                                if (t === Se) {
                                    jo(n.nextElementSibling?.playlistId || n.previousElementSibling?.playlistId);
                                }
                                n.remove();
                            }
                        }
                    }
                }
                function cr(t, e, n) { const o = t => er.indexOf(t.playlistId), i = (t, e) => (t[X]?.simpleText || "").localeCompare(e[X]?.simpleText), r = (t, e) => o(t) - o(e); t && (n ? (er = t.map(t => t.playlistAddToOptionRenderer.playlistId), t.sort((t, e) => i(t.playlistAddToOptionRenderer, e.playlistAddToOptionRenderer)), e && [...e.children].sort((t, e) => i(t[O], e[O])).forEach(t => e.appendChild(t))) : er && (t.sort((t, e) => r(t.playlistAddToOptionRenderer, e.playlistAddToOptionRenderer)), e && [...e.children].sort((t, e) => r(t[O], e[O])).forEach(t => e.appendChild(t)), er = null)); }
                function sortPlaylistDialog(t) {
                    const e = i(s);
                    if (e?.parentElement?.opened) {
                        cr(e[O]?.playlists, e.playlists, t);
                        const n = i(`#header > ${f} > #${kt}`, e);
                        n && (n.checked = t);
                    }
                    else {
                        const e = i("tp-yt-iron-dropdown:has(yt-contextual-sheet-layout)");
                        e?.opened && function (t, e) {
                            const n = (t, e) => (t.innerText || "").localeCompare(e.innerText), o = i(lt, t);
                            if (o) {
                                e ? er || (er = [...o.children], [...er].sort(n).forEach(t => o.appendChild(t))) : er && (o.append(...er), er = null);
                                const r = i(`#${kt}`, t);
                                r && (r.checked = e);
                            }
                        }(e, t);
                    }
                }
                const lr = { showVideoIndex: `${st} :is(${$}:is([can-reorder][is-editable]:hover, [persistent-drag-handle]) #index.${$}, yt-item-section-renderer:is([data-target-id="LL"], [data-target-id^="FL"]) #contents #${Ct}) { display: flex; }` };
                function applyOptions(t) {
                    if (on) {
                        const e = 1 === Object.keys(t).length;
                        for (const n in t) {
                            const o = t[n], i = lr[n];
                            if (i)
                                "string" == typeof i ? setCSSRule(o, i) : i.forEach(t => setCSSRule(o, t));
                            else if (optionsState.hasOwnProperty(n))
                                switch (optionsState[n] = o, n) {
                                    case "callout":
                                        onboardingCallouts.$t();
                                        break;
                                    case "customMenuWidth":
                                        o && t.menuWidth && (optionsState.menuWidth = t.menuWidth), Lr(o, o && e);
                                        break;
                                    case et:
                                        selectionBar.B(), selectionFilter.B();
                                        break;
                                    case nt:
                                        o ? nr(e) : ir();
                                        break;
                                    case ot: Ki && (Ki.checked = o), e && (Xi(o), sortPlaylistDialog(o));
                                }
                        }
                    }
                }
                function receiveFromContent(n) {
                    try {
                        const msg = readEnvelope(n, bridge, "content", mainInSeq);
                        if (!msg)
                            return;
                        mainInSeq = msg.seq;
                        const { type: r, value: c } = msg;
                        switch (r) {
                            case "data":
                                if (!initOptions && !Ge) {
                                    try {
                                        if (!record(c) || !record(c.options) || !validCount(c.count))
                                            throw Error("Invalid options");
                                        Le = EN_MESSAGES;
                                        initOptions = cleanOptions(c.options);
                                        clipboardCount = c.count;
                                        diagnostic("INIT_OPTIONS_READY");
                                    }
                                    catch (err) {
                                        initOptions = null;
                                        diagnostic("INIT_BRIDGE_FAILED");
                                    }
                                    startup();
                                }
                                break;
                            case "options-changed": {
                                const options = cleanOptions(c);
                                if (initReady) {
                                    actionMenu.U();
                                    applyOptions(options);
                                }
                                else if (initOptions)
                                    Object.assign(initOptions, options);
                                break;
                            }
                            case "clipboard-status":
                                if (record(c) && validCount(c.count))
                                    clipboardCount = c.count;
                                break;
                            case "clipboard-result":
                                receiveClipboard(c);
                                break;
                            case "command":
                                diagnostic("MAIN_COMMAND", { stage: c === "toggleMultiSelectMode" ? "toggle" : "other" });
                                if (c === "toggleMultiSelectMode" && !tn)
                                    requestToggle();
                                break;
                            case "destroy":
                                if (c !== null)
                                    break;
                                shutdownPage(), sortPlaylistDialog(!1), function () {
                                    const t = `${ft}-reload-required`;
                                    if (!i(`#${t}`))
                                        try {
                                            const n = [`@keyframes ${t}-pulse { 0% { transform: scale(1); } 50% { transform: scale(1.1); } }`,
                                                `#${t} { top: 15px; left: 20px; padding: 12px; font-size: 15px; position: fixed; display: flex; align-items: center; color: var(${it}); background-color: var(${ct}); border-radius: 12px; box-shadow: ${Ft}; z-index: 10000; animation: ${t}-pulse linear 2s infinite; user-select: none; cursor: pointer; }`,
                                                `#${t} > #info { margin: 0 10px; }`,
                                                `#${t}[dir="rtl"] { left: auto; right: 25px; }`];
                                            Oi(), Vi(n);
                                            const o = e.createElement("div");
                                            o[D] = t, o.dir = Le.localeDir, o[X] = Le.clickToClose, o.onclick = () => o.style.display = "none", o.innerHTML = fn.createHTML(`${ro(!1, 48)}<div id="info"><p>${Le.extensionName}</p>${Le.reloadRequired}</div>`), e.body.appendChild(o);
                                        }
                                        catch (t) { }
                                }();
                        }
                    }
                    catch (t) {
                        diagnostic("MESSAGE_FAILED");
                    }
                }
                function handleFullscreenChange() { tn = null != e.fullscreenElement, rn && tn ? (Je = !0, setMultiselectMode(!1)) : Je && (Je = !1, setMultiselectMode(!0)); }
                function updatePageState(t) {
                    const e = t?.detail || {};
                    const n = e.endpoint || {};
                    const o = e.response?.response;
                    const i = n.browseEndpoint?.browseId || n.reelWatchEndpoint?.videoId || n.watchEndpoint?.videoId;
                    Pe = Tn()?.[O], Oe = (() => {
                        const t = Mn(Pe);
                        if (t) {
                            const e = (t => t.find(t => t.tabRenderer?.selected)?.tabRenderer)(t) || (t => t.find(t => t.expandableTabRenderer?.selected)?.expandableTabRenderer)(t);
                            if (e) {
                                const t = e[C] || {}, n = t.richGridRenderer?.[S];
                                if (n)
                                    return n;
                                const o = t.sectionListRenderer?.[S];
                                if (o) {
                                    if ("PL" !== e.tabIdentifier && o.at(-1)?.continuationItemRenderer)
                                        return o;
                                    const t = o[0]?.itemSectionRenderer?.[S];
                                    return t ? t[0]?.gridRenderer?.items || t[0]?.playlistVideoListRenderer?.[S] || t : o;
                                }
                                return;
                            }
                        }
                        return Pe?.[S]?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer?.[S];
                    })(), Ve = e.pageType, Ae = i, We = Ve === z, en = i === E, cn = i === M, an = Ve === T, sn = "shorts" === Ve, Se = an && i?.substring(2) || "", ln = "WL" === Se, nn = "LL" === Se, Ze = Se.startsWith("FL"), Xe = Ze || (() => {
                        if (Pe) {
                            const t = Ln(Pe)?.[S]?.[0];
                            if (t)
                                return t.playlistVideoListRenderer ? t.playlistVideoListRenderer.isEditable || !1 : !!t.richGridRenderer || !!t.messageRenderer && "ADD" === Pe[N]?.pageHeaderRenderer?.[C]?.pageHeaderViewModel?.actions?.flexibleActionsViewModel?.actionsRows?.[0]?.actions?.[0]?.buttonViewModel?.iconName;
                        }
                        return !1;
                    })(), Ue = Xe || en || ln, pn = Pe?.alerts?.some(t => "INFO" === t.alertWithButtonRenderer?.type) && xo(Go(Pe))?.some(t => "VISIBILITY_OFF" === t.menuNavigationItemRenderer?.icon?.iconType), Be = Pe?.[N]?.feedTabbedHeaderRenderer?.[X]?.runs?.[0]?.text || o?.[N]?.feedTabbedHeaderRenderer?.[X]?.runs?.[0]?.text || o?.playerOverlays?.playerOverlayRenderer?.videoDetails?.playerOverlayVideoDetailsRenderer?.[X]?.simpleText || e.response?.playerResponse?.videoDetails?.[X] || o?.[j]?.playlistMetadataRenderer?.[X] || o?.[N]?.pageHeaderRenderer?.pageTitle || Ve;
                }
                function handleNavigateStart(e) {
                    if (!Qe)
                        return void (Ye = e);
                    !e && (e = Ye, Ye = null), on ? (updatePageState(e), actionMenu.U(), !sn && deselectAllVideos(), syncShortsPlayback(), clearFocusedSelection()) : c(t, ge, handleNavigateStart);
                }
                function handleNavigateFinish(e) {
                    if (!Qe)
                        return void (qe = e);
                    !e && (e = qe, qe = null), on ? (updatePageState(e), or(), !sn && deselectAllVideos(), syncShortsPlayback(), refreshSelectionScan(), clearFocusedSelection(), removeConfirmation.o(), n(selectionBar.G, 1e3)) : c(t, xe, handleNavigateFinish);
                }
                const br = { [Te]: function (t) { const e = t.detail.args?.[0]?.openPopupAction?.popup?.addToPlaylistRenderer?.playlists; e && cr(e, null, optionsState[ot]); },
                    "yt-add-to-guide-section-action": function (t) {
                        if (optionsState[nt] && De && Ne) {
                            const e = t.detail?.args?.[0]?.addToGuideSectionAction?.items?.[0]?.guideEntryRenderer, n = e?.entryData?.guideEntryData?.guideEntryId, o = e?.formattedTitle?.simpleText;
                            rr(n, o);
                        }
                    },
                    "yt-remove-from-guide-section-action": function (t) {
                        if (optionsState[nt] && De && Ne) {
                            const e = t.detail?.args?.[0]?.removeFromGuideSectionAction?.guideEntryId;
                            ar(e), playlistBroadcast.l(e);
                        }
                    },
                    "yt-update-playlist-action": function (t) { const e = t.detail?.args?.[0]?.updatePlaylistAction?.updatedRenderer; e?.playlistSidebarPrimaryInfoRenderer && updatePlaylistSidebar(); },
                    "yt-update-playlist-header-action": function (t) { const e = t.detail?.args?.[0]?.updatePlaylistHeaderAction?.updatedHeader?.playlistHeaderRenderer?.[X]?.simpleText; e && e !== Be && Vo.setPageTitle(Be = e), updatePlaylistSidebar(Se, e), playlistBroadcast.p(Se, e); },
                    "yt-chip-cloud-chip-select-action": function () { rendererAdapters.R(), deselectAllVideos(); },
                    "yt-chip-cloud-chip-deselect-action": function () { deselectAllVideos(); },
                    "yt-reload-continuation-items-command": function (t) { Oe = t.detail.args?.[0]?.reloadContinuationItemsCommand?.continuationItems; } };
                function handleYouTubeAction(t) {
                    const e = t?.detail?.actionName, n = br[e];
                    if (typeof n === "function")
                        try {
                            n(t);
                        }
                        catch (err) {
                            diagnostic("ACTION_EVENT_FAILED");
                        }
                }
                const mr = { [s]: f, [_]: ".ytPanelHeaderViewModelTrailingButtons" }, _r = t => i(mr[t.localName], t);
                function xr(t, e) {
                    if (!cn && t) {
                        const n = t.localName;
                        return n === s || e && n === d || n === _ && i(lt, t) ? t : null;
                    }
                }
                function handleOpenedDialog(t) {
                    const n = xr(t?.detail?.popupRenderer || t?.detail);
                    if (n) {
                        const t = _r(n);
                        if (t) {
                            wr();
                            const o = n.localName === _;
                            if (o && optionsState.oldAddToPlaylist && n.positionTarget && !n.positionTarget.closest?.(".ytPageHeaderViewModelContent")) {
                                const t = videoHostForCheckbox(n);
                                if (typeof t?.close === "function") {
                                    t.close();
                                    addToPlaylist(sn ? Ae : Tn()?.videoId || rendererAdapters.D(n.positionTarget));
                                }
                            }
                            else {
                                const n = e.createElement("input");
                                n.type = "checkbox";
                                n.setAttribute("aria-label", Le.sortPlaylistNames);
                                n[D] = kt, n.checked = optionsState[ot], n[X] = Le.sortPlaylistNames, o ? (n.style.marginRight = "18px", n.onchange = () => sortPlaylistDialog(n.checked), sortPlaylistDialog(n.checked)) : (n.onchange = () => sortPlaylistDialog(n.checked), t.classList.add(ft)), t.appendChild(n);
                            }
                        }
                    }
                }
                function handleClosedDialog(t) {
                    const e = xr(t?.detail?.popupRenderer, !0);
                    if (e)
                        if (e.localName === d) {
                            const field = i(".ytStandardsTextareaShapeTextarea", e) || i("yt-create-playlist-dialog-form-view-model textarea", e);
                            if (!field || typeof field.value !== "string") {
                                diagnostic("DIALOG_NO_FIELD");
                                return;
                            }
                            const t = field.value, n = "yt-run-attestation-command";
                            br[n] = e => {
                                delete br[n];
                                const o = e.detail?.args?.[0]?.runAttestationCommand;
                                if (o && "ENGAGEMENT_TYPE_PLAYLIST_CREATE" === o.engagementType) {
                                    const e = o.ids?.[1]?.playlistId;
                                    e && (rr(e, t), playlistBroadcast.i(e, t));
                                }
                            };
                        }
                        else {
                            const t = _r(e);
                            if (t) {
                                wr();
                                const n = i(`#${kt}`, t);
                                if (n) {
                                    n.remove();
                                    if (e.localName === _) {
                                        const t = i(lt, e);
                                        t && er && t.append(...er);
                                    }
                                    else
                                        t.classList.remove(ft), !optionsState.preserveSelection && deselectAllVideos();
                                    er = null;
                                }
                            }
                        }
                }
                function wr() {
                    const t = r("yt-notification-action-renderer:has(> #toast:not(.paper-toast-open))");
                    if (t.length) {
                        const e = t[0]?.toastManager;
                        e && (e.queue = []), t.forEach(t => t.remove());
                    }
                }
                function handleContinuationData(event) {
                    if (pageLoading || !Array.isArray(Oe))
                        return;
                    const data = event?.detail?.data, token = An(zn(Oe)), requestToken = An(event?.detail?.endpoint || event?.detail?.command);
                    if (!data || !token || requestToken && requestToken !== token)
                        return;
                    if (!data.continuationContents && !["onResponseReceivedActions", "onResponseReceivedEndpoints", "onResponseReceivedCommands"].some(k => data[k]?.some?.(x => x?.appendContinuationItemsAction || x?.reloadContinuationItemsCommand)))
                        return;
                    const items = Jo(data);
                    if (Array.isArray(items))
                        mergePage(Oe, token, items);
                }
                function Er(t) { t.target.matches(".expand-collapse-button.ytd-rich-shelf-renderer") && !t.target.parentComponent?.[O]?.isExpanded && n(selectionBar.G); }
                function Ir(t) { t.target.classList.contains("ytd-rich-section-renderer") && selectionBar.G(); }
                const onboardingCallouts = (() => {
                    let n, o;
                    const r = `${ft}-callout`;
                    const c = 12;
                    const s = t => { const e = ((t, e) => { const n = t.getBoundingClientRect(), o = e.getBoundingClientRect(); return { top: o.top - n.top, left: o.left - n.left - 75 - 10 + o.width / 2 }; })(t, i(o.child, t)); return `bottom: ${t.clientHeight + c - e.top}px; left: ${e.left}px;`; };
                    const l = "#" + selectionBar._;
                    const d = [{ parent: `#${_t}`, dir: "up", content: () => `${Le.callout1} <button id="shortcuts">${Le.keys}</button>`, style: t => `top: ${t.clientHeight + c}px;`, callback: () => { a(i("#shortcuts", n), ce, () => sendToContent("shortcuts")); } },
                        { parent: l, dir: "down", content: () => Le.callout2, style: t => `bottom: ${t.clientHeight + c}px; left: ${t.clientWidth / 2 - 75 - 10}px;` },
                        { parent: l, dir: "down", content: () => Le.callout3, style: s, child: `#${ft}-close` },
                        { parent: l, dir: "down", content: () => Le.callout5, style: s, child: "#selection" },
                        { parent: l, dir: "down", content: () => Le.callout6, style: s, child: "#select" },
                        { parent: l, dir: "down", content: () => Le.callout7, style: s, child: "#unselect" },
                        { parent: l, dir: "down", content: () => Le.callout8, style: s, child: "#menu" }];
                    const p = () => n && (n.style.display = "none");
                    const u = t => { ao(t), p(), sendToContent("callout", optionsState.callout = d.length); };
                    const f = t => { ao(t), optionsState.callout > 0 && (p(), sendToContent("callout", optionsState.callout - 1)); };
                    const h = t => { t && ao(t), optionsState.callout < d.length && (p(), sendToContent("callout", optionsState.callout + 1)); };
                    function $() {
                        if (!n) {
                            Vi([`@keyframes ${r}-up { 0% { transform: translateY(0px); } 50% { transform: translateY(12px); } }`,
                                `@keyframes ${r}-down { 0% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }`,
                                `#${r} { position: absolute; border-radius: ${Ut}; width: 150px; padding: 10px; background-color: ${Dt}; box-shadow: 0px 0px 10px 5px ${jt}; color: black; display:flex; justify-content: center; font-size: 14px; z-index: 2030; user-select: none; }`,
                                `#${r}::after { position: absolute; border-width: 12px; border-color: transparent; border-style: solid; pointer-events: none; content: " "; }`,
                                `#${r}[dir=up]::after { top: -24px; border-bottom-color: ${Dt}; animation: ${r}-up linear 1.2s infinite; }`,
                                `#${r}[dir=down]::after { bottom: -24px; border-top-color: ${Dt}; animation: ${r}-down linear 1.2s infinite; }`,
                                `#${r} > div > #close { top: 12px; right: 12px; position: absolute; font-size: 30px; line-height: 16px; cursor: pointer; }`,
                                `#${r} > div > #close:hover { color: red; }`,
                                `#${r} > div > #content { padding: 5px; }`,
                                `#${r} > div button { cursor: pointer; }`]), n = e.createElement("div"), n[D] = r;
                            const t = `<yt-icon id="icon" icon="${ft}:${ft}-info"></yt-icon><span id="close">×</span>`, o = `<footer style="display: flex; margin-top: 10px;"><span></span>${'<button id="back" style="margin-left: auto;">◄</button>'}${'<button id="next" style="margin-left: 10px;">►</button>'}</footer>`;
                            n.innerHTML = fn.createHTML(`<div>${t}<div id="content"></div>${o}</div>`), a(i("#close", n), ce, u), a(i("#back", n), ce, f), a(i("#next", n), ce, h);
                        }
                    }
                    function b(e) {
                        const r = e?.[0] || e;
                        if ("none" !== t.getComputedStyle(r).display) {
                            if (o.child) {
                                const e = i(o.child, r);
                                if (!("none" !== t.getComputedStyle(e).display))
                                    return void h();
                            }
                            $(), i("#content", n).innerHTML = fn.createHTML(o.content()), i("footer", n).style.display = "flex", i("footer > span", n).innerHTML = fn.createHTML(`${optionsState.callout + 1}/${d.length}`), i("#back", n).style.visibility = optionsState.callout > 0 ? "visible" : "hidden", i("#next", n).innerHTML = fn.createHTML(optionsState.callout < d.length - 1 ? "►" : "⯀"), n.setAttribute("dir", o.dir), n.style = o.style(r), o.callback?.(), r.appendChild(n);
                        }
                    }
                    return { $t() { const t = d[optionsState.callout]; t && (o = t, $o(o.parent).then(node => node && b(node))); }, X() { n && (n.remove(), n = null); } };
                })();
                function Mr(n, o, r) {
                    if (n) {
                        const s = i("#drag-handle", n);
                        if (s) {
                            let l, d, p, u;
                            function f(e) { e.preventDefault(); const i = Math.min(Math.max(n.offsetLeft + e.clientX - l, 0), t.innerWidth - p), a = Math.min(Math.max(n.offsetTop + e.clientY - d, 1), t.innerHeight - u), c = optionsState[o]; c.x = i, c.y = a, r && r(), n.style.setProperty("--x", i + "px"), n.style.setProperty("--y", a + "px"), l = e.clientX, d = e.clientY; }
                            function h(t) { t.preventDefault(), n.removeAttribute(oe), c(e, he, h, !0), c(e, fe, f, !0), sendToContent(o, optionsState[o]); }
                            function $(t) { t.preventDefault(), n.setAttribute(oe, ""), l = t.clientX, d = t.clientY, a(e, he, h, !0), a(e, fe, f, !0); }
                            function b() { p = n.clientWidth + 19, u = n.clientHeight + 2; const t = optionsState[o]; n.style.setProperty("--x", t.x + "px"), n.style.setProperty("--y", t.y + "px"), n.style.setProperty("--right-offset", p + "px"), n.style.setProperty("--bottom-offset", u + "px"), a(s, ue, $, !0); }
                            function y() { c(s, ue, $, !0), c(e, he, h, !0), c(e, fe, f, !0), n.style.removeProperty("--x"), n.style.removeProperty("--y"), n.style.removeProperty("--right-offset"), n.style.removeProperty("--bottom-offset"); }
                            return b(), y;
                        }
                    }
                }
                function zr(t, n) {
                    if (!Array.from(r("#" + qt)).find(e => e.textContent === t)) {
                        const o = e.createElement("div");
                        if (o[D] = qt, o.textContent = t, o.className = n || "show", e.body.appendChild(o), n)
                            return o;
                        a(o, re, function t(e) { e.animationName === Jt && (c(o, e.type, t), o.remove()); });
                    }
                }
                let Ar, Cr;
                function Sr(t = optionsState.menuWidth) { const e = i("tp-yt-app-header"); e && (e.style.left = t + "px"); }
                function Lr(t, n) {
                    if (function (t) {
                        if (Ci) {
                            const e = Ci.sheet;
                            const n = e.cssRules;
                            const o = optionsState.menuWidth;
                            const i = `ytd-app { --app-drawer-width: ${o}px; --ytd-persistent-guide-width: ${o}px; }`;
                            const r = `ytd-guide-renderer.ytd-app { width: ${o}px; }`;
                            let a;
                            if (t)
                                a = e.insertRule(i, n.length), Ar = n[a], a = e.insertRule(r, n.length), Cr = n[a];
                            else if (Ar && Cr) {
                                const t = [...n];
                                a = t.findIndex(t => t.cssText === r), -1 !== a && e.deleteRule(a), a = t.findIndex(t => t.cssText === i), -1 !== a && e.deleteRule(a);
                            }
                        }
                    }(t), t) {
                        const o = i("#contentContainer.tp-yt-app-drawer");
                        if (o) {
                            const r = e.createElement("div");
                            let s, l;
                            function d(t) { const e = t - s, n = optionsState.menuWidth + e; n >= 240 && n <= 500 && (r.style.left = n + "px"); }
                            function p(t) { ao(t), d(t.x); }
                            function u(t) {
                                ao(t);
                                const n = r.offsetLeft;
                                r.style.removeProperty("left"), r.removeAttribute(oe), c(e, fe, p, !0), c(e, he, u, !0), a(r, ue, f, !0), d(t.x), l !== n && (optionsState.menuWidth = n, function () {
                                    if (Ci) {
                                        const t = optionsState.menuWidth + "px";
                                        Ar.style.setProperty("--app-drawer-width", t), Ar.style.setProperty("--ytd-persistent-guide-width", t), Cr.style.setProperty("width", t);
                                    }
                                }(), Sr(), sendToContent("menuWidth", n));
                            }
                            function f(t) { ao(t), s = t.x, r.style.left = (l = r.offsetLeft) + "px", r.setAttribute(oe, ""), c(r, ue, f, !0), a(e, fe, p, !0), a(e, he, u, !0); }
                            if (r[D] = Wt, a(r, ue, f, !0), Sr(), o.appendChild(r), n && !r.style.animation) {
                                const h = `${Wt}-flash`;
                                function $(t) { t.animationName === h && (c(r, t.type, $, !0), r.style.animation = ""); }
                                a(r, re, $, !0), r.style.animation = `${h} 0.5s linear 5`;
                            }
                        }
                    }
                    else
                        i(`#${Wt}`)?.remove(), Sr(240);
                }
                function shutdownPage() {
                    if (startTimer !== null)
                        t.clearInterval(startTimer);
                    if (pendingClipboard) {
                        const pending = pendingClipboard;
                        pendingClipboard = null;
                        t.clearTimeout(pending.timer);
                        pending.reject(Error("Extension unloaded"));
                    }
                    Ge = !0, i("#" + Gt)?.remove(), ir(), clipboardCount = 0, playlistBroadcast.o(), c(t, $t, receiveFromContent, !0), c(t, ge, handleNavigateStart), c(t, xe, handleNavigateFinish), c(e, le, handleFullscreenChange), c(e, _e, handleYouTubeAction), c(e, ve, handleOpenedDialog), c(e, we, handleClosedDialog), c(e, Ee, handleContinuationData), c(e, Ie, Er), c(e, ke, Ir), Ci && (Ci.remove(), Ci = null), embeddedIcons.o(), clearSelectionScan(), actionMenu.U(), removeConfirmation.o(), Mi && (Mi.remove(), Mi = null), selectionBar.o(), actionAnimation.o(), selectionFilter.o(), onboardingCallouts.X();
                }
                a(t, $t, receiveFromContent, !0), a(t, ge, handleNavigateStart), a(t, xe, handleNavigateFinish);
                function buildInitialStyles() {
                    Oi();
                    const t = "24px";
                    const e = `0px 0px 10px 5px ${jt}`;
                    const n = `var(--${ft}-popup-layer)`;
                    const o = "var(--paper-listbox-color, var(--primary-text-color))";
                    const i = `1px solid ${Rt}`;
                    const r = selectionBar._;
                    if (Vi([`html.${Yt} { cursor: wait; }`,
                        `html.${Yt} > body { overflow: hidden; pointer-events: none; }`,
                        `html.${Yt} > body > ytd-app { opacity: 0.2; }`,
                        `html.${Yt} > body > ytd-app tp-yt-app-toolbar > #tabs-container { pointer-events: none; }`,
                        `#${_t} { position: relative; display: flex; align-items: center; justify-content: center; margin-right: 8px; color: ${o}; }`,
                        `#${_t} > #button { width: 40px; height: 40px; border: 0; background: transparent; color: inherit; display: grid; place-items: center; cursor: pointer; }`,
                        `#${_t} > #button:hover { ${Ht}; background-color: ${Rt}; }`,
                        `@keyframes ${Jt} { 0%, 100% { bottom: 100px; opacity: 0; } 20%, 80% { bottom: 130px; opacity: 1; } }`,
                        `#${qt} { font-size: 18px; position: fixed; bottom: 130px; left: 50vw; transform: translateX(-50%); z-index: 10000; box-shadow: ${e}; background-color: ${n}; color: ${o}; text-align: center; white-space: pre; border-radius: ${Ut}; border: ${i}; padding: 15px 20px; }`,
                        `#${qt}.show { animation: ${Jt} 4000ms; }`]), true) {
                        const c = [`html { --${ft}-spec-20-percent-layer: rgba(0, 0, 0, 0.2); --${ft}-popup-layer: rgb(247, 247, 247); --${ft}-color-text-secondary: #606060; }`,
                            `html[dark] { --${ft}-spec-20-percent-layer: rgba(255, 255, 255, 0.2); --${ft}-popup-layer: rgb(40, 40, 40); --${ft}-color-text-secondary: #aaa; }`,
                            `.${wt} { font-size: 14px; border-radius: ${Ut}; border: ${i}; box-shadow: ${e}; background-color: ${n}; color: ${o}; padding: 0; user-select: none; }`,
                            `.${wt} > form > header { margin: 24px; font-size: 16px; letter-spacing: 0.1px; }`,
                            `.${wt} > form > section { margin: 24px; color: var(${rt}, var(--${ft}-color-text-secondary)); letter-spacing: 0.2px; }`,
                            `.${wt} > form > footer { display: flex; justify-content: flex-end; padding: 10px 24px; border-top: ${i}; }`,
                            `.${wt} > form > footer > button { display: flex; align-items: center; justify-content: center; background-color: transparent; padding: 0 14px; height: 36px; line-height: 36px; outline: none; border-color: transparent; border-style: solid; border-radius: 18px; font-family: inherit; font-size: inherit; font-weight: 500; cursor: pointer; }`,
                            `.${wt} > form > footer > button#cancel { color: var(${it}); }`,
                            `.${wt} > form > footer > button#cancel:hover { background-color: ${Rt}; }`,
                            `.${wt} > form > footer > button#cancel:focus:not(:hover) { border-color: var(${it}); }`,
                            `.${wt} > form > footer > button#submit { color: var(${at}, #3ea6ff); }`,
                            `.${wt} > form > footer > button#submit:hover { background-color: var(--yt-sys-color-baseline--suggested-action, #263850); }`,
                            `.${wt} > form > footer > button#submit:focus:not(:hover) { border-color: var(${at}, #3ea6ff); }`,
                            `.${wt}::backdrop { background: rgba(0, 0, 0, 0.3); opacity 0.3; transition: opacity 0.2s; }`,
                            `#${removeConfirmation._}:not([open]) { display: none; }`,
                            `#${vi._}:not([open]) { display: none; }`,
                            `#${vi._} > form > section { display: flex; justify-content: space-between; }`,
                            `#${vi._} > form > section > label { display: flex; align-items: center; cursor: pointer; }`,
                            `#${vi._} > form > section > label > input { margin: 0 7px 0 0; cursor: pointer; }`,
                            `@keyframes ${Gt}-fade-out { from { opacity: 1; } to { opacity: 0; } }`,
                            `#${Gt} { cursor: auto; pointer-events: auto; min-width: 200px; border-radius: ${Ut}; border: ${i}; padding: 12px; box-shadow: ${e}; background-color: ${n}; color: ${o}; position: fixed; top: 60px; left: 50vw; transform: translateX(-50%); font-size: 16px; z-index: 10000; }`,
                            `#${Gt} > header { display: flex; align-items: center; padding-bottom: 8px; }`,
                            `#${Gt} > header > #${Qt} { --yt-icon-button-icon-width: ${t}; --yt-icon-button-icon-height: ${t}; width: 40px; height: 40px; margin-left: 20px; }`,
                            `#${Gt} > header > #${Qt}:hover { background-color: ${Rt}; ${Ht}; }`,
                            `#${Gt} > div { padding: 8px 0; background-color: limegreen; color: #fff; text-align: center; }`,
                            `#${selectionFilter._} { padding: 0 20px 15px; opacity: 0.9; font-size: 16px; position: fixed; z-index: 2029; box-shadow: ${e}; background-color: ${n}; color: ${o}; text-align: center; border-radius: ${Ut}; border: ${i}; }`,
                            `#${selectionFilter._}[position=center] { bottom: 130px; left: 50vw; transform: translateX(-50%); }`,
                            `#${selectionFilter._}[position=left] { bottom: 130px; left: 50px; }`,
                            `#${selectionFilter._}[position=custom] { left: clamp(0px, var(--x), calc(100vw - var(--right-offset))); top: clamp(1px, var(--y), calc(100vh - var(--bottom-offset))); }`,
                            `#${selectionFilter._} > #drag-handle { visibility: hidden; position: relative; cursor: move; margin: 0 auto; padding: 4px 0; width: 50%; }`,
                            `#${selectionFilter._} > #drag-handle > hr { border-style: inset; border-width: 1px; }`,
                            `#${selectionFilter._} > #drag-handle > hr:first-child { margin: 0; }`,
                            `#${selectionFilter._} > #drag-handle > hr:last-child { margin: 3px 0 0; }`,
                            `#${selectionFilter._}[position=custom] > #drag-handle { visibility: visible; }`,
                            `#${selectionFilter._} > #content > header { display: flex; align-items: center; }`,
                            `#${selectionFilter._} > #content > header > #title { padding-left: 10px; padding-right: 5px; }`,
                            `#${selectionFilter._} > #content > header > #${selectionFilter.Y} { margin-left: auto; }`,
                            `#${selectionFilter._} > #content > #choice { display: flex; align-items: center; margin: 10px 0; }`,
                            `#${selectionFilter._} > #content > #choice > input { margin: 0 0 0 30px; cursor: pointer; }`,
                            `#${selectionFilter._} > #content > #choice > input:first-of-type { margin-left: 0; }`,
                            `#${selectionFilter._} > #content > #choice > label { padding-left: 10px; cursor: pointer; }`,
                            `#${selectionFilter._} > #content > section { display: flex; align-items: center; }`,
                            `#${selectionFilter._} > #content > section > input { margin-right: 10px; width: 15em; border-radius: 6px; font-family: Courier; font-size: inherit; background-color: inherit; color: inherit; }`,
                            `#${selectionFilter._} > #content > section > #done { margin-left: auto; }`,
                            `#${selectionFilter._} > #content > footer { margin-top: 15px; }`,
                            `#${selectionFilter._} > #content > footer > div { display: flex; align-items: center; }`,
                            `#${selectionFilter._} > #content > footer > div > input { cursor: pointer; transform: scale(1.5); }`,
                            `#${selectionFilter._} > #content > footer > div > label { cursor: pointer; padding-left: 10px; }`,
                            `#${selectionFilter._} > #content yt-icon-button { --yt-icon-button-icon-width: ${t}; --yt-icon-button-icon-height: ${t}; width: 40px; height: 40px; }`,
                            `#${selectionFilter._} > #content yt-icon-button:hover { background-color: ${Rt}; ${Ht}; }`,
                            `#${r} { display: none; position: fixed; padding: 0 20px 15px; border-radius: ${Ut}; border: ${i}; box-shadow: ${e}; background-color: ${n}; color: ${o}; opacity: 0.9; font-size: 16px; max-width: 600px; z-index: 2030; }`,
                            `#${r}[position=center] { bottom: 50px; left: 50vw; transform: translateX(-50%); }`,
                            `#${r}[position=left] { bottom: 50px; left: 50px; }`,
                            `#${r}[position=custom] { left: clamp(0px, var(--x), calc(100vw - var(--right-offset))); top: clamp(1px, var(--y), calc(100vh - var(--bottom-offset))); }`,
                            `#${r} > #drag-handle { visibility: hidden; position: relative; cursor: move; margin: 0 auto; padding: 4px 0; width: 50%; }`,
                            `#${r} > #drag-handle > hr { border-style: inset; border-width: 1px; }`,
                            `#${r} > #drag-handle > hr:first-child { margin: 0; }`,
                            `#${r} > #drag-handle > hr:last-child { margin: 3px 0 0; }`,
                            `#${r}[position=custom] > #drag-handle { visibility: visible; }`,
                            `#${r} > #content { display: flex; align-items: center; column-gap: 10px; }`,
                            `#${r} > #content > #selection { min-width: 100px; text-align: end; }`,
                            `.msfy-native-action { display:inline-grid; place-items:center; flex:none; width:40px;height:40px;border:0;border-radius:50%;background:transparent;color:inherit;cursor:pointer; }`,
                            `.msfy-native-action:hover {background:${Rt};}`,
                            `.msfy-native-action:disabled {opacity:.4;cursor:default;pointer-events:none;}`,
                            `#${r} > #content > yt-icon-button { --yt-icon-button-icon-width: ${t}; --yt-icon-button-icon-height: ${t}; width: 40px; height: 40px; }`,
                            `#${r} > #content > yt-icon-button:hover { background-color: ${Rt}; ${Ht}; }`,
                            `#${r} > #content > yt-icon-button[disabled] { pointer-events: none; cursor: auto; color: var(--paper-icon-button-disabled-text, var(--disabled-text-color)); }`,
                            `#${r}.${Bt} { border-color: red; box-shadow: ${Ft}; }`,
                            `.${ft}-bar-menu { position: relative; }`,
                            `.${ft}-bar-menu > #listbox { position: absolute; left: calc(100% - 50px); bottom: calc(100% + 42px); max-height: calc(100vh - 160px); overflow: auto; }`,
                            `#${r}.right-side > .${ft}-bar-menu > #listbox { left: auto; right: 0; }`,
                            `#${r}.bottom-side > .${ft}-bar-menu > #listbox { bottom: auto; }`,
                            `.${ft}-context-menu { position: absolute; z-index: 2030; transform: translateX(clamp(5vw, var(--x), calc(100vw - 100% - 40px))) translateY(clamp(5vh, var(--y), calc(100vh - 100% - 30px + var(--scroll-y)))); }`,
                            `.${ft}-context-menu > #listbox { max-height: calc(100vh - 100px); overflow: auto; }`,
                            `#listbox.${zt} { border-radius: ${Ut}; border: ${i}; padding: 8px 0px; white-space: nowrap; box-shadow: ${e}; background-color: ${n}; color: ${o}; }`,
                            `.${At} > div { cursor: pointer; min-height: 36px; padding: 0 36px 0 16px; font-size: 14px; display: flex; align-items: center; }`,
                            `.${At} > div:focus { background-color: ${Rt}; outline: 0; }`,
                            `.${At} > div:hover { background-color: ${Rt}; }`,
                            `.${At} > div:hover:focus { background-color: var(--${ft}-spec-20-percent-layer); }`,
                            `.${At} > div > yt-icon { pointer-events: none; margin-right: 16px; color: var(${it}); }`,
                            `.${At} > div > button { background-color: transparent; position: absolute; right: 8px; border: none; border-radius: 50%; padding: 4px; }`,
                            `.${At} > div > button:hover { background-color: ${Dt}; }`,
                            `.${At} > div > button:active { translate: 2px 2px; }`,
                            `.${At}[separator="top"]::before, .${At}[separator="bottom"]::after { content: ""; display: block; height: 1px; background-color: ${Rt}; margin: 8px 0; }`,
                            `@keyframes ${actionAnimation._} { from { opacity: 1; } to { opacity: 0; transform: scale(2); } }`,
                            `#${actionAnimation._} { background: ${jt}; animation: ${actionAnimation._} 0.5s linear forwards; position: fixed; left: 50%; top: 50%; width: 52px; height: 52px; margin-left: -26px; margin-top: -26px; border-radius: 26px; z-index: 2030; pointer-events: none; display: none; }`,
                            `#${actionAnimation._} #icon { width: 40px; height: 40px; margin: 6px; display: flex; align-items: center; justify-content: center; }`,
                            `#${Ct} { display: none; align-items: center; width: 40px; margin-left: -40px; color: var(${rt}, var(--${ft}-color-text-secondary)); font-size: 14px; font-weight: 500; pointer-events: none; }`,
                            `#${St} { border:0; padding:0; background:transparent; color:white; cursor:pointer; border-radius: ${Ut}; width: 100%; height: 100%; display: flex; align-items: end; justify-content: end; }`,
                            `#${St} > span { display:none; width:40px;height:40px;align-items:center;justify-content:center;background:#065fd4;border-bottom-right-radius:${Ut};font: bold 28px Arial; }`,
                            `#${St}[checked] > span { display:flex; }`,
                            `#${St} > #checkboxContainer > #checkbox { border-bottom-right-radius: ${Ut}; transition: none; }`,
                            `#${St} > #checkboxContainer > #checkbox > #checkmark { animation: checkmark-expand 40ms ease-out forwards; }`,
                            `#${St} > #checkboxLabel { display: none; }`,
                            `#${St}:not([checked]) > #checkboxContainer { display: none; }`,
                            `#${St}[checked] { background-color: rgba(62, 166, 255, 0.4); }`,
                            `#${St}:focus { outline: ${Dt} solid 4px; outline-offset: -4px }`,
                            `${vt} { border-radius: ${Ut}; position: absolute; width: 100%; height: 100%; top: 0; left: 0; z-index: 2; cursor: pointer; display: none; }`,
                            `#${Wt} { position: fixed; top: 0; left: 100%; height: 100%; width: 10px; border-left: 2px solid ${Dt}; opacity: 0; z-index: 2; }`,
                            `#${Wt}[dragging] { cursor: ew-resize; opacity: 1; }`,
                            `#${Wt}:hover:not([dragging]) { cursor: ew-resize; opacity: 0.5; transition: opacity 0s 200ms; }`,
                            `@keyframes ${Wt}-flash { 50% { opacity: 1; } }`,
                            `@keyframes ${Mt} { 50% { background-color: ${Dt}; } }`,
                            `.${Et} { width: 48px; height: 32px; margin-left: 15px; margin-right: 10px; }`,
                            `.${Et}:hover { ${Ht}; outline: ${Rt} solid 4px; background-color: ${Rt}; }`,
                            `#${kt} { --paper-checkbox-ink-size: 40px; width: var(--paper-checkbox-size, 20px); height: var(--paper-checkbox-size, 20px); margin-left: 10px; }`,
                            `#${kt}:hover { ${Ht}; outline: ${Rt} solid 10px; }`,
                            `${s} > #header > ${f}.${ft} { flex-direction: row; justify-content: space-between; align-items: center; }`,
                            `${s} > #header > #close-button:hover { ${Ht}; outline: ${Rt} solid 8px; background-color: ${Rt}; }`,
                            `#endpoint.yt-simple-endpoint.ytd-guide-entry-renderer.${It} { padding: 0 12px 0 60px; }`,
                            `#endpoint.yt-simple-endpoint.ytd-guide-entry-renderer.${Tt} { background-color: rgba(0, 255, 255, 0.5); border-radius: 10px; }`,
                            `#endpoint.yt-simple-endpoint.ytd-guide-entry-renderer.${Tt}:hover { background-color: rgba(0, 255, 255, 0.3); }`,
                            `#endpoint.yt-simple-endpoint.ytd-guide-entry-renderer.${Tt}:focus { background-color: rgba(0, 255, 255, 0.6); }`];
                        Vi(c);
                    }
                }
                // ---- Startup / toggle recovery (v4.5) ----
                let initOptions = null;
                let initReady = false;
                let initBusy = false;
                let initAttempts = 0;
                let nextInitTime = 0;
                let lastBridgeRequest = 0;
                let startTimer = null;
                let sessionNoted = false;
                let toggleMountType = null;
                let toggleErrorNoted = false;
                Le = EN_MESSAGES;
                function sessionState() {
                    const cfg = sessionConfig();
                    if (cfg.loggedIn === true || cfg.loggedIn === 1 || cfg.loggedIn === "true")
                        return true;
                    if (cfg.loggedIn === false || cfg.loggedIn === 0 || cfg.loggedIn === "false")
                        return false;
                    return null;
                }
                function toggleHost() {
                    const candidates = ["#end.ytd-masthead", "ytd-masthead #end", "ytd-masthead #buttons", "yt-masthead #end", "yt-masthead #buttons", "ytd-masthead", "yt-masthead"];
                    for (const selector of candidates) {
                        const host = i(selector);
                        if (host?.isConnected && !host.closest?.("[hidden]")) {
                            try {
                                const style = t.getComputedStyle(host);
                                if (style.display === "none" || style.visibility === "hidden")
                                    continue;
                            }
                            catch (_) { }
                            return host;
                        }
                    }
                    return null;
                }
                function updateToggle() {
                    if (!Mi?.firstElementChild)
                        return;
                    const button = Mi.firstElementChild, ready = initReady;
                    const label = htmlPolicyFailed ? "Multiselect: reload YouTube and disable duplicate copies" : ready ? (rn ? "Turn Multiselect off" : "Turn Multiselect on") : on ? (initBusy ? "Multiselect initializing…" : "Multiselect not ready — click to retry") : "Multiselect — waiting for signed-in YouTube session";
                    button.title = label;
                    button.setAttribute("aria-label", label);
                    button.setAttribute("aria-pressed", String(!!rn));
                    button.style.color = ready ? "#065fd4" : "#777";
                    button.style.backgroundColor = ready && rn ? "#bfffff" : "transparent";
                    const svg = button.querySelector("svg");
                    if (svg)
                        svg.style.opacity = ready ? "1" : ".7";
                }
                function ensureToggle() {
                    if (Ge || !e.body)
                        return;
                    try {
                        if (!Mi) {
                            Mi = e.createElement("div");
                            Mi.id = _t;
                            const button = e.createElement("button");
                            button.type = "button";
                            button.id = "button";
                            Object.assign(button.style, { width: "40px", height: "40px", padding: "7px", border: "0", borderRadius: "50%", background: "transparent", display: "grid", placeItems: "center", cursor: "pointer" });
                            const svg = e.createElementNS("http://www.w3.org/2000/svg", "svg");
                            svg.setAttribute("viewBox", "0 0 24 24");
                            svg.setAttribute("width", "24");
                            svg.setAttribute("height", "24");
                            svg.setAttribute("aria-hidden", "true");
                            for (const [path, fill] of [["M2 4H0v18a2 2 0 0 0 2 2h18v-2H2Z", "currentColor"], ["M22 0H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Z", "currentColor"], ["M12 11 9 8 7 10 12 15 21 6 19 4Z", "#fff"]]) {
                                const p = e.createElementNS("http://www.w3.org/2000/svg", "path");
                                p.setAttribute("d", path);
                                p.setAttribute("fill", fill);
                                svg.append(p);
                            }
                            button.append(svg);
                            Mi.append(button);
                            button.addEventListener("click", event => { event.preventDefault(); event.stopPropagation(); requestToggle(); });
                        }
                        const host = toggleHost(), target = host || e.body, kind = host ? "header" : "fallback";
                        if (Mi.parentElement !== target) {
                            target.insertBefore(Mi, target.firstChild || null);
                        }
                        if (kind !== toggleMountType) {
                            if (host)
                                Object.assign(Mi.style, { position: "relative", bottom: "", right: "", zIndex: "", background: "", boxShadow: "", borderRadius: "", display: "flex", alignItems: "center", marginRight: "8px" });
                            else
                                Object.assign(Mi.style, { position: "fixed", bottom: "90px", right: "16px", zIndex: "2147483640", background: "var(--yt-spec-base-background,#fff)", boxShadow: "0 2px 9px rgba(0,0,0,.4)", borderRadius: "50%", display: "flex", alignItems: "center", marginRight: "0" });
                            toggleMountType = kind;
                            diagnostic(host ? "TOGGLE_MOUNTED" : "TOGGLE_FALLBACK");
                        }
                        updateToggle();
                        toggleErrorNoted = false;
                    }
                    catch (err) {
                        if (!toggleErrorNoted) {
                            diagnostic("TOGGLE_MOUNT_FAILED", errorDetails(err, "mount_toggle"));
                            toggleErrorNoted = true;
                        }
                    }
                }
                function requestToggle() {
                    diagnostic("TOGGLE_REQUEST", { ready: initReady, active: rn, policy: !htmlPolicyFailed });
                    if (Ge || htmlPolicyFailed)
                        return;
                    if (initReady) {
                        try {
                            setMultiselectMode();
                            updateToggle();
                            diagnostic("MODE_CHANGED", { active: rn });
                        }
                        catch (err) {
                            diagnostic("MODE_FAILED", errorDetails(err, "toggle_mode"));
                            try {
                                if (rn)
                                    setMultiselectMode(false);
                            }
                            catch (_) { }
                            updateToggle();
                        }
                        return;
                    }
                    initAttempts = 0;
                    nextInitTime = 0;
                    lastBridgeRequest = 0;
                    diagnostic("INIT_RETRY");
                    startup();
                }
                function navFromLocation() {
                    const url = new URL(location.href), path = url.pathname, playlist = url.searchParams.get("list"), video = url.searchParams.get("v");
                    if (path === "/playlist" && playlist)
                        return { detail: { pageType: "playlist", endpoint: { browseEndpoint: { browseId: "VL" + playlist } } } };
                    if (path === "/watch")
                        return { detail: { pageType: "watch", endpoint: { watchEndpoint: { videoId: video } } } };
                    if (path.startsWith("/shorts/"))
                        return { detail: { pageType: "shorts", endpoint: { reelWatchEndpoint: { videoId: path.split("/")[2] } } } };
                    if (path === "/feed/history")
                        return { detail: { pageType: "browse", endpoint: { browseEndpoint: { browseId: "FEhistory" } } } };
                    if (path === "/feed/playlists")
                        return { detail: { pageType: "browse", endpoint: { browseEndpoint: { browseId: "FEplaylist_aggregation" } } } };
                    return { detail: { pageType: "browse", endpoint: {} } };
                }
                function optionalInit(fn) {
                    try {
                        fn();
                    }
                    catch (err) {
                        diagnostic("INIT_OPTIONAL_FAILED", errorDetails(err, "optional_init"));
                    }
                }
                async function initializeSession() {
                    if (initBusy || initReady || Ge || !on || !Vo || !initOptions || initAttempts >= 3 || o() < nextInitTime)
                        return;
                    initBusy = true;
                    initAttempts++;
                    updateToggle();
                    try {
                        // Check that the signed-in native service is responsive; do not extract profile data.
                        diagnostic("INIT_ACCOUNT_REQUEST", { attempt: initAttempts, handler: typeof Vo?.endpointHandlerActionMap?.[Me] === "function" });
                        await sendNativeServiceRequest({ signalServiceEndpoint: { signal: "GET_ACCOUNT_MENU" } });
                        if (Ge)
                            return;
                        // Older code could abort on a missing or renamed close() method.
                        optionalInit(() => videoHostForCheckbox(i("ytd-multi-page-menu-renderer"))?.close?.());
                        diagnostic("INIT_ACCOUNT_CONFIRMED");
                        buildInitialStyles();
                        optionalInit(() => applyOptions(initOptions));
                        optionalInit(() => embeddedIcons.t());
                        a(e, le, handleFullscreenChange);
                        a(e, _e, handleYouTubeAction);
                        a(e, ve, handleOpenedDialog);
                        a(e, we, handleClosedDialog);
                        a(e, Ee, handleContinuationData);
                        a(e, Ie, Er);
                        a(e, ke, Ir);
                        optionalInit(() => playlistBroadcast.t());
                        initReady = true;
                        Qe = true;
                        optionalInit(() => handleNavigateFinish(qe || navFromLocation()));
                        qe = null;
                        optionalInit(() => syncShortsPlayback());
                        diagnostic("INIT_READY");
                    }
                    catch (err) {
                        diagnostic("INIT_ACCOUNT_FAILED", errorDetails(err, "initialize_session"));
                        diagnostic("INIT_FAILED", errorDetails(err, "initialize_session"));
                        nextInitTime = o() + 5000;
                    }
                    finally {
                        initBusy = false;
                        ensureToggle();
                    }
                }
                let lastInitSnapshot = "";
                function reportInitState() {
                    const cfg = sessionState(), snapshot = { readyState: e.readyState, body: !!e.body, app: !!i("ytd-app"), loggedIn: cfg, options: !!initOptions, ready: initReady, busy: initBusy, policy: !htmlPolicyFailed, handler: typeof Vo?.endpointHandlerActionMap?.[Me] === "function", attempt: initAttempts };
                    const key = JSON.stringify(snapshot);
                    if (key !== lastInitSnapshot) {
                        lastInitSnapshot = key;
                        diagnostic("MAIN_INIT_STATE", snapshot);
                    }
                }
                function startup() {
                    if (Ge)
                        return;
                    ensureToggle();
                    reportInitState();
                    if (e.readyState === "loading" || initReady || htmlPolicyFailed)
                        return;
                    je = t.yt?.config_ || t.ytcfg?.data_ || je;
                    const state = sessionState();
                    on = state === true;
                    updateToggle();
                    if (!on) {
                        if (!sessionNoted) {
                            diagnostic("SESSION_NOT_READY");
                            sessionNoted = true;
                        }
                        updateToggle();
                        return;
                    }
                    Vo = i("ytd-app");
                    if (!Vo) {
                        updateToggle();
                        return;
                    }
                    if (!initOptions) {
                        if (!lastBridgeRequest || o() - lastBridgeRequest >= 2500) {
                            lastBridgeRequest = o();
                            diagnostic("INIT_REQUEST");
                            diagnostic("MAIN_OPTIONS_REQUEST");
                            sendToContent("data");
                        }
                        return;
                    }
                    initializeSession();
                }
                const safeStartup = () => {
                    try {
                        startup();
                    }
                    catch (err) {
                        diagnostic("MAIN_EXCEPTION", errorDetails(err, "startup_tick"));
                    }
                };
                a(e, "readystatechange", safeStartup);
                startTimer = t.setInterval(safeStartup, 2000);
                diagnostic("MAIN_LISTENERS_READY");
                safeStartup();
            }(window, document);
            diagnostic("MAIN_STARTED");
            return { ok: true };
        }
        catch (err) {
            delete window[guard];
            diagnostic("MAIN_BOOT_FAILED", errorDetails(err, stage));
            return { ok: false, reason: "main_exception" };
        }
    }
    // Only the isolated content script, worker and extension pages run this file.
    // MAIN is reached solely via serialized pageEntrypoint() from executeScript.
    if (api?.runtime?.id) {
        if (typeof document === "undefined") {
            runBackground();
        }
        else if (location.protocol === "chrome-extension:") {
            runOptions();
        }
        else if (location.hostname === "www.youtube.com") {
            try {
                runContent();
            }
            catch (err) {
                diagnostic("CONTENT_BOOT_FAILED", safeError(err));
            }
        }
    }
})();
