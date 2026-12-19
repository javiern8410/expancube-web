import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { MobileMenu } from "./mobile-menu";

const nav = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#ejemplos", label: "Ejemplos" },
  { href: "/#calculadora", label: "Calculadora" },
  { href: "/#como-trabajamos", label: "Cómo trabajamos" },
  { href: "/#preguntas", label: "Preguntas" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-100/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" aria-label="Expancube, inicio">
          <Logo />
        </Link>
        <nav
          aria-label="Principal"
          className="hidden items-center gap-5 lg:flex xl:gap-8"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap font-medium text-ink-soft transition-colors hover:text-brand-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/#contacto"
            className="btn btn-primary hidden whitespace-nowrap sm:inline-flex"
          >
            Pedir diagnóstico gratis
          </Link>
          <MobileMenu
            items={[...nav, { href: "/#contacto", label: "Contacto" }]}
          />
        </div>
      </div>
    </header>
  );
}
