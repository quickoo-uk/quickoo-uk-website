// Content for the keyword landing pages (client/pages/SeoLandingPage.tsx).
// Each page targets one search phrase customers use to book a chauffeur.
// Keep every fact true: prices are the public rates (plus VAT), and anything
// not fixed (Gatwick/Stansted/Luton, long distance) is "quote on request".

export type LandingFaq = { q: string; a: string };
export type LandingSection = { heading: string; paragraphs: string[]; bullets?: string[] };
export type LandingPriceRow = { journey: string; eClass: string; sClass: string };

export type SeoLandingPage = {
  path: string;
  seoTitle: string;
  seoDescription: string;
  chip: string;
  h1: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  highlights: string[];
  priceTitle: string;
  priceNote: string;
  prices: LandingPriceRow[];
  sections: LandingSection[];
  faqs: LandingFaq[];
  related: { label: string; href: string }[];
};

const HOURLY_ROW: LandingPriceRow = {
  journey: "Hourly chauffeur hire (3-hour minimum)",
  eClass: "£49 per hour",
  sClass: "£65 per hour",
};

const CENTRAL_LONDON_ROW: LandingPriceRow = {
  journey: "Heathrow or London City to or from Central London",
  eClass: "From £89.50",
  sClass: "From £149.50",
};

