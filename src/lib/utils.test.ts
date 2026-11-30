import { describe, expect, it } from "vitest";

import { formatCurrency, getInitials } from "./utils";

describe("getInitials", () => {
  it("takes the first letter of each word, upper-cased", () => {
    expect(getInitials("Dana Whitfield")).toBe("DW");
    expect(getInitials("marcus bell")).toBe("MB");
  });

  it("ignores extra whitespace", () => {
    expect(getInitials("  Priya   Raman ")).toBe("PR");
  });

  it("falls back to a question mark for an empty name", () => {
    expect(getInitials("")).toBe("?");
    expect(getInitials("   ")).toBe("?");
  });
});

describe("formatCurrency", () => {
  it("formats US dollars with cents by default", () => {
    expect(formatCurrency(5802.2)).toBe("$5,802.20");
  });

  it("drops cents when asked", () => {
    expect(formatCurrency(4336088.4, { noDecimals: true })).toBe("$4,336,088");
  });

  it("formats other currencies and locales", () => {
    // German formatting puts a no-break space before the symbol.
    expect(formatCurrency(1250, { currency: "EUR", locale: "de-DE" })).toBe("1.250,00 €");
  });
});
