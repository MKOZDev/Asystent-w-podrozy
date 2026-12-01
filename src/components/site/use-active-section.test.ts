import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useActiveSection } from "@/components/site/use-active-section";

type Callback = (entries: Partial<IntersectionObserverEntry>[]) => void;

let observerCallback: Callback | undefined;
const observe = vi.fn();
const disconnect = vi.fn();

class MockIntersectionObserver {
  constructor(callback: Callback) {
    observerCallback = callback;
  }
  observe = observe;
  disconnect = disconnect;
  unobserve = vi.fn();
}

const ids = ["jak-to-dziala", "cennik", "faq"] as const;

function entry(id: string, isIntersecting: boolean): Partial<IntersectionObserverEntry> {
  const target = document.getElementById(id);
  if (!target) throw new Error(`Brak sekcji ${id}`);
  return { target, isIntersecting };
}

function emit(...entries: Partial<IntersectionObserverEntry>[]) {
  act(() => observerCallback?.(entries));
}

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  document.body.innerHTML = ids.map((id) => `<section id="${id}"></section>`).join("");
});

afterEach(() => {
  vi.unstubAllGlobals();
  observerCallback = undefined;
  observe.mockClear();
  disconnect.mockClear();
  document.body.innerHTML = "";
});

describe("useActiveSection", () => {
  it("obserwuje istniejące sekcje i zaczyna bez aktywnej pozycji", () => {
    const { result } = renderHook(() => useActiveSection(ids, true));
    expect(observe).toHaveBeenCalledTimes(3);
    expect(result.current).toBeNull();
  });

  it("zwraca sekcję przecinającą linię i zmienia ją przy przewijaniu", () => {
    const { result } = renderHook(() => useActiveSection(ids, true));
    emit(entry("cennik", true));
    expect(result.current).toBe("cennik");
    emit(entry("cennik", false), entry("faq", true));
    expect(result.current).toBe("faq");
    emit(entry("faq", false));
    expect(result.current).toBeNull();
  });

  it("przy kilku widocznych wybiera pierwszą w kolejności menu", () => {
    const { result } = renderHook(() => useActiveSection(ids, true));
    emit(entry("faq", true), entry("jak-to-dziala", true));
    expect(result.current).toBe("jak-to-dziala");
  });

  it("pomija sekcje, których nie ma na stronie (np. ukryte opinie)", () => {
    const withHidden = ["jak-to-dziala", "opinie", "faq"] as const;
    const { result } = renderHook(() => useActiveSection(withHidden, true));
    expect(observe).toHaveBeenCalledTimes(2);
    emit(entry("faq", true));
    expect(result.current).toBe("faq");
  });

  it("dostaje z menu tylko sekcje widoczne przy wyłączonych opiniach", async () => {
    const { mainNav } = await import("@/content/navigation");
    expect(mainNav.map((item) => item.section)).not.toContain("opinie");
  });

  it("jest wyłączony poza stroną główną", () => {
    const { result } = renderHook(() => useActiveSection(ids, false));
    expect(observe).not.toHaveBeenCalled();
    expect(result.current).toBeNull();
  });

  it("rozłącza obserwatora przy odmontowaniu", () => {
    const { unmount } = renderHook(() => useActiveSection(ids, true));
    unmount();
    expect(disconnect).toHaveBeenCalled();
  });
});
