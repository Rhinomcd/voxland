# Voxland

Voxland is a Discord client mod and Linux desktop app, forked from [Vencord](https://github.com/Vendicated/Vencord) and [Vesktop](https://github.com/Vencord/Vesktop). It welcomes contributions written with AI.

## Why this exists

Discord on Linux still has rough edges, especially around streaming and screen sharing. Looking for alternatives led me to Vencord, its desktop app Vesktop, and Equicord, a fork of Vencord.

All of them are hostile to AI-assisted contributions, but none of them says clearly what is and isn't allowed. The rules [differ](https://github.com/Vendicated/Vencord/blob/e75ac9ace41f6212cfaa2d5f3670830be392da4e/CONTRIBUTING.md#ai-policy) between related repos, and some sit in places a contributor [never sees](https://github.com/Vencord/Vesktop/blob/a7a0e5d5c3a021a54aeda506e2cd3ea20d5c3efb/.github/pull_request_template.md?plain=1#L1-L4). [Similar PRs](https://github.com/Vencord/Vesktop/pull/1277#issuecomment-4826510080) get [very different treatment](https://github.com/Vencord/Vesktop/pull/1292#issuecomment-5040332173). Contributors don't get a policy. They get [mocked](https://github.com/Vencord/Vesktop/pull/1265#issuecomment-4480164228) in public review threads and [blocked without warning](https://github.com/Vendicated/Vencord/blob/e75ac9ace41f6212cfaa2d5f3670830be392da4e/.github/pull_request_template.md?plain=1#L14). [Profane](https://github.com/Vencord/Vesktop/commit/3cb2a7bc1306923b60157231430c5b4e78e531da), [hostile](https://github.com/Vencord/Vesktop/blob/a7a0e5d5c3a021a54aeda506e2cd3ea20d5c3efb/.github/pull_request_template.md?plain=1#L3) commit messages and comments are routine.

Voxland takes the opposite approach. The contribution policy is written down, including exactly how AI may be used, and the repo gives agents what they need to produce good PRs.

Voxland is not affiliated with Discord, Vencord, Vesktop, or Equicord.

## Ground rules for contributors

These apply to every PR, whether a person, an agent, or both wrote it.

1. **Use AI openly.** Name the models and tools you used, for example in the PR's closing attribution line. We review the change, not who or what wrote it.
2. **A human answers for every PR.** If you opened it, you own it. You must be able to explain what it changes and why, and respond to review yourself.
3. **One problem per PR.** Split independent fixes into separate PRs, even small ones.
4. **Agree on features first.** Bug fixes can go straight to a PR. New features and changes to existing behavior start as a Discussion and need a maintainer's agreement before you build them.
5. **Show that it works.** Show how you (or better yet, your agents) reproduced the problem and checked the change, and what you saw. UI changes need before-and-after screenshots. "Tests pass" on its own is not evidence.
6. **Follow AGENTS.md.** It holds the project's conventions. Point your agent at it before it starts.
7. **Every PR gets AI review.** CodeRabbit and Macroscope review each PR. Fix or answer their findings before you ask for human review.

## What maintainers commit to

1. **A written policy that keeps evolving.** These rules are a starting point, not a rulebook set in stone. Tools and models change quickly, so we revise the policy often and in the open. When a PR shows a gap, we update the docs and explain why.
2. **We make good PRs easy to write.** The repo carries what agents need: AGENTS.md, scripts that launch and check the app, CI, and AI review. When agents keep making the same mistake, we fix the repo with a lint rule, a test, or a doc instead of blaming the contributor.
3. **A reason for every closed PR.** A closed PR gets a short explanation that names the rule it broke or the problem with the change.
4. **Blocks are a last resort.** We block accounts for harassment or repeated, deliberate spam, never for a single PR that misses the bar.
5. **Professional conduct.** We critique code, not people, in reviews, comments, and commit messages alike. Everyone else is held to the same standard.

## Features

-   Everything Vencord has: 100+ built-in plugins, custom CSS and themes, settings backup, and no telemetry
-   Tracks Vencord closely through regular upstream merges

## Installing

There are no Voxland releases yet. Voxland runs in [voxland-desktop](https://github.com/Rhinomcd/voxland-desktop), the Linux desktop app, which builds and installs both repos with its `scripts/channel.sh`.

To build the mod yourself, you need [Vite+](https://viteplus.dev/guide/) (`curl -fsSL https://vite.plus | bash`), which also manages Node.js and pnpm:

```sh
vp install
vp run build --dev
```

Then point voxland-desktop's `vencordDir` at `dist`, or load `dist/chromium-unpacked` or `dist/firefox-unpacked` as a browser extension (`vp run buildWeb` builds them).

If you injected an older Voxland build into Discord with `vp run inject`, reinstall Discord to remove it.

## Discord Phoenix on Linux

The optional [Voxland Links](phoenix/voxland-links.js) plugin ports CopyUserURLs and the link copying part of WebContextMenus to [Sunbird](https://github.com/sunbird-tools/sunbird). Discord Phoenix uses a native UI. The browser extension and the desktop mod still target the web client.

If you already use Phoenix with Sunbird on a test account, choose **Settings > Sunbird > Plugins > + File** and select `phoenix/voxland-links.js`. Client mods violate Discord's terms and can risk your account. This file requests no Sunbird permissions. It uses `wl-copy` on Wayland or `xclip` or `xsel` on X11.

- Right-click a message and choose **Copy Author URL**. Builds with user menus also offer **Copy User URL** on a person.
- Choose **Copy Attachment Links** to copy original Discord CDN links in order, one per line. Anyone who gets a signed link may be able to open it until it expires.

The actions need cached data. They copy text locally and never send a message. Disable or remove the plugin in Sunbird to remove the actions.

## Community

Ask questions in [Q&A](https://github.com/Rhinomcd/voxland/discussions/categories/q-a), propose features and plugins in [Ideas](https://github.com/Rhinomcd/voxland/discussions/categories/ideas), and report bugs in [issues](https://github.com/Rhinomcd/voxland/issues). Don't report Voxland bugs to Vencord.

## Credits

Voxland is built on [Vencord](https://github.com/Vendicated/Vencord) by Vendicated and contributors.

## Disclaimer

Discord is trademark of Discord Inc. and solely mentioned for the sake of descriptivity.
Mention of it does not imply any affiliation with or endorsement by Discord Inc.

<details>
<summary>Using Voxland violates Discord's terms of service</summary>

Client modifications are against Discord’s Terms of Service.

However, Discord is pretty indifferent about them and there are no known cases of users getting banned for using client mods! So you should generally be fine as long as you don’t use any plugins that implement abusive behaviour. Built-in plugins avoid abusive behaviour, and new plugins must follow the [plugin rules](CONTRIBUTING.md#plugin-rules).

Regardless, if your account is very important to you and it getting disabled would be a disaster for you, you should probably not use any client mods (not exclusive to Voxland), just to be safe

Additionally, make sure not to post screenshots with Voxland in a server where you might get banned for it

</details>
