# Phoenix link menus

## Sub-features

Copy a profile URL or original attachment links to the Linux clipboard.

## How to get to it (user POV)

In a designated test profile with Phoenix and Sunbird, install `phoenix/voxland-links.js` from **Settings > Sunbird > Plugins > + File**. See the [account rules](../../../../AGENTS.md) first.

## Driving it with Vite+

Run `vp test src/phoenix` for synthetic menu callbacks and exact clipboard arguments. For a live check use a pre-seeded test message in a private test server. Right-click it, select **Copy Author URL**, then paste into a disposable text editor. Expect the angle-bracketed Discord profile URL. Repeat with **Copy Attachment Links**. Expect one original URL per attachment in message order. On a build with user menu support, compare **Copy User URL** on the author with the first result.

## Gotchas

The test double cannot prove Phoenix drew the menus. Keep signed URLs and account IDs out of reports. Remove the plugin and clear the isolated clipboard after the check.
