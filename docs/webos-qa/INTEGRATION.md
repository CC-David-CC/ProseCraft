# ProseCraft WebOS source preparation

The app silo is `apps/prosecraft`. The owner fork and original upstream had the same `main` at `521da3976a967a2646b849672de2dadfb33226f3` (v0.7.0). Local `main` tracks upstream. WebOS preparation uses `webos/integration`. ProseCraft is MIT licensed. [Owner fork](https://github.com/CC-David-CC/ProseCraft) · [Upstream](https://github.com/jennraeross/ProseCraft) · [Browser demo](https://jennraeross.github.io/ProseCraft/)

## Browser build baseline

The upstream Pages workflow uses the SvelteKit static adapter. Build the site from this app silo with the lockfile and a configured base path.

```sh
npm ci --ignore-scripts
PAGES_BASE=/ProseCraft/app npm run build
npm test
```

The browser bundle built successfully. It produced `build/index.html`, the PWA manifest and the service worker under the expected path. Standalone Chromium 158 at 1300 CSS pixels opened the built chapter editor, edited the sample scene and restored the exact text after reload. The source suite passed 926 tests and skipped one.

## Integration queue

ProseCraft follows the existing qualification queue and Sewing Pattern Drafter. The launch category is Office. The standalone browser build is the integration starting point.

- Package the app under its own WebOS path with the MIT notice and required font and dependency notices. Verify the upstream inline startup and service worker under the WebOS browser policy and keep the worker scoped to the app.
- Define how the browser vault and recovery are scoped across WebOS accounts and guest sessions. Connect editable save and reopen to My files. The existing `.prosecraft` format exports a portable backup of projects. Verify restore behavior and decide how a single project is saved before assigning a Files default.
- Begin with a small manuscript workflow on the physical Galaxy S10+. Add a chapter or scene, enter text, keep an editable copy, reopen after a fresh sign-in and export a readable result. Check keyboard clearance and the chapter sidebar. Replay in desktop Chromium and a tablet-width viewport.
- Check the native Tauri features and optional cloud sync separately for the browser release. The first WebOS qualification covers the local writing and export workflow.
