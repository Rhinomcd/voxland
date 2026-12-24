/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { defineConfig } from "vite-plus";

export default defineConfig({
    resolve: {
        tsconfigPaths: true,
    },
    oxc: {
        jsx: { runtime: "classic", pragma: "VencordCreateElement", pragmaFrag: "VencordFragment" },
    },
    test: {
        include: ["src/**/*.test.{ts,tsx}"],
    },
    fmt: {},
    lint: {
        plugins: ["typescript", "react", "import"],
        jsPlugins: [
            {
                name: "simple-header",
                specifier: "eslint-plugin-simple-header",
            },
            {
                name: "@stylistic",
                specifier: "@stylistic/eslint-plugin",
            },
            {
                name: "simple-import-sort",
                specifier: "eslint-plugin-simple-import-sort",
            },
            {
                name: "path-alias",
                specifier: "./scripts/lint/pathAlias.mjs",
            },
            {
                name: "vite-plus",
                specifier: "vite-plus/oxlint-plugin",
            },
        ],
        categories: {
            correctness: "off",
        },
        options: {
            typeAware: true,
        },
        ignorePatterns: ["dist", "packages/vencord-types"],
        settings: {
            react: {
                version: "18",
            },
        },
        overrides: [
            {
                files: ["**/*.{tsx,ts,mts,mjs,js,jsx}"],
                rules: {
                    "react/jsx-key": "error",
                    "react/jsx-no-comment-textnodes": "error",
                    "react/jsx-no-duplicate-props": "error",
                    "react/jsx-no-target-blank": "error",
                    "react/jsx-no-undef": "error",
                    "react/no-unknown-property": "error",
                    "react/no-children-prop": "error",
                    "react/no-danger-with-children": "error",
                    "react/no-direct-mutation-state": "error",
                    "react/no-find-dom-node": "error",
                    "react/no-is-mounted": "error",
                    "react/no-render-return-value": "error",
                    "react/no-string-refs": "error",
                    "react/require-render-return": "error",
                    "simple-header/header": [
                        "error",
                        {
                            files: ["scripts/header-new.txt", "scripts/header-old.txt"],
                            templates: {
                                author: [".*", "Vendicated and contributors"],
                            },
                        },
                    ],
                    "@stylistic/jsx-quotes": ["error", "prefer-double"],
                    "@stylistic/quotes": [
                        "error",
                        "double",
                        {
                            avoidEscape: true,
                        },
                    ],
                    "@stylistic/no-mixed-spaces-and-tabs": "error",
                    "@stylistic/arrow-parens": ["error", "as-needed"],
                    "@stylistic/eol-last": ["error", "always"],
                    "@stylistic/no-multi-spaces": "error",
                    "@stylistic/no-trailing-spaces": "error",
                    "@stylistic/no-whitespace-before-property": "error",
                    "@stylistic/semi": ["error", "always"],
                    "@stylistic/semi-style": ["error", "last"],
                    "@stylistic/space-in-parens": ["error", "never"],
                    "@stylistic/block-spacing": ["error", "always"],
                    "@stylistic/object-curly-spacing": ["error", "always"],
                    "@stylistic/spaced-comment": [
                        "error",
                        "always",
                        {
                            markers: ["!"],
                        },
                    ],
                    "@stylistic/no-extra-semi": "error",
                    "@stylistic/function-call-spacing": ["error", "never"],
                    yoda: "error",
                    eqeqeq: [
                        "error",
                        "always",
                        {
                            null: "ignore",
                        },
                    ],
                    "prefer-destructuring": [
                        "error",
                        {
                            VariableDeclarator: {
                                array: false,
                                object: true,
                            },
                            AssignmentExpression: {
                                array: false,
                                object: false,
                            },
                        },
                    ],
                    "operator-assignment": ["error", "always"],
                    "no-useless-computed-key": "error",
                    "no-unneeded-ternary": [
                        "error",
                        {
                            defaultAssignment: false,
                        },
                    ],
                    "no-invalid-regexp": "error",
                    "no-constant-condition": [
                        "error",
                        {
                            checkLoops: false,
                        },
                    ],
                    "no-duplicate-imports": "error",
                    "typescript/dot-notation": [
                        "error",
                        {
                            allowPrivateClassPropertyAccess: true,
                            allowProtectedClassPropertyAccess: true,
                        },
                    ],
                    "no-useless-escape": [
                        "error",
                        {
                            allowRegexCharacters: ["i"],
                        },
                    ],
                    "no-fallthrough": "error",
                    "for-direction": "error",
                    "no-async-promise-executor": "error",
                    "no-cond-assign": "error",
                    "no-dupe-else-if": "error",
                    "no-duplicate-case": "error",
                    "no-irregular-whitespace": "error",
                    "no-loss-of-precision": "error",
                    "no-misleading-character-class": "error",
                    "no-prototype-builtins": "error",
                    "no-regex-spaces": "error",
                    "no-shadow-restricted-names": "error",
                    "no-unexpected-multiline": "error",
                    "no-unsafe-optional-chaining": "error",
                    "no-useless-backreference": "error",
                    "use-isnan": "error",
                    "prefer-const": [
                        "error",
                        {
                            destructuring: "all",
                        },
                    ],
                    "prefer-spread": "error",
                    "no-restricted-globals": ["error", "event", "name"],
                    "simple-import-sort/imports": "error",
                    "simple-import-sort/exports": "error",
                    "no-unused-vars": [
                        "error",
                        {
                            args: "none",
                            caughtErrors: "none",
                            ignoreRestSiblings: true,
                            destructuredArrayIgnorePattern: "^_",
                        },
                    ],
                    "path-alias/no-relative": "error",
                },
            },
            {
                files: [
                    "packages/discord-types/**",
                    "src/api/DataStore/index.ts",
                    "src/main/themes/index.ts",
                    "src/main/utils/crxToZip.ts",
                    "src/plugins/shikiCodeblocks.desktop/previewExample.tsx",
                    "src/utils/apng.ts",
                    "src/utils/intlHash.ts",
                    "browser/userscript.meta.js",
                    // Sunbird reads metadata only from leading line comments.
                    "phoenix/voxland-links.js",
                ],
                rules: {
                    "simple-header/header": "off",
                },
            },
        ],
        rules: {
            "vite-plus/prefer-vite-plus-imports": "error",
        },
    },
});
