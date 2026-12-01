import type { MDXComponents } from "mdx/types";
import { legalMdxComponents } from "@/components/content/legal-mdx-components";

export function useMDXComponents(components: MDXComponents = {}): MDXComponents {
  return { ...legalMdxComponents, ...components };
}
