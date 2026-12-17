import Link from "next/link";
import { site, whatsappUrl } from "@/config/site";
import { IconWhatsapp } from "./icons";

// Sticky bottom bar on phones: the main action is always one tap away.
export function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-100 bg-white/95 p-3 backdrop-blur sm:hidden">
      <div className="flex gap-2">
        <Link href="/#contacto" className="btn btn-primary flex-1">
          Diagnóstico gratis
        </Link>
        {site.contact.whatsapp && (
          <a
            href={whatsappUrl()}
            className="btn btn-secondary px-4"
            aria-label="Escribir por WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWhatsapp className="size-6 text-[#1f8a4c]" />
          </a>
        )}
      </div>
    </div>
  );
}
