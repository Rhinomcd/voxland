---
name: verify-voxland
description: Verify Voxland desktop and browser bundles, plugin discovery and patch fixtures offline. Use before shipping mod changes.
---

## Launch

Run in a dedicated checkout. Vite+ writes to `dist`, so avoid a checkout that feeds a running client.

```sh
set -eu
evidence=$(mktemp -d)
echo "$evidence"
git rev-parse HEAD > "$evidence/revision"
vp install --frozen-lockfile
vp run build --dev
```

## Doctor

Check the three entry points that Voxland Desktop loads.

```sh
for part in Main Preload Renderer; do
    file="dist/vencordDesktop$part.js"
    test -s "$file"
    node --check "$file"
done
```

## Drive

Choose the matching [recipe](features/README.md). These commands run without a Discord session. For live client checks, use the [test account instructions](../../../.skills/discord-session.md). Never copy a personal profile.

## Evidence

Keep the revision, command, exit status and observed output in the evidence directory. Report missing fixtures or a skipped client check. Keep Discord modules and profile data out of reports.

## Cleanup

The commands exit on their own. Keep the evidence outside the checkout. No client, profile or server needs cleanup.
