import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import kitTokens from "../../ramon-brand-kit-v1/tokens/ramon.tokens.json";

/**
 * Brand color parity: Next `src/styles/tokens.css` vs kit `ramon.tokens.json`.
 * Values come only from the brand kit — no invented palette.
 */

const ROOT = path.resolve(__dirname, "../..");
const TOKENS_CSS = path.join(ROOT, "src/styles/tokens.css");

type ThemeName = "light" | "dark";

const SEMANTIC_KEYS = [
  "background",
  "foreground",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
  "primary",
  "primary-foreground",
  "primary-hover",
  "primary-active",
  "secondary",
  "secondary-foreground",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "accent-text",
  "border",
  "input",
  "ring",
  "brand",
  "logo",
  "destructive",
  "destructive-foreground",
  "success",
  "warning",
  "info",
] as const;

function normalizeHex(value: string): string {
  return value.trim().toLowerCase();
}

function extractBlock(css: string, opener: string): string {
  const start = css.indexOf(opener);
  if (start < 0) {
    throw new Error(`CSS block not found: ${opener}`);
  }
  const brace = css.indexOf("{", start);
  let depth = 0;
  for (let i = brace; i < css.length; i += 1) {
    if (css[i] === "{") depth += 1;
    if (css[i] === "}") {
      depth -= 1;
      if (depth === 0) return css.slice(brace + 1, i);
    }
  }
  throw new Error(`Unclosed CSS block: ${opener}`);
}

function parseCustomProperties(block: string): Record<string, string> {
  const props: Record<string, string> = {};
  const re = /--([a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(block)) !== null) {
    props[match[1]] = match[2].trim();
  }
  return props;
}

function resolveValue(
  raw: string,
  props: Record<string, string>,
  stack: string[] = [],
): string {
  const varMatch = raw.match(/^var\(--([a-z0-9-]+)\)$/i);
  if (!varMatch) return normalizeHex(raw);

  const name = varMatch[1];
  if (stack.includes(name)) {
    throw new Error(`Circular CSS var: ${[...stack, name].join(" → ")}`);
  }
  const next = props[name];
  if (!next) {
    throw new Error(`Unresolved CSS var --${name}`);
  }
  return resolveValue(next, props, [...stack, name]);
}

function loadThemeProps(theme: ThemeName): Record<string, string> {
  const css = readFileSync(TOKENS_CSS, "utf8");
  const root = parseCustomProperties(extractBlock(css, ":root"));
  if (theme === "light") return root;

  const dark = parseCustomProperties(
    extractBlock(css, '.dark,\n[data-theme="dark"]'),
  );
  return { ...root, ...dark };
}

describe("brand color tokens parity (kit ↔ Next)", () => {
  it("keeps kit primitive cyan/sky anchors used by the identity", () => {
    const light = loadThemeProps("light");
    expect(normalizeHex(light["sky-700"])).toBe(
      normalizeHex(kitTokens.primitive.sky["700"]),
    );
    expect(normalizeHex(light["cyan-400"])).toBe(
      normalizeHex(kitTokens.primitive.cyan["400"]),
    );
    expect(normalizeHex(light["cyan-300"])).toBe(
      normalizeHex(kitTokens.primitive.cyan["300"]),
    );
    expect(normalizeHex(light["cyan-500"])).toBe(
      normalizeHex(kitTokens.primitive.cyan["500"]),
    );
  });

  it.each(["light", "dark"] as const)(
    "matches kit semantic %s colors after CSS var resolution",
    (theme) => {
      const props = loadThemeProps(theme);
      const expected = kitTokens.semantic[theme];

      for (const key of SEMANTIC_KEYS) {
        const resolved = resolveValue(`var(--${key})`, props);
        expect(resolved, `--${key} (${theme})`).toBe(
          normalizeHex(expected[key]),
        );
      }
    },
  );

  it("locks the documented light/dark identity pair from the kit", () => {
    const light = loadThemeProps("light");
    const dark = loadThemeProps("dark");

    expect(resolveValue("var(--background)", light)).toBe("#f7f7f7");
    expect(resolveValue("var(--primary)", light)).toBe("#0369a1");
    expect(resolveValue("var(--accent-text)", light)).toBe("#0369a1");

    expect(resolveValue("var(--background)", dark)).toBe("#101010");
    expect(resolveValue("var(--primary)", dark)).toBe("#22d3ee");
    expect(resolveValue("var(--accent-text)", dark)).toBe("#22d3ee");
  });
});
