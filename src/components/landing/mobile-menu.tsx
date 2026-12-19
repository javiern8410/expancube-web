"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { IconMenu } from "./icons";

type Item = { href: string; label: string };

// Native <details> menu that also closes on outside tap, link tap and Escape.
export function MobileMenu({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = () => ref.current?.removeAttribute("open");
    const onPointerDown = (e: PointerEvent) => {
      const el = ref.current;
      if (el?.open && !el.contains(e.target as Node)) close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && ref.current?.open) {
        close();
        ref.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", close);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", close);
    };
  }, []);

  return (
    <details ref={ref} className="group relative lg:hidden">
      <summary
        className="flex size-12 cursor-pointer list-none items-center justify-center rounded-xl border border-brand-100 [&::-webkit-details-marker]:hidden"
        aria-label="Abrir menú"
      >
        <IconMenu className="size-6" />
      </summary>
      <nav
        aria-label="Móvil"
        className="absolute right-0 mt-2 flex w-64 flex-col rounded-2xl border border-brand-100 bg-white p-2 shadow-[0_12px_40px_-12px_rgba(23,34,79,0.25)]"
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => ref.current?.removeAttribute("open")}
            className="rounded-xl px-4 py-3 font-medium hover:bg-brand-50"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </details>
  );
}
