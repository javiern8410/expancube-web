import { Footer } from "@/components/landing/footer";
import { Header } from "@/components/landing/header";
import { MobileCta } from "@/components/landing/mobile-cta";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
      >
        Saltar al contenido
      </a>
      <Header />
      <div className="flex-1 pb-20 sm:pb-0">{children}</div>
      <Footer />
      <MobileCta />
    </>
  );
}
