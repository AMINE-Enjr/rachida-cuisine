import type { ReactNode } from "react";
import {
  GENERAL_ORDER_MESSAGE,
  inquiryMessage,
  whatsappLink,
} from "@/lib/whatsapp";

type WhatsAppButtonProps = {
  children: ReactNode;
  message?: string;
  dishTitle?: string;
  className?: string;
  variant?: "primary" | "whatsapp" | "ghost";
};

const variants = {
  primary: "bg-gold text-black hover:bg-amber-300",
  whatsapp: "bg-gold text-black hover:bg-amber-300",
  ghost: "border border-gold text-gold hover:bg-cream",
};

export function WhatsAppButton({
  children,
  message,
  dishTitle,
  className = "",
  variant = "whatsapp",
}: WhatsAppButtonProps) {
  const text = dishTitle ? inquiryMessage(dishTitle) : (message ?? GENERAL_ORDER_MESSAGE);

  return (
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
