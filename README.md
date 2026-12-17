# Tranquility

*A calmer YouTube.*

A Firefox extension that hides distracting parts of YouTube. It works on desktop (`www.youtube.com`) and on Firefox for Android (`m.youtube.com`).

Each item below can be turned on or off from the toolbar popup. An item marked "on" is enabled by default.

| Feeds | Watch page | Player | Navigation |
|---|---|---|---|
| Hide Home Feed | Hide Video Sidebar | Hide End Screen Feed (on) | Hide Top Header |
| Hide Shorts (on) | Hide Recommended (on) | Hide End Screen Cards (on) | Hide Notifications (on) |
| Hide Mixes (on) | Hide Live Chat | Disable Annotations (on) | Hide Microphone Button (on) |
| Block YouTube Playables (on) | Hide Playlist | Disable Autoplay (on) | Hide Create+ Button (on) |
| Hide Inapt Search Results (on) | Hide Fundraiser (on) |  | Hide Explore, Trending (on) |
|  | Hide Merch, Tickets, Offers (on) |  | Hide More from YouTube (on) |
|  | Hide Comments |  | Hide Subscriptions |
|  | Hide AI Ask YouTube (on) |  |  |
|  | Hide Video Info |  |  |

A master switch in the popup header turns everything off at once.

## How it works

- `src/features.js` lists every feature with its CSS selectors. It has both desktop (`ytd-*`) and mobile (`ytm-*`) selectors. **If YouTube changes its layout, this is the only file to edit.**
- `src/content.js` adds one stylesheet. Every rule in it depends on an attribute on `<html>` (for example `data-tq-hidecomments`), so a toggle applies at once, with no reload.
- The last settings used are cached in YouTube's `localStorage`. They are applied at `document_start`, so hidden parts never flash on screen.
- **Disable Autoplay** turns off the player's autoplay switch. It also cancels any "Up next" countdown.

## Try it on desktop

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…** and choose `manifest.json`.
3. Open YouTube and click the Tranquility toolbar icon.

## Try it on Firefox for Android

Temporary add-ons can't be loaded straight onto Android. Use one of these:

- **web-ext (USB):** turn on USB debugging on the phone and *Remote debugging via USB* in Firefox's settings. Then run:
  `npx web-ext run -t firefox-android --android-device <device-id> --firefox-apk org.mozilla.firefox`
- **Firefox Nightly:** in Settings → About, tap the logo 5 times. Then use *Install add-on from file* with the zip from `./build.sh`.

On Android, open the menu → Add-ons → Tranquility to reach the toggles.

## Publish

1. Change `browser_specific_settings.gecko.id` in `manifest.json` to an ID you own, such as `tranquility@yourdomain`.
2. Run `./build.sh`.
3. Upload `dist/tranquility-<version>.zip` to addons.mozilla.org. Tick both Firefox and Firefox for Android so it is listed for both platforms.

Requires Firefox 121 or newer, which added CSS `:has()`.
