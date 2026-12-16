#!/usr/bin/env tsx
/**
 * test-theme-consistency — regression test for theme definition unification.
 *
 * The theme list (QA3DA_ACCENT_THEMES), the meta map
 * (QA3DA_ACCENT_THEME_META) and the preview styles (THEME_STYLES) must
 * all be keyed by the exact same theme names.
 *
 * Usage:
 *   ./node_modules/.bin/tsx scripts/test-theme-consistency.ts
 */

import assert from "node:assert";

import {
  QA3DA_ACCENT_THEME_META,
  QA3DA_ACCENT_THEMES,
  THEME_STYLES,
  isQa3daAccentTheme,
  type Qa3daAccentTheme,
} from "@/lib/qa3da-theme";

console.log("=== Theme consistency regression tests ===\n");

const listKeys = QA3DA_ACCENT_THEMES.slice().sort();
const styleKeys = Object.keys(THEME_STYLES).sort();
const metaKeys = Object.keys(QA3DA_ACCENT_THEME_META).sort();

assert.deepStrictEqual(
  listKeys,
  styleKeys,
  "THEME_STYLES keys must match QA3DA_ACCENT_THEMES"
);
assert.deepStrictEqual(
  listKeys,
  metaKeys,
  "QA3DA_ACCENT_THEME_META keys must match QA3DA_ACCENT_THEMES"
);

for (const theme of listKeys) {
  assert.ok(isQa3daAccentTheme(theme), `${theme} must be a valid accent theme`);
  assert.ok(THEME_STYLES[theme as Qa3daAccentTheme], `${theme} must have preview styles`);
}

// Names preserved from before the unification.
assert.deepStrictEqual(listKeys, [
  "cafe",
  "ember-red",
  "espresso",
  "mango",
  "night-blue",
  "original-green",
  "velvet-purple",
]);

console.log("  ✅ theme lists (QA3DA_ACCENT_THEMES / THEME_STYLES / QA3DA_ACCENT_THEME_META) are aligned");
console.log("\n=== Theme consistency regression tests passed ===\n");
