import { describe, expect, it } from "vitest";
import { formatPrice } from "@/lib/money";

describe("formatPrice", () => {
  it("zamienia grosze na złote z twardą spacją", () => {
    expect(formatPrice(64900)).toBe("649 zł");
  });

  it("grupuje tysiące twardą spacją i dodaje „od”", () => {
    expect(formatPrice(129000, { from: true })).toBe("od 1 290 zł");
  });
});
