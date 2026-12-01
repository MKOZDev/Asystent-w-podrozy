"use client";

import type { ComponentProps } from "react";
import { setPricingScope } from "@/components/site/pricing-scope-store";
import type { ScopeId } from "@/features/pricing/catalog";

type ScopeLinkProps = Omit<ComponentProps<"a">, "href"> & { scope: ScopeId };

function ScopeLink({ scope, onClick, ...props }: ScopeLinkProps) {
  return (
    <a
      href="#cennik"
      onClick={(event) => {
        setPricingScope(scope);
        onClick?.(event);
      }}
      {...props}
    />
  );
}

export { ScopeLink };
