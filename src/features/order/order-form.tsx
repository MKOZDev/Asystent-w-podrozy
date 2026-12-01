import Link from "next/link";
import { ArrowRightIcon } from "@/components/site/icons";
import { Button } from "@/components/ui/button";

export const ORDER_PAGE_PATH = "/zamowienie";

function OrderForm() {
  return (
    <div className="flex justify-center">
      <Button asChild variant="cta" size="xl" className="leading-none">
        <Link href={ORDER_PAGE_PATH}>
          Przejdź do zamówienia
          <ArrowRightIcon />
        </Link>
      </Button>
    </div>
  );
}

export { OrderForm };
