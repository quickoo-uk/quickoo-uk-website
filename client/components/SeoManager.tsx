import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { CITY_ATTRACTIONS } from "@/lib/constants";
import { getCarTypeById } from "@shared/fleet";

// Per-page <title>, meta description and canonical URL.
// A page can still override these with its own <Helmet> (the deepest one wins).

const SITE_URL = "https://www.quickoo.co.uk";

type Seo = { title: string; description: string };

const DEFAULT_SEO: Seo = {
  title: "Luxury Chauffeur Service London | Quickoo",
  description:
    "Professional chauffeur service across London and the UK: airport transfers, corporate travel, events and city tours with licensed, DBS-checked chauffeurs.",
};

const PAGE_SEO: Record<string, Seo> = {
  "/": DEFAULT_SEO,
  "/services/airport-transfers": {
    title: "Heathrow & London Airport Chauffeur Transfers | Quickoo",
    description:
      "Chauffeur transfers to and from Heathrow, Gatwick, Stansted, Luton and London City, with flight monitoring, meet and greet and luggage assistance.",
  },
  "/services/corporate-travel": {
    title: "Corporate Chauffeur Service London | Quickoo",
    description:
      "Punctual, discreet corporate chauffeur service in London for executives, roadshows, client meetings and business travel across the UK.",
  },
  "/services/special-events": {
    title: "Event Chauffeur Hire London | Quickoo",
    description:
      "Chauffeur hire for galas, sporting events, concerts and private functions in London, with coordinated arrivals and departures.",
  },
  "/services/city-tours": {
    title: "Private Chauffeur City Tours of London | Quickoo",
    description:
      "See London's landmarks on a private chauffeur-driven tour planned around your interests, from Big Ben to Tower Bridge.",
  },
  "/services/private-jet-chauffeur": {
    title: "Private Jet & FBO Chauffeur Transfers London | Quickoo",
    description:
      "Chauffeur transfers to and from London's private jet terminals and FBOs, including Farnborough, Biggin Hill, Luton and Stansted.",
  },
  "/services/london-cruise-transfer": {
    title: "Southampton & Dover Cruise Port Transfers | Quickoo",
    description:
      "Chauffeur transfers between London and the Southampton and Dover cruise terminals, with room for your luggage.",
  },
  "/contact": {
    title: "Contact Quickoo | 24/7 Chauffeur Bookings",
    description:
      "Contact Quickoo to book a chauffeur or ask a question, by phone, WhatsApp or email.",
  },
  "/faq": {
    title: "Chauffeur Service FAQs | Quickoo",
    description:
      "Answers to common questions about booking a Quickoo chauffeur: airport pickups, waiting time, vehicles, payments and more.",
  },
  "/why-choose/safety-first": {
    title: "Safety First | Quickoo",
    description:
      "How Quickoo keeps every journey safe: licensed, DBS-checked chauffeurs and vehicles with valid MOT and private hire licensing.",
  },
  "/why-choose/transparent-pricing": {
    title: "Transparent Pricing | Quickoo",
    description:
      "Clear chauffeur pricing from Quickoo, with your fare confirmed before you book.",
  },
  "/why-choose/luxury-fleet": {
    title: "Our Luxury Fleet | Quickoo",
    description:
      "Explore Quickoo's chauffeur fleet: executive saloons, first-class saloons, luxury MPVs and premium SUVs, all professionally maintained.",
  },
  "/why-choose/elite-chauffeurs": {
    title: "Our Chauffeurs | Quickoo",
    description:
      "Every Quickoo chauffeur is carefully selected, licensed and background-checked, and trained to deliver professional, discreet service.",
  },
  "/get-quotes": {
    title: "Get a Chauffeur Quote | Quickoo",
    description:
      "Get an instant quote for your chauffeur journey in London or anywhere in the UK, and choose the vehicle that suits you.",
  },
  "/book-fleet": {
    title: "Book a Chauffeur | Quickoo",
    description: "Book your Quickoo chauffeur online: choose your journey, vehicle and time.",
  },
  "/book-now": {
    title: "Book Now | Quickoo",
    description: "Book your Quickoo chauffeur online in a few steps.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Quickoo",
    description: "How Quickoo Private Limited collects, uses and protects your personal data.",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions | Quickoo",
    description: "The terms and conditions that apply to bookings with Quickoo Private Limited.",
  },
};

const resolveSeo = (pathname: string): Seo => {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (PAGE_SEO[path]) return PAGE_SEO[path];

  const tour = path.match(/^\/services\/city-tours\/([^/]+)$/);
  if (tour) {
    const attraction = CITY_ATTRACTIONS.find((a) => a.id === tour[1]);
    if (attraction) {
      return {
        title: `Chauffeur Tour to ${attraction.name} | Quickoo`,
        description: `Visit ${attraction.name} with a private Quickoo chauffeur, on a route planned around your schedule.`,
      };
    }
  }

  const fleet = path.match(/^\/fleet\/([^/]+)$/);
  if (fleet) {
    const carType = getCarTypeById(fleet[1]);
    if (carType) {
      return {
        title: `${carType.name} Chauffeur Hire | Quickoo`,
        description: `Chauffeur-driven ${carType.name.toLowerCase()} from Quickoo, for airport transfers, business travel and events across London and the UK.`,
      };
    }
  }

  return DEFAULT_SEO;
};

export const SeoManager = () => {
  const { pathname } = useLocation();
  const seo = resolveSeo(pathname);
  const canonicalPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";

  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta property="og:url" content={`${SITE_URL}${canonicalPath}`} />
      <link rel="canonical" href={`${SITE_URL}${canonicalPath}`} />
    </Helmet>
  );
};
