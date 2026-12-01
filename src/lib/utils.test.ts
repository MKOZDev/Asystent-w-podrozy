import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("cn", () => {
  it("łączy klasy i pomija wartości fałszywe", () => {
    expect(cn("px-4", false, undefined, "py-2")).toBe("px-4 py-2");
  });

  it("nie usuwa koloru tekstu przy tokenie rozmiaru tekstu", () => {
    expect(cn("text-ui text-navy-900")).toBe("text-ui text-navy-900");
  });

  it("zastępuje wcześniejszy token rozmiaru tekstu późniejszym", () => {
    expect(cn("text-ui", "text-body-lg")).toBe("text-body-lg");
  });

  it("traktuje własne promienie i cienie jako jedną grupę", () => {
    expect(cn("rounded-input", "rounded-card")).toBe("rounded-card");
    expect(cn("shadow-card", "shadow-form")).toBe("shadow-form");
  });
});
