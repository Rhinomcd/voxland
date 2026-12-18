// @description Copy user URLs and original attachment links from Discord menus.
// @author Voxland contributors
// @version 0.1.0
// @platform linux
// Copyright (c) 2026 Voxland contributors
// SPDX-License-Identifier: GPL-3.0-or-later

function copy(text) {
    try {
        phoenix.ui.copy(text);
    } catch {
        phoenix.ui.toast("Could not copy. Install wl-clipboard on Wayland or xclip on X11.");
    }
}

function isUserId(id) {
    return typeof id === "string" && /^\d+$/.test(id);
}

function copyUser(id) {
    if (isUserId(id)) copy(`<https://discord.com/users/${id}>`);
}

phoenix.ui.addMenuAction?.({
    target: "user",
    label: "Copy User URL",
    onPress: ({ userId }) => copyUser(userId)
});

phoenix.ui.addMessageAction({
    label: "Copy Author URL",
    visible: ({ message }) => isUserId(message?.author?.id),
    onPress: ({ message }) => copyUser(message?.author?.id)
});

function attachmentLinks(message) {
    return (message?.attachments ?? [])
        .map(attachment => attachment.url)
        .filter(url => typeof url === "string" && /^https:\/\/cdn\.discordapp\.com\/(?:ephemeral-)?attachments\/\S+$/.test(url));
}

phoenix.ui.addMessageAction({
    label: "Copy Attachment Links",
    visible: ({ message }) => attachmentLinks(message).length > 0,
    onPress({ message }) {
        const links = attachmentLinks(message);
        if (links.length) copy(links.join("\n"));
    }
});
