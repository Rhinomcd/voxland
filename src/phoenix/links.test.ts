/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Voxland contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

import { expect, it, vi } from "vite-plus/test";

const source = readFileSync("phoenix/voxland-links.js", "utf8");

interface Context {
    message?: { author?: { id: string; }; attachments?: { url: string; proxy_url?: string; }[]; };
}

interface Action {
    label: string;
    visible(ctx: Context): boolean;
    onPress(ctx: Context): void;
}

function load() {
    const copy = vi.fn();
    const actions = new Map<string, Action>();
    const ui = { copy, addMessageAction: (action: Action) => actions.set(action.label, action) };
    runInNewContext(source, { phoenix: { ui } });
    return { copy, actions };
}

it("copies an exact profile URL from a message without user menu support", () => {
    const { copy, actions } = load();
    const author = actions.get("Copy Author URL")!;
    expect(author.visible({})).toBe(false);
    expect(author.visible({ message: { author: { id: "local" } } })).toBe(false);
    author.onPress({ message: { author: { id: "123456789012345678" } } });
    expect(copy).toHaveBeenCalledWith("<https://discord.com/users/123456789012345678>");
});

it("uses the user menu when available and reports a missing clipboard tool", () => {
    const copy = vi.fn(() => { throw new Error("no clipboard"); });
    const toast = vi.fn();
    const addMenuAction = vi.fn<(action: { onPress(ctx: { userId: string; }): void; }) => void>();
    runInNewContext(source, { phoenix: { ui: { copy, toast, addMenuAction, addMessageAction: vi.fn() } } });
    const [action] = addMenuAction.mock.calls[0];
    expect(action).toMatchObject({ target: "user", label: "Copy User URL" });
    action.onPress({ userId: "123456789012345678" });
    expect(copy).toHaveBeenCalledWith("<https://discord.com/users/123456789012345678>");
    expect(toast).toHaveBeenCalledWith(expect.stringContaining("wl-clipboard"));
});

it("keeps original attachment URLs in order and leaves the clipboard alone if the message disappears", () => {
    const { copy, actions } = load();
    const files = actions.get("Copy Attachment Links")!;
    const first = "https://cdn.discordapp.com/attachments/1/2/a.png?ex=12&hm=abc";
    const second = "https://cdn.discordapp.com/attachments/1/3/b.txt";
    const message = { attachments: [
        { url: first, proxy_url: "https://media.discordapp.net/attachments/1/2/a.png?width=20" },
        { url: "https://example.com/attachments/1/3/b.txt" },
        { url: second }
    ] };
    expect(files.visible({ message })).toBe(true);
    expect(copy).not.toHaveBeenCalled();
    files.onPress({ message });
    expect(copy).toHaveBeenCalledWith(first + "\n" + second);
    expect(files.visible({})).toBe(false);
    files.onPress({});
    expect(copy).toHaveBeenCalledTimes(1);
});
