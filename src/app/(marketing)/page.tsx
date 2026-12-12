import { About } from "@/components/landing/about";
import { Contact } from "@/components/landing/contact";
import { Engagement } from "@/components/landing/engagement";
import { Examples } from "@/components/landing/examples";
import { Faq, faqs } from "@/components/landing/faq";
import { Guarantees } from "@/components/landing/guarantees";
import { Hero } from "@/components/landing/hero";
import { Pains } from "@/components/landing/pains";
import { Process } from "@/components/landing/process";
import { Services } from "@/components/landing/services";
import { site } from "@/config/site";

// Section order follows the buyer's questions: what is it, can I trust it, do I have
// this problem, what do you do, how, who are you, how much, doubts, how do I start.
export default function HomePage() {
  return (
    <main id="contenido">
      <Hero />
      <Guarantees />
      <Pains />
      <Services />
      <Examples />
      <Process />
      <About />
      <Engagement />
      <Faq />
      <Contact />
      <StructuredData />
    </main>
  );
}

function StructuredData() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: site.name,
      description: site.tagline,
      url: site.url,
      email: site.contact.email,
      areaServed: "ES",
      availableLanguage: "es",
      knowsAbout: [
        "Automatización de procesos",
        "Desarrollo de software a medida",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from our own constants
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
