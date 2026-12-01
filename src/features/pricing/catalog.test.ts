import { describe, expect, it } from "vitest";
import { lengthPackages, orderHref, otherPackages, scopeIds } from "@/features/pricing/catalog";

describe("katalog cen", () => {
  it("trzyma ceny w groszach jako liczby całkowite", () => {
    const prices = [
      ...lengthPackages.flatMap((pkg) => scopeIds.map((scope) => pkg.prices[scope])),
      ...otherPackages.map((pkg) => pkg.price),
    ];
    for (const price of prices) {
      expect(Number.isInteger(price)).toBe(true);
      expect(price % 100).toBe(0);
    }
  });

  it("ma ceny z projektu dla tygodnia", () => {
    const week = lengthPackages.find((pkg) => pkg.id === "week");
    expect(week?.prices).toEqual({ flight: 24900, tips: 44900, full: 64900 });
  });
});

describe("orderHref", () => {
  it("prowadzi do formularza bez parametrów", () => {
    expect(orderHref()).toBe("/#zamow");
  });

  it("przekazuje pakiet, zakres i rodzaj wyjazdu", () => {
    expect(orderHref({ pakiet: "week", zakres: "flight" })).toBe(
      "/?pakiet=week&zakres=flight#zamow",
    );
    expect(orderHref({ rodzaj: "solo" })).toBe("/?rodzaj=solo#zamow");
  });
});