export const SEO_LANDING_PAGES: SeoLandingPage[] = [
  {
    path: "/heathrow-chauffeur-service",
    seoTitle: "Heathrow Chauffeur Service | Based at Heathrow | Quickoo",
    seoDescription:
      "Heathrow chauffeur service from our base at 450 Bath Road, minutes from every terminal. Meet and greet, flight monitoring, E-Class from £89.50 + VAT.",
    chip: "Heathrow chauffeur service",
    h1: "Heathrow Chauffeur Service, Based Minutes From the Terminals",
    intro:
      "Quickoo is a Heathrow chauffeur company. Our base is at 450 Bath Road, Longford, on the edge of the airport, so your chauffeur is never far away when your flight lands or your plans change. We meet you in arrivals, help with your luggage and drive you door to door in a Mercedes, 24 hours a day.",
    heroImage: "/services/airport-transfer-chauffeur-portrait.jpg",
    heroImageAlt: "Quickoo chauffeur waiting for a passenger at Heathrow Airport",
    highlights: [
      "Based at Heathrow: 450 Bath Road, UB7 0EB",
      "All terminals: T2, T3, T4 and T5",
      "Flight monitoring and meet and greet",
      "TfL licensed operator, DBS-checked chauffeurs",
    ],
    priceTitle: "Heathrow chauffeur prices",
    priceNote:
      "All prices are plus VAT. Other routes, Gatwick, Stansted, Luton and long-distance journeys are quoted on request: call, WhatsApp or use the online quote.",
    prices: [CENTRAL_LONDON_ROW, HOURLY_ROW],
    sections: [
      {
        heading: "Why book a Heathrow-based chauffeur",
        paragraphs: [
          "Most London chauffeur companies send a car out from the city, which means an early start for the driver and more risk of delay on the M4. Quickoo works the other way round. We are based right next to Heathrow, so airport pickups are our everyday work, not a long trip out of town.",
          "That matters most when something changes: a flight lands early, a connection is missed or a meeting runs late. Being close to the terminals lets us adjust quickly and keep your chauffeur on time.",
        ],
      },
      {
        heading: "What is included with every Heathrow pickup",
        paragraphs: ["Every Heathrow transfer is a private, pre-booked journey with a professional chauffeur."],
        bullets: [
          "Flight monitoring, so your chauffeur follows your real landing time",
          "Meet and greet in the arrivals hall, with your name on a sign",
          "Help with luggage to and from the car",
          "A fixed price agreed before you travel, with no surge pricing",
          "Clean, late-model Mercedes E-Class, S-Class and V-Class vehicles",
          "24/7 booking and support by phone, WhatsApp and email",
        ],
      },
      {
        heading: "Heathrow transfers for business and private travel",
        paragraphs: [
          "Business travellers use our Heathrow chauffeur service for airport runs, roadshows and meetings across London, often booked by the hour so the car waits between stops. Families and private guests book us for a calm start or end to a long-haul trip, with plenty of room for luggage.",
          "For groups, the Mercedes V-Class carries up to 7 passengers with luggage, and larger groups can travel by Sprinter or minibus. Range Rover, Maybach and Rolls-Royce are available on request.",
        ],
      },
      {
        heading: "Where we drive from Heathrow",
        paragraphs: [
          "We cover Central London, the City and Canary Wharf, West London, Windsor, Reading and the Thames Valley, plus transfers between Heathrow and the other London airports, cruise ports and anywhere in the UK.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much is a chauffeur from Heathrow to Central London?",
        a: "A Heathrow to Central London chauffeur transfer starts from £89.50 plus VAT in a Mercedes E-Class and from £149.50 plus VAT in a Mercedes S-Class. You get a fixed price when you book.",
      },
      {
        q: "Where will my chauffeur meet me at Heathrow?",
        a: "Your chauffeur meets you in the arrivals hall of your terminal with a name sign, then walks you to the car and helps with your luggage.",
      },
      {
        q: "What happens if my flight is delayed?",
        a: "We monitor your flight, so your chauffeur plans around the actual landing time rather than the time on your booking.",
      },
      {
        q: "Is Quickoo licensed?",
        a: "Yes. Quickoo Private Limited is a TfL licensed private hire operator (licence 11668), and our chauffeurs are licensed and DBS-checked.",
      },
      {
        q: "Can I book a Heathrow chauffeur at short notice?",
        a: "Often yes, because we are based at Heathrow. Call +44 20 3576 1617 or WhatsApp +44 7787 368748 and we will confirm availability straight away.",
      },
    ],
    related: [
      { label: "Airport chauffeur service London", href: "/airport-chauffeur-service-london" },
      { label: "Hourly chauffeur hire", href: "/hourly-chauffeur-hire-london" },
      { label: "Best way from Heathrow to London", href: "/blog/best-way-to-travel-from-heathrow-to-london" },
      { label: "Private jet and FBO transfers", href: "/services/private-jet-chauffeur" },
      { label: "Windsor & Ascot chauffeur", href: "/windsor-ascot-chauffeur" },
    ],
  },
  {
    path: "/airport-chauffeur-service-london",
    seoTitle: "Airport Chauffeur Service London | All 5 Airports | Quickoo",
    seoDescription:
      "Airport chauffeur service for Heathrow, Gatwick, London City, Stansted and Luton. Meet and greet, flight tracking, fixed prices. E-Class from £89.50 + VAT.",
    chip: "Airport chauffeur service London",
    h1: "Airport Chauffeur Service for All London Airports",
    intro:
      "Quickoo provides private chauffeur transfers to and from Heathrow, Gatwick, London City, Stansted and Luton. Your chauffeur tracks your flight, meets you in arrivals and drives you door to door in a Mercedes, at a fixed price agreed before you travel.",
    heroImage: "/services/airport-transfer-hero.jpg",
    heroImageAlt: "Black Mercedes chauffeur car at a London airport terminal",
    highlights: [
      "Heathrow, Gatwick, London City, Stansted, Luton",
      "Flight tracking and meet and greet",
      "Fixed prices, no surge pricing",
      "24/7, based at Heathrow",
    ],
    priceTitle: "Airport chauffeur prices",
    priceNote:
      "All prices are plus VAT. Gatwick, Stansted and Luton transfers, and routes outside Central London, are quoted on request so the price matches your exact journey.",
    prices: [
      CENTRAL_LONDON_ROW,
      { journey: "Gatwick, Stansted or Luton to or from London", eClass: "Quote on request", sClass: "Quote on request" },
      HOURLY_ROW,
    ],
    sections: [
      {
        heading: "One chauffeur company for every London airport",
        paragraphs: [
          "London has five main airports and they are far apart. Booking one chauffeur company for all of them keeps your travel simple: the same booking process, the same standard of car and chauffeur, and one point of contact 24 hours a day.",
          "Our base is at Heathrow, and we run transfers to every London airport every day, including airport-to-airport connections.",
        ],
      },
      {
        heading: "How an airport chauffeur transfer works",
        paragraphs: [],
        bullets: [
          "Book online, by phone or on WhatsApp and get a fixed price",
          "Share your flight number: we track it and adjust to the real landing time",
          "Your chauffeur meets you in arrivals with a name sign",
          "Help with luggage, then a private, direct drive to your address",
          "For departures, we collect you at home, the office or your hotel and drop you at the terminal",
        ],
      },
      {
        heading: "Choose the right car",
        paragraphs: [
          "The Mercedes E-Class suits up to 3 passengers with luggage, and the S-Class adds first-class comfort for executives and VIP guests. The V-Class carries up to 7 passengers with luggage, and Sprinter and minibus options cover larger groups. Range Rover, Maybach and Rolls-Royce are available on request.",
        ],
      },
      {
        heading: "Private jet terminals and cruise ports",
        paragraphs: [
          "As well as the main terminals, we drive to private jet terminals and FBOs such as Farnborough, Biggin Hill, Luton and Stansted, and to the Southampton and Dover cruise terminals.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which London airports do you cover?",
        a: "Heathrow, Gatwick, London City, Stansted and Luton, plus private jet terminals and FBOs, and airport-to-airport transfers.",
      },
      {
        q: "How much is an airport chauffeur in London?",
        a: "Heathrow or London City to or from Central London starts from £89.50 plus VAT in a Mercedes E-Class and £149.50 plus VAT in an S-Class. Gatwick, Stansted and Luton are quoted on request.",
      },
      {
        q: "Do you track flights?",
        a: "Yes. Every airport pickup includes flight tracking, so your chauffeur follows your real arrival time.",
      },
      {
        q: "Can you transfer between two London airports?",
        a: "Yes. We regularly drive between Heathrow, Gatwick, London City, Stansted and Luton for connecting flights.",
      },
      {
        q: "Is the price fixed?",
        a: "Yes. You get a fixed price when you book, with no surge pricing.",
      },
    ],
    related: [
      { label: "Heathrow chauffeur service", href: "/heathrow-chauffeur-service" },
      { label: "Airport transfer costs in London", href: "/blog/airport-transfer-cost-london" },
      { label: "Executive car service London", href: "/executive-car-service-london" },
      { label: "Cruise port transfers", href: "/services/london-cruise-transfer" },
    ],
  },
  {
    path: "/hourly-chauffeur-hire-london",
    seoTitle: "Hourly Chauffeur Hire London | E-Class £49/h | Quickoo",
    seoDescription:
      "Hire a chauffeur by the hour in London: Mercedes E-Class £49/h, S-Class £65/h, 3-hour minimum, plus VAT. For meetings, roadshows, shopping and events.",
    chip: "Hourly chauffeur hire London",
    h1: "Hourly Chauffeur Hire in London",
    intro:
      "Book a chauffeur and car by the hour and keep them with you for the day. Your chauffeur waits between stops, so you can go from meeting to meeting, shop or attend an event without looking for taxis or parking. Mercedes E-Class from £49 per hour and S-Class from £65 per hour, with a 3-hour minimum, plus VAT.",
    heroImage: "/home/s-class-2026-hero-right.png",
    heroImageAlt: "Mercedes S-Class chauffeur car available for hourly hire in London",
    highlights: [
      "E-Class £49 per hour, S-Class £65 per hour",
      "3-hour minimum, plus VAT",
      "Chauffeur waits between stops",
      "Change your plans on the day",
    ],
    priceTitle: "Hourly hire prices",
    priceNote:
      "All prices are plus VAT, with a 3-hour minimum booking. Full-day hire and V-Class, Range Rover or larger vehicles are quoted on request.",
    prices: [HOURLY_ROW],
    sections: [
      {
        heading: "When hourly chauffeur hire makes sense",
        paragraphs: [
          "Hourly hire is the best choice when your day has several stops or the timing may change. Instead of booking separate journeys, you keep one car and one chauffeur for as long as you need.",
        ],
        bullets: [
          "Business meetings and roadshows across London",
          "Client and VIP hosting",
          "Shopping in Mayfair, Knightsbridge or Bond Street",
          "Theatre, dinners, galas and sporting events",
          "Property viewings and site visits",
          "Sightseeing tours of London",
        ],
      },
      {
        heading: "How hourly hire works",
        paragraphs: [
          "Tell us your start time, pickup address and a rough plan for the day. Your chauffeur arrives early, then follows your schedule. If a meeting runs long or you want to add a stop, just tell your chauffeur.",
        ],
      },
      {
        heading: "E-Class or S-Class?",
        paragraphs: [
          "The Mercedes E-Class is a comfortable executive saloon, ideal for business days at £49 per hour. The Mercedes S-Class is first class, with more space and a quieter ride, at £65 per hour. For groups, the V-Class carries up to 7 passengers. Range Rover, Maybach and Rolls-Royce are available on request.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does it cost to hire a chauffeur by the hour in London?",
        a: "A Mercedes E-Class is £49 per hour and a Mercedes S-Class is £65 per hour, with a 3-hour minimum, plus VAT.",
      },
      {
        q: "What is the minimum booking?",
        a: "The minimum hourly booking is 3 hours.",
      },
      {
        q: "Will the chauffeur wait for me between stops?",
        a: "Yes. With hourly hire the chauffeur and car stay with you between stops for the whole booking.",
      },
      {
        q: "Can I extend the booking on the day?",
        a: "Usually yes, subject to the chauffeur's next booking. Just tell your chauffeur or call us.",
      },
      {
        q: "Can hourly hire start at Heathrow?",
        a: "Yes. Many clients start with an airport pickup and keep the car for meetings in London. We are based at Heathrow.",
      },
    ],
    related: [
      { label: "Executive car service London", href: "/executive-car-service-london" },
      { label: "Heathrow chauffeur service", href: "/heathrow-chauffeur-service" },
      { label: "Event chauffeur hire", href: "/services/special-events" },
      { label: "Private London city tours", href: "/services/city-tours" },
    ],
  },
  {
    path: "/executive-car-service-london",
    seoTitle: "Executive Car Service London | Corporate Accounts | Quickoo",
    seoDescription:
      "Executive car service in London for companies: airport transfers, roadshows and client travel. Corporate accounts, one point of contact and 24/7 support.",
    chip: "Executive car service London",
    h1: "Executive Car Service and Corporate Accounts in London",
    intro:
      "Quickoo looks after business travel for companies, assistants and travel managers: airport transfers, roadshows, client pickups and staff travel across London and the UK. One point of contact, professional chauffeurs and late-model Mercedes vehicles, 24 hours a day.",
    heroImage: "/home/Corporate Travel.png",
    heroImageAlt: "Executive passenger travelling in a Quickoo chauffeur car in London",
    highlights: [
      "Corporate accounts for companies",
      "Airport, roadshow and client travel",
      "One contact, 24/7",
      "TfL licensed operator (11668)",
    ],
    priceTitle: "Executive car service prices",
    priceNote:
      "All prices are plus VAT. Corporate account rates for regular travel are agreed with each company: contact us for a proposal.",
    prices: [CENTRAL_LONDON_ROW, HOURLY_ROW],
    sections: [
      {
        heading: "Built for business travel",
        paragraphs: [
          "Executives need to arrive on time, prepared and undisturbed. Our chauffeurs are licensed, DBS-checked and trained to be punctual and discreet, and every journey is in a clean, late-model Mercedes E-Class, S-Class or V-Class.",
        ],
        bullets: [
          "Airport transfers for staff and visiting clients",
          "Roadshows and multi-stop meeting days, booked by the hour",
          "Board meetings, conferences and corporate events",
          "Group transfers by V-Class, Sprinter or minibus",
          "Long-distance business journeys across the UK",
        ],
      },
      {
        heading: "Corporate accounts",
        paragraphs: [
          "A corporate account makes booking simple for assistants and travel managers. You get one point of contact, booking by email, phone or WhatsApp, and clear records of every journey. Billing and invoicing are agreed with each account.",
          "Tell us how your company travels and we will put together a proposal that fits.",
        ],
      },
      {
        heading: "Why companies choose Quickoo",
        paragraphs: [
          "We are based at Heathrow, so airport work is what we do every day. We run 24/7, which suits early flights, late arrivals and international teams. And you always deal with the same team, who know your travellers and their preferences.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you offer corporate accounts?",
        a: "Yes. Companies can open a corporate account with one point of contact and billing agreed with each company. Email info@quickoo.co.uk or call +44 20 3576 1617.",
      },
      {
        q: "Which vehicles do you use for executive travel?",
        a: "Mercedes E-Class and S-Class saloons and the Mercedes V-Class, with Range Rover, Maybach and Rolls-Royce available on request.",
      },
      {
        q: "Can you handle roadshows with several stops?",
        a: "Yes. Book hourly hire (E-Class £49/h, S-Class £65/h, 3-hour minimum, plus VAT) and the chauffeur stays with you all day.",
      },
      {
        q: "Are your chauffeurs vetted?",
        a: "Yes. Quickoo is a TfL licensed private hire operator (licence 11668), and our chauffeurs are licensed and DBS-checked.",
      },
      {
        q: "Do you work outside London?",
        a: "Yes. We cover all London airports and drive anywhere in the UK for business travel.",
      },
    ],
    related: [
      { label: "Corporate chauffeur service", href: "/services/corporate-travel" },
      { label: "Hourly chauffeur hire", href: "/hourly-chauffeur-hire-london" },
      { label: "Airport chauffeur service London", href: "/airport-chauffeur-service-london" },
      { label: "DBS checks for chauffeurs explained", href: "/blog/chauffeur-dbs-checks-explained-private-hire-drivers" },
    ],
  },
  {
    path: "/windsor-ascot-chauffeur",
    seoTitle: "Windsor & Ascot Chauffeur | Minutes From Heathrow | Quickoo",
    seoDescription:
      "Chauffeur service for Windsor and Ascot from our Heathrow base: airport transfers, days out, race days and hourly hire. E-Class £49/h, S-Class £65/h + VAT.",
    chip: "Windsor & Ascot chauffeur",
    h1: "Windsor and Ascot Chauffeur Service",
    intro:
      "Windsor and Ascot are two of the closest destinations to our base at Heathrow. Quickoo drives guests between Heathrow and Windsor or Ascot, between hotels and London, and for full days out with the chauffeur waiting at each stop. Every journey is private, in a Mercedes, with a TfL licensed, DBS-checked chauffeur.",
    heroImage: "/blog-images/windsor-castle-long-walk.jpg",
    heroImageAlt: "The Long Walk leading to Windsor Castle",
    highlights: [
      "Windsor is about 8 to 10 miles from Heathrow",
      "Airport transfers, days out and race days",
      "E-Class £49/h, S-Class £65/h, 3-hour minimum",
      "24/7, based at 450 Bath Road, UB7 0EB",
    ],
    priceTitle: "Windsor and Ascot chauffeur prices",
    priceNote:
      "All prices are plus VAT, with a 3-hour minimum for hourly hire. Single transfers between Heathrow, Windsor, Ascot and London are quoted on request with your exact addresses.",
    prices: [
      HOURLY_ROW,
      { journey: "Heathrow to or from Windsor or Ascot (single transfer)", eClass: "Quote on request", sClass: "Quote on request" },
    ],
    sections: [
      {
        heading: "Your Heathrow neighbours: Windsor and Ascot",
        paragraphs: [
          "Windsor is roughly 8 to 10 miles west of Heathrow, and by road the drive usually takes around 20 to 30 minutes, depending on the terminal, the time of day and traffic on the M4, M25 and local roads. Ascot is a little further on. Because our cars start from Heathrow rather than Central London, these are short, everyday journeys for us.",
          "There is no direct train from Heathrow to Windsor or Ascot, so with luggage, children or a tight schedule a pre-booked chauffeur is the simplest way to travel.",
        ],
      },
      {
        heading: "Popular Windsor and Ascot journeys",
        paragraphs: [],
        bullets: [
          "Heathrow arrivals to hotels in Windsor, Ascot and the Thames Valley",
          "Days out to Windsor Castle, the town and Windsor Great Park",
          "Race days at Ascot Racecourse, with the car waiting for your return",
          "Business meetings in Windsor, Slough, Maidenhead and Reading",
          "Windsor or Ascot to Central London for dinners, shows and shopping",
          "Hotel to Heathrow departures, timed around your flight",
        ],
      },
      {
        heading: "Hourly hire for a day out",
        paragraphs: [
          "If your plan includes several stops, hourly hire is usually easier than separate transfers. You keep the same car and chauffeur for the day: for example a Heathrow pickup, a visit to Windsor Castle, lunch in town and then a drive on to London or your hotel. The Mercedes E-Class is £49 per hour and the S-Class is £65 per hour, with a 3-hour minimum, plus VAT.",
        ],
      },
      {
        heading: "Cars for every group",
        paragraphs: [
          "The Mercedes E-Class suits up to 3 passengers with luggage, and the S-Class adds first-class comfort. The Mercedes V-Class carries up to 7 passengers, and Sprinter and minibus options cover larger groups. Range Rover, Maybach and Rolls-Royce are available on request.",
        ],
      },
    ],
    faqs: [
      {
        q: "How far is Windsor from Heathrow?",
        a: "Windsor is roughly 8 to 10 miles west of Heathrow. By road the journey usually takes around 20 to 30 minutes, depending on the terminal, time of day and traffic.",
      },
      {
        q: "How much is a chauffeur for a day in Windsor or Ascot?",
        a: "Hourly hire is £49 per hour in a Mercedes E-Class and £65 per hour in a Mercedes S-Class, with a 3-hour minimum, plus VAT. Single transfers are quoted on request.",
      },
      {
        q: "Can you drive us to Ascot races and wait?",
        a: "Yes. Book hourly hire and your chauffeur stays with the car for your return journey. Tell us your race day and timings early, as race days are busy.",
      },
      {
        q: "Do you pick up from Heathrow and go straight to Windsor?",
        a: "Yes. We track your flight, meet you in arrivals with a name sign, help with your luggage and drive you directly to your Windsor or Ascot address.",
      },
      {
        q: "Are you licensed?",
        a: "Yes. Quickoo Private Limited is a TfL licensed private hire operator (licence 11668), and our chauffeurs are licensed and DBS-checked.",
      },
    ],
    related: [
      { label: "Heathrow to Windsor by chauffeur", href: "/blog/heathrow-to-windsor-chauffeur" },
      { label: "Heathrow chauffeur service", href: "/heathrow-chauffeur-service" },
      { label: "Hourly chauffeur hire", href: "/hourly-chauffeur-hire-london" },
      { label: "Private jet chauffeur service", href: "/services/private-jet-chauffeur" },
    ],
  },
];

export const getSeoLandingPage = (path: string) =>
  SEO_LANDING_PAGES.find((page) => page.path === path);
