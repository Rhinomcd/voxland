# Desktop and browser bundles

## Sub-features

Desktop entry points and unpacked Chromium and Firefox extensions.

## How to get to it (user POV)

Select the desktop build's `dist` as the mod location or load the unpacked extension in a test browser.

## Driving it with Vite+

After Doctor, run the web build and check the actual files.

```sh
vp run buildWeb --dev
for browser in chromium firefox; do
    dir=dist/$browser-unpacked
    node --check "$dir/content.js"
    test -s "$dir/dist/Vencord.js"
    node --check "$dir/dist/Vencord.js"
    jq -e '.name, .manifest_version' "$dir/manifest.json" > "$evidence/$browser.txt"
    cat "$evidence/$browser.txt"
done
```

Expect manifest version 3 for Chromium and 2 for Firefox.

## Gotchas

`--skip-extension` skips the unpacked directories. A bundle check cannot establish that Discord still accepts a patch.
