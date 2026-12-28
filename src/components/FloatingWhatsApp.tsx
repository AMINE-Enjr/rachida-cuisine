import { MessageCircle } from "lucide-react";
import { GENERAL_ORDER_MESSAGE, whatsappLink } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(GENERAL_ORDER_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="كوموندي عبر الواتساب"
      className="fixed end-5 bottom-5 z-50 hidden lg:inline-flex size-12 items-center justify-center rounded-full bg-whatsapp text-black shadow-lg shadow-black/50"
    >
      <MessageCircle className="relative size-7" />
    </a>
  );
}
