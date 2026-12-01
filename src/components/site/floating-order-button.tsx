"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SendIcon } from "@/components/site/icons";
import { useMenu } from "@/components/site/menu-context";
import { orderLink } from "@/content/navigation";

const SCROLL_THRESHOLD = 560;
const ORDER_SECTION_ID = "zamow";

function isOrderSectionInView() {
  const section = document.getElementById(ORDER_SECTION_ID);
  if (!section) return false;
  const rect = section.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
}

function FloatingOrderButton() {
  const pathname = usePathname();
  const { open } = useMenu();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > SCROLL_THRESHOLD && !isOrderSectionInView());
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (pathname !== "/" || !visible || open) return null;

  return (
    <Link
      href={`#${orderLink.section}`}
      data-testid="floating-order-button"
      className="fixed right-4 bottom-[calc(16px+env(safe-area-inset-bottom))] z-45 inline-flex h-14 animate-rise items-center gap-2.5 rounded-full bg-cta pr-5.5 pl-4.5 font-sans text-body leading-none font-semibold text-cta-foreground no-underline shadow-fab hover:bg-cta-hover hover:text-cta-foreground nav:hidden"
    >
      <SendIcon size={20} />
      {orderLink.label}
    </Link>
  );
}

export { FloatingOrderButton };
