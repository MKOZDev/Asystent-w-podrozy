import type { MDXContent } from "mdx/types";
import { z } from "zod";
import PolitykaCookies, { frontmatter as cookiesFrontmatter } from "./polityka-cookies.mdx";
import PolitykaPrywatnosci, { frontmatter as privacyFrontmatter } from "./polityka-prywatnosci.mdx";
import Regulamin, { frontmatter as termsFrontmatter } from "./regulamin.mdx";

export const legalFrontmatterSchema = z.object({
  draft: z.boolean().default(false),
  updatedAt: z.iso.date(),
});

export type LegalFrontmatter = z.infer<typeof legalFrontmatterSchema>;

export type LegalDocument = { Content: MDXContent; frontmatter: LegalFrontmatter };

const documents: Record<string, LegalDocument> = {
  regulamin: { Content: Regulamin, frontmatter: legalFrontmatterSchema.parse(termsFrontmatter) },
  "polityka-prywatnosci": {
    Content: PolitykaPrywatnosci,
    frontmatter: legalFrontmatterSchema.parse(privacyFrontmatter),
  },
  "polityka-cookies": {
    Content: PolitykaCookies,
    frontmatter: legalFrontmatterSchema.parse(cookiesFrontmatter),
  },
};

export function getLegalDocument(slug: string): LegalDocument | undefined {
  return documents[slug];
}
