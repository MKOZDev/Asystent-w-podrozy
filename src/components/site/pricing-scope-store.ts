import { useSyncExternalStore } from "react";
import { defaultScope, type ScopeId } from "@/features/pricing/catalog";

let current: ScopeId = defaultScope;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setPricingScope(scope: ScopeId) {
  if (scope === current) return;
  current = scope;
  for (const listener of listeners) listener();
}

export function resetPricingScope() {
  setPricingScope(defaultScope);
}

export function usePricingScope(): ScopeId {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => defaultScope,
  );
}
