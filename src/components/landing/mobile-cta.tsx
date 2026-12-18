"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site, whatsappUrl } from "@/config/site";
import { IconWhatsapp } from "./icons";

// Sticky bottom bar on phones: the main action is one tap away once the
// visitor has scrolled past the hero, and steps aside over the contact form.
export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let pastHero = false;
    let atContact = false;
    const update = () => setVisible(pastHero && !atContact);
    const onScroll = () => {
      pastHero = window.scrollY > window.innerHeight * 0.6;
      update();
    };
    const contact = document.getElementById("contacto");
    const observer = new IntersectionObserver(([entry]) => {
      atContact = entry.isIntersecting;
      update();
    });
    if (contact) observer.observe(contact);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-brand-100 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 motion-reduce:transition-none sm:hidden ${visible ? "translate-y-0" : "pointer-events-none translate-y-full"}`}
      aria-hidden={!visible}
      inert={!visible}
    >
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
