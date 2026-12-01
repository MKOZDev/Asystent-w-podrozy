import type { ComponentProps } from "react";

export const NEW_TAB_NOTICE = "(otwiera się w nowej karcie)";

type ExternalLinkProps = Omit<ComponentProps<"a">, "target" | "rel"> & { href: string };

function ExternalLink({ children, "aria-label": ariaLabel, ...props }: ExternalLinkProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ? `${ariaLabel} ${NEW_TAB_NOTICE}` : undefined}
      {...props}
    >
      {children}
      {ariaLabel ? null : (
        <>
          {" "}
          <span className="sr-only">{NEW_TAB_NOTICE}</span>
        </>
      )}
    </a>
  );
}

export { ExternalLink };
