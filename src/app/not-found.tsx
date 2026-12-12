import Link from "next/link";
import { ExpancubeSymbol } from "@/components/brand/logo";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-brand-50 px-6 py-24 text-center">
      <ExpancubeSymbol className="size-16" />
      <h1 className="text-4xl">Esta página no existe</h1>
      <p className="max-w-md text-lg text-ink-soft">
        Puede que el enlace esté mal o que la hayamos movido. Lo que buscas
        seguramente está en la página principal.
      </p>
      <Link href="/" className="btn btn-primary">
        Volver al inicio
      </Link>
    </main>
  );
}
