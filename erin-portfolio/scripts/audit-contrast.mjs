import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Read the production tokens so palette changes are checked by the same command.
const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const root = css.match(/:root\s*\{([^}]+)\}/)?.[1];
assert.ok(root, "The stylesheet must define its color tokens in :root.");
const tokens = Object.fromEntries(
  [...root.matchAll(/--([\w-]+)\s*:\s*(#[\da-f]{3,6})\s*;/gi)].map(
    ([, name, color]) => [name, color],
  ),
);

function luminance(hex) {
  assert.match(hex, /^#(?:[\da-f]{3}|[\da-f]{6})$/i);
  let value = hex.slice(1);
  if (value.length === 3) value = [...value].map((channel) => channel.repeat(2)).join("");
  const linear = value.match(/../g).map((channel) => {
    const srgb = Number.parseInt(channel, 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
}

function contrast(foreground, background) {
  const levels = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (levels[0] + 0.05) / (levels[1] + 0.05);
}

// Reference values check the calculation independently of the site's palette.
assert.equal(contrast("#000", "#fff"), 21);
assert.equal(contrast("#fff", "#fff"), 1);
assert.ok(Math.abs(contrast("#777777", "#ffffff") - 4.478) < 0.001);

const textPairs = [
  ["Main content and navigation", "black", "white"],
  ["Hero headings and body", "black", "pink-soft"],
  ["Hero accent text", "accent", "pink-soft"],
  ["Section accent text", "accent", "white"],
  ["Secondary text and artwork captions", "muted", "white"],
  ["Primary buttons", "white", "black"],
  ["Primary button hover", "white", "accent"],
  ["Contact, selected filters and selection", "black", "pink"],
];

let failed = false;
const results = textPairs.map(([usage, foreground, background]) => {
  assert.ok(tokens[foreground], `Missing token: ${foreground}`);
  assert.ok(tokens[background], `Missing token: ${background}`);
  const ratio = contrast(tokens[foreground], tokens[background]);
  const passes = ratio >= 4.5;
  if (!passes) failed = true;
  return {
    usage,
    foreground: tokens[foreground],
    background: tokens[background],
    ratio: `${ratio.toFixed(2)}:1`,
    "Normal text (4.5:1)": passes ? "PASS" : "FAIL",
  };
});

console.table(results);
if (failed) process.exitCode = 1;
else console.log("All configured text pairs pass the 4.5:1 contrast threshold.");
console.log("Scope: solid CSS text colors. This does not replace a rendered accessibility audit or evaluate artwork.");
