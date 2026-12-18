# Discord patch compatibility

## Sub-features

Finds, replacements and JavaScript syntax against saved modules.

## How to get to it (user POV)

An enabled plugin can disappear after Discord changes its code. Use the affected client's build number.

## Driving it with Vite+

Use the local captures described in [AGENTS.md](../../../../AGENTS.md#offline-patch-check).

```sh
vp run checkPatches > "$evidence/patches.log" 2>&1 || { tail -20 "$evidence/patches.log"; exit 1; }
grep -E '^Build |^All patches apply' "$evidence/patches.log"
```

Require the expected build number and `All patches apply`.

## Gotchas

A missing capture fails the check. Keep captures local. This replay cannot exercise a rendered menu.
