import { Helmet } from "react-helmet";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { SectionChip } from "@/components/SectionChip";
import { getSeoLandingPage } from "@/data/seoLandingPages";
import NotFound from "./NotFound";

const SITE_URL = "https://www.quickoo.co.uk";
const PHONE_DISPLAY = "+44 20 3576 1617";
const PHONE_LINK = "tel:+442035761617";
const WHATSAPP_LINK = "https://wa.me/447787368748";

// Keyword landing pages (Heathrow chauffeur, airport chauffeur, hourly hire,
// executive car service). Content lives in client/data/seoLandingPages.ts.
// No window/document access: these pages are pre-rendered at build time.
export default function SeoLandingPage() {
  const { pathname } = useLocation();
  const page = getSeoLandingPage(pathname.replace(/\/+$/, ""));
  if (!page) return <NotFound />;

  const url = `${SITE_URL}${page.path}`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.chip,
    serviceType: "Chauffeur service",
    url,
    description: page.seoDescription,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: "London",
  };

  return (
    <div className="bg-gradient-to-b from-[#f9fff9] via-white to-white text-slate-900">
      <Helmet>
        <title>{page.seoTitle}</title>
        <meta name="description" content={page.seoDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={page.seoTitle} />
        <meta property="og:description" content={page.seoDescription} />
        <script type="application/ld+json">{JSON.stringify(serviceSchema).replace(/</g, "\\u003c")}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema).replace(/</g, "\\u003c")}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#dcebc9] bg-gradient-to-br from-[#0a1a02] via-[#1c3405] to-[#487307] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(212,255,89,0.22),transparent_34%)]" />
        <div className="section-container relative z-10 grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <SectionChip title={page.chip} className="border-white/20 bg-white/95" />
            <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">{page.h1}</h1>
            <p className="mt-6 text-base leading-8 text-white/80 sm:text-lg">{page.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/get-quotes" className="luxury-button-gold inline-flex items-center gap-2">
                Get a quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={PHONE_LINK}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white/70 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-[#0a1a02]"
              >
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_LINK}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white/70 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-[#0a1a02]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-[28px] border border-white/15 bg-white/5 shadow-2xl">
            <img
              src={page.heroImage}
              alt={page.heroImageAlt}
              className="h-full max-h-[440px] w-full object-cover"
              width={1200}
              height={800}
            />
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section-container -mt-8 relative z-10">
        <ul className="grid gap-3 rounded-[24px] border border-[#dcebc9] bg-white p-5 shadow-lg sm:grid-cols-2 lg:grid-cols-4">
          {page.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm font-semibold text-[#0a1a02]">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#487307]" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <div className="section-container grid gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_320px]">
        <main className="space-y-12">
          {/* Prices */}
          <section aria-labelledby="prices">
            <h2 id="prices" className="text-3xl font-bold text-[#0a1a02]">{page.priceTitle}</h2>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-[#dcebc9]">
              <table className="w-full min-w-[480px] text-left text-sm sm:text-base">
                <thead className="bg-[#f4fbe9] text-[#0a1a02]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Journey</th>
                    <th className="px-4 py-3 font-semibold">Mercedes E-Class</th>
                    <th className="px-4 py-3 font-semibold">Mercedes S-Class</th>
                  </tr>
                </thead>
                <tbody>
                  {page.prices.map((row) => (
                    <tr key={row.journey} className="border-t border-[#e6f0da]">
                      <td className="px-4 py-3">{row.journey}</td>
                      <td className="px-4 py-3 font-semibold text-[#355904]">{row.eClass}</td>
                      <td className="px-4 py-3 font-semibold text-[#355904]">{row.sClass}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-600">{page.priceNote}</p>
          </section>

          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-3xl font-bold text-[#0a1a02]">{section.heading}</h2>
              {section.paragraphs.map((text) => (
                <p key={text.slice(0, 40)} className="mt-4 leading-8 text-slate-700">{text}</p>
              ))}
              {section.bullets ? (
                <ul className="mt-4 space-y-2">
                  {section.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2 leading-7 text-slate-700">
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#487307]" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          {/* FAQs */}
          <section aria-labelledby="faqs">
            <h2 id="faqs" className="text-3xl font-bold text-[#0a1a02]">Frequently asked questions</h2>
            <div className="mt-5 space-y-4">
              {page.faqs.map((faq) => (
                <div key={faq.q} className="rounded-2xl border border-[#dcebc9] bg-white p-5">
                  <h3 className="text-lg font-semibold text-[#0a1a02]">{faq.q}</h3>
                  <p className="mt-2 leading-7 text-slate-700">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[24px] border border-[#dcebc9] bg-[#f4fbe9] p-6">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#487307]">Book your chauffeur</p>
            <p className="mt-3 text-xl font-bold text-[#0a1a02]">Available 24/7, based at Heathrow.</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">450 Bath Road, Longford, West Drayton UB7 0EB</p>
            <div className="mt-5 flex flex-col gap-3">
              <Link to="/get-quotes" className="luxury-button-gold inline-flex items-center justify-center gap-2">
                Get a quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={PHONE_LINK} className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#487307] px-6 py-3 font-semibold text-[#355904]">
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
              <a href={WHATSAPP_LINK} className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#487307] px-6 py-3 font-semibold text-[#355904]">
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </div>
          </div>
          <nav aria-label="Related pages" className="rounded-[24px] border border-[#dcebc9] bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#487307]">Related</p>
            <ul className="mt-4 space-y-3">
              {page.related.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="font-semibold text-[#355904] underline-offset-4 hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </div>
  );
}
