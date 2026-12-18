# Plugin discovery

## Sub-features

Built-in plugin names and source paths.

## How to get to it (user POV)

Search for the plugin in Settings under Plugins on a supported client.

## Driving it with Vite+

```sh
vp run generatePluginJson "$evidence/plugins.json" "$evidence/readmes.json"
jq -e '[.[] | select(.name == "CopyUserURLs")] | length == 1 and .[0].filePath == "copyUserURLs"' "$evidence/plugins.json"
```

Expect one entry and a true result. For another plugin, use its declared name and directory under `src/plugins`.

## Gotchas

The catalog covers built-in plugins. It excludes private user plugins. A listed plugin may be disabled.
