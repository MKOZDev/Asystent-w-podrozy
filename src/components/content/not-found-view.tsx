import Link from "next/link";
import { LinkPills } from "@/components/content/link-pills";
import { Button } from "@/components/ui/button";
import { notFoundContent } from "@/content/pages/not-found";

function NotFoundView() {
  return (
    <div className="mx-auto grid max-w-narrow justify-items-center gap-5 px-gutter pt-[clamp(56px,9vw,120px)] pb-section text-center">
      <span aria-hidden="true" className="font-serif text-display-404 font-medium text-sand-500">
        {notFoundContent.code}
      </span>
      <h1 className="m-0 font-serif text-h1-404 font-medium text-navy-900">{notFoundContent.h1}</h1>
      <p className="m-0 max-w-[520px] text-step-title/[1.6] font-normal text-pretty text-ink-800">
        {notFoundContent.text}
      </p>
      <LinkPills links={notFoundContent.links} arrow={false} className="mt-2 justify-center" />
      <Button asChild variant="cta" size="lg" className="mt-3 px-7">
        <Link href="/">{notFoundContent.homeLabel}</Link>
      </Button>
    </div>
  );
}

export { NotFoundView };
