export const en = {
  dir: "ltr" as "ltr" | "rtl",
  seo: {
    title: "ECHO: Offline POS for Barbershops, Salons & Spas",
    description:
      "ECHO is a professional offline desktop POS for barbershops, beauty salons and spas worldwide. Sales, per-worker commissions, clients, stock and cash in one app.",
  },
  nav: {
    features: "Features",
    setups: "Setups",
    pricing: "Pricing",
    support: "Support",
    privacy: "Privacy",
    demo: "Book a demo",
    order: "Order ECHO",
    language: "Language",
  },
  hero: {
    title: "Offline POS for your counter.",
    sub: "Professional desktop POS for barbershops, salons and spas worldwide. Run checkout, per-worker commissions, clients, stock and cash without internet.",
    order: "Order ECHO",
    demo: "Book a demo",
    whatsapp: "WhatsApp",
    switchLabel: "Preview desktop edition",
    captionByVariant: {
      barberos: "BarberOS: dark & light themes, multi-currency checkout",
      salonos: "SalonOS: hair, colour, manicure & pedicure retail",
      spaos: "SpaOS: massage, facials, wellness & staff commissions",
    },
  },
  explorer: {
    title: "Inside the real desktop app.",
    sub: "Every screen below is captured directly from ECHO on Windows. Switch modules, themes, languages and editions.",
    tabs: {
      pos: "Point of Sale",
      dashboard: "Dashboard",
      staff: "Staff",
      clients: "Clients",
      financials: "Financials",
    },
    editionLabel: "Edition",
    themeLabel: "Theme",
    dark: "Dark",
    light: "Light",
    appLangLabel: "App preview",
    details: {
      pos: {
        title: "Fast counter checkout",
        body: "Ring up services and retail products in seconds, assign each line to its worker, apply discounts, sell gift cards and scan barcodes with USB or Bluetooth scanners.",
      },
      dashboard: {
        title: "Live shift numbers",
        body: "See money received, worker commissions earned, shop expenses, net profit and expected cash drawer balance in one reconciled view.",
      },
      staff: {
        title: "Per-worker commissions",
        body: "Track revenue, earned commissions, cash advances, payouts and vacation dates for every barber, stylist or practitioner.",
      },
      clients: {
        title: "Clients, loyalty & balances",
        body: "Keep client contact details, loyalty points, visit totals, debt balances and repayments, plus CSV and Excel export.",
      },
      financials: {
        title: "Cash sessions & reports",
        body: "Open and close cash registers cleanly, track drawer discrepancies, inspect historical daily ledgers and generate visual Z-reports.",
      },
    },
  },
  setups: {
    title: "One engine. Three editions.",
    sub: "ECHO ships as one neutral desktop application. Your offline activation key locks it to the terminology, seeded catalog and accent colour of your shop.",
    items: [
      {
        id: "barberos" as const,
        name: "BarberOS",
        audience: "For Barbershops",
        desc: "Gold accent, fast service and retail checkout, per-worker commissions, cash advances and end-of-day drawer control.",
      },
      {
        id: "salonos" as const,
        name: "SalonOS",
        audience: "For Hair, Beauty & Nail Salons",
        desc: "Rose accent, full catalog covering haircuts, styling, colouring, manicure and pedicure, retail stock and client loyalty.",
      },
      {
        id: "spaos" as const,
        name: "SpaOS",
        audience: "For Spas & Wellness Centers",
        desc: "Teal accent, massage and wellness catalogs, practitioner commission tracking, gift cards and session financial summaries.",
      },
    ],
    cta: "Order this edition",
  },
  reliability: {
    title: "Your data stays on your PC.",
    sub: "No cloud dependency, no monthly rent, no surprises when the connection drops.",
    points: [
      {
        title: "True offline database",
        body: "All sales, staff records, stock counts and cash sessions live in a local database directly on your Windows machine.",
      },
      {
        title: "Automatic start & close backups",
        body: "ECHO backs up its database automatically at every start and every close, keeping the latest 30 copies alongside manual Backup Now and CSV/Excel exports.",
      },
      {
        title: "Visual receipts on WhatsApp",
        body: "Generate crisp image receipts and End-of-Day Z-reports to share straight through WhatsApp Desktop or save locally, with zero printer setup needed.",
      },
      {
        title: "Role access & machine-bound keys",
        body: "Separate owner and cashier logins protect reports and settings, while offline signed keys bind licences cleanly to your counter computer.",
      },
    ],
  },
  global: {
    title: "Ready for shops worldwide.",
    sub: "Built for independent salons and multi-chair studios in any country, with local languages, local currency rules and remote onboarding.",
    languagesTitle: "Six desktop languages",
    languagesBody:
      "Switch the desktop app instantly between English, French, Arabic (full right-to-left), Spanish, Italian and Portuguese.",
    languages: ["English", "French", "Arabic", "Spanish", "Italian", "Portuguese"],
    currenciesTitle: "Any local currency",
    currenciesBody:
      "Configure your store currency and decimal precision once, from EUR, USD, GBP, CAD and CHF to DZD, MAD, TND, SAR or AED.",
    currencies: ["EUR", "USD", "GBP", "CAD", "CHF", "DZD", "MAD", "TND", "SAR", "AED"],
    deliveryTitle: "Global digital delivery & remote setup",
    deliveryBody:
      "Receive your installer package and offline activation key digitally anywhere in the world, with guided remote video onboarding. On-site USB setup is also available locally.",
  },
  pricing: {
    title: "Simple pricing. Own your till.",
    sub: "Local currency pricing for one counter PC with unlimited staff and zero per-seat fees.",
    editionLabel: "Software edition",
    barberSalonLabel: "BarberOS / SalonOS",
    spaLabel: "SpaOS",
    byMarket: {
      dz: {
        badge: "Founding-10: {live} clients live · {left} Founding spots remaining",
        plans: [
          {
            id: "dzSoftware" as const,
            name: "ECHO Software Only",
            period: "Founding-10 Lifetime · Standard {softwareStd}",
            desc: "100% offline Windows desktop POS (BarberOS, SalonOS or SpaOS) with unlimited staff/chairs, 6 languages, visual WhatsApp receipts & Z-reports, and 12 months updates & WhatsApp support.",
            note: "Founding-10 rate ({softwareFounding}) replaces standard pricing ({softwareStd}) for the first 10 shops ({left} spots left). Extra PC / 2nd station: 50% off (+{extraPcFounding} Founding). {zero}/month software rent forever.",
            cta: "Order Founding Software",
            highlights: [
              "{zero}/month forever after one-time installation",
              "Unlimited staff, barbers or chairs on 1 PC",
              "Accepts BaridiMob, CCP, or Cash on Installation",
              "Standard rate after Spot #10: {softwareStd} Lifetime",
            ],
          },
          {
            id: "dzSynced" as const,
            name: "Full Synced System",
            period: "Founding-10 Hero Offer ({syncedValue} value · Save {syncedSaving})",
            desc: "Pairs ECHO Software Only ({softwareFounding}), a Custom Reservation Website ({siteFounding}), and our Live Sync Engine between web bookings and your counter.",
            note: "Year 1 cloud sync & hosting free; {syncedRenewal}/year starting Year 2 (POS continues offline forever at {zero} if sync pauses). Split payment: {split} on install + {split} after 30 days. Founding software owners upgrade for +{upgradeDelta}. Custom booking sites ship now; direct live counter sync arrives with v2.0. Standard after Spot #10: {syncedStd}.",
            cta: "Order Full Synced System",
            highlights: [
              "50% split payment: {split} + {split} at 30 days",
              "POS + Custom Booking Site + Scheduled Sync",
              "Year 1 web hosting & cloud sync free ({syncedRenewal}/yr Yr 2+)",
              "Upgrade later from Software Only for +{upgradeDelta}",
            ],
          },
          {
            id: "dzSite" as const,
            name: "Reservation Site Only",
            period: "Standalone Booking Web · Year 1 incl.",
            desc: "Custom branded online booking website for your barbershop, salon or spa with subdomain and Year 1 hosting included free.",
            note: "After Year 1: {siteRenewal}/year hosting & domain maintenance. Standard pricing after Founding-10 Spot #10 is {siteStd}. Can be upgraded cleanly to the Full Synced System.",
            cta: "Order Booking Website",
            highlights: [
              "Tailored booking website for mobile & desktop clients",
              "Subdomain and Year 1 hosting included free",
              "Starting Year 2: {siteRenewal}/year hosting & domain",
              "Standard rate after Spot #10: {siteStd}",
            ],
          },
        ],
        specs: [
          {
            label: "Founding-10 offer",
            value:
              "{left} of 10 spots left ({live} clients live), then standard local rates ({softwareStd} / {syncedStd}).",
          },
          {
            label: "Founding-10 Split Payment",
            value:
              "50% on installation ({split}) + 50% after 30 days ({split}); temporary key unlocks permanent upon final payment.",
          },
          {
            label: "Existing Client Upgrade",
            value:
              "Founding Software Only ({softwareFounding}) upgrades to Full Synced for +{upgradeDelta} (capped at {syncedFounding}).",
          },
          {
            label: "Local Payments & Station #2",
            value:
              "BaridiMob, CCP, or Cash on Installation. Extra PC: 50% off (+{extraPcFounding} Founding / +{extraPcStd} Std).",
          },
          {
            label: "Turnkey Counter Hardware",
            value:
              "Optional +{hardwareMin} to {hardwareMax} counter setup with barcode scanner and on-site service menu onboarding.",
          },
          {
            label: "Windows requirements",
            value:
              "Windows 10/11 (64-bit), 4 GB RAM, 500 MB free space, 1280 × 672+ (1366 × 768+ recommended).",
          },
        ],
      },
      standard: {
        plans: [
          {
            id: "lifetime" as const,
            name: "Lifetime POS",
            period: "One-time purchase · v1.x",
            desc: "Permanent offline licence for 1 counter PC with unlimited staff/chairs, 6 desktop languages, visual WhatsApp receipts & Z-reports, and 12 months of v1.x updates & WhatsApp support.",
            noteBase: "After Year 1, ECHO v1.x keeps running at {zero}/month forever.",
            noteCare:
              "Optional Year 2+ Care: {care}/year (major v2.0+ upgrades & licence transfers).",
            noteExtraPc: "Extra PC: 50% off (+{extraPc}).",
            noteExtraPcGeneric: "Extra counter stations at 50% of the base licence.",
            cta: "Order Lifetime POS",
            highlights: [
              "{zero}/month software rent forever on your licensed PC",
              "Unlimited barbers, stylists or therapists ({zero}/chair)",
              "BarberOS & SalonOS: {barberSalon} · SpaOS: {spa}",
              "60-day 100% credit if upgrading from Monthly SaaS",
            ],
          },
          {
            id: "annual" as const,
            name: "Annual SaaS",
            period: "Per year · Save {savePct}%",
            desc: "Full offline desktop POS for 1 counter PC billed yearly for lower annual outlay with continuous updates, onboarding and direct support included.",
            note: "Includes BarberOS, SalonOS or SpaOS on 1 PC with unlimited staff/chairs. Second station at 50% of base licence; upgrade to Lifetime anytime.",
            cta: "Order Annual plan",
            highlights: [
              "Full offline desktop app for 1 counter PC",
              "Save {savePct}% compared to monthly billing",
              "All 6 languages, shop currency & 30 auto-backups",
              "WhatsApp & email support + video onboarding",
            ],
          },
          {
            id: "monthly" as const,
            name: "Monthly SaaS",
            period: "Per month · Software only",
            desc: "Low-friction monthly entry plan for 1 counter PC with unlimited staff and zero per-seat fees. Upgrade to Lifetime within 60 days with 100% credit.",
            monthlySyncedAddendum:
              "({monthlySynced}/mo if paired with a custom booking site & managed sync.)",
            note: "Both first 2 monthly payments count 100% toward the Lifetime price when upgrading within 60 days. Zero per-seat penalties.",
            cta: "Start Monthly plan",
            highlights: [
              "Full offline POS capability on 1 Windows PC",
              "Unlimited team members on one counter machine",
              "100% of first 2 months credited toward Lifetime (60d)",
              "Extra counter stations at 50% of base licence",
            ],
          },
          {
            id: "bundle" as const,
            name: "Custom Booking Web & Synced System",
            period: "One-time setup · POS + Site",
            descWithSite:
              "Tailored online booking website for your shop ({siteSetup} + {siteMonthly}/mo standalone), or the Full Synced System ({syncedRange} one-time, Year 1 cloud hosting included).",
            descSyncedOnly:
              "Full Synced Setup ({syncedRange} one-time) pairs your Lifetime POS with a custom branded online booking website for clients.",
            noteBase:
              "Custom booking sites ship now per shop; direct live counter sync arrives alongside v2.0, and your POS always stays offline forever at {zero}/month.",
            noteSyncHosting: "Optional Year 2+ cloud sync & web hosting: {syncHosting}/year.",
            noteMonthlySynced: "({monthlySynced}/mo monthly bundle).",
            cta: "Request Custom Bundle",
            highlights: [
              "Custom branded booking website on your domain",
              "Full Synced bundle pairs POS Lifetime + booking site",
              "Mobile-ready appointment & service menu design",
              "Offline POS operates independently if cloud sync pauses",
            ],
          },
        ],
        specs: {
          seats: {
            label: "Zero per-seat fees",
            value: "Unlimited staff, chairs or therapists on 1 counter PC ({zero} per seat).",
          },
          extraPcExact: {
            label: "2nd counter PC (50% off)",
            value: "Extra station licence at 50% of base licence (+{extraPc} on Lifetime).",
          },
          extraPcGeneric: {
            label: "2nd counter PC (50% off)",
            value: "Additional counter station licences are 50% off the base licence.",
          },
          upgradeCredit: {
            label: "60-day upgrade credit",
            value:
              "Upgrade Monthly to Lifetime within 60 days and credit 100% of your first 2 months.",
          },
          careExact: {
            label: "Year 2+ Care (optional)",
            value:
              "{care}/year covers major v2.0+ releases & key transfers; v1.x runs free forever.",
          },
          careFallback: {
            label: "Year 1 updates & support",
            value:
              "12 months of v1.x updates & WhatsApp support included; v1.x continues indefinitely.",
          },
          syncExact: {
            label: "Year 2+ Sync & Hosting",
            value: "{syncHosting}/year keeps cloud booking sync & web hosting active after Year 1.",
          },
          syncFallback: {
            label: "Offline POS independence",
            value:
              "Your Windows counter runs 100% offline anytime; custom sync & hosting options available on request.",
          },
          windows: {
            label: "Windows requirements",
            value:
              "Windows 10/11 (64-bit), 4 GB RAM, 500 MB free space, 1280 × 672+ (USB/BT scanner ready).",
          },
        },
      },
    },
    termsTitle: "Commercial Terms & Hardware Specs",
  },
  finalCta: {
    title: "Put ECHO on your counter.",
    sub: "Book a live walkthrough of your edition or request a licence quote for your shop.",
    whatsapp: "Chat on WhatsApp",
    whatsappMessage: "Hello, I would like to know more about ECHO.",
    emailSubject: "ECHO Inquiry",
  },
  theme: {
    dark: "Toggle dark or light theme",
  },
  support: {
    title: "Support",
    description:
      "ECHO support: installation, offline activation, backups, multi-currency, WhatsApp visual receipts, PC transfer and contact form.",
    lede: "Answers for installing, backing up and running ECHO on your counter.",
    faqTitle: "Common questions",
    faq: [
      {
        q: "How is ECHO delivered and installed?",
        a: "We deliver ECHO digitally worldwide (or on USB locally). Copy the ECHO folder to C:\\ECHO, place a shortcut to ECHO.exe on your desktop and open it. We also guide you through setup on a live video call.",
      },
      {
        q: "What are the Windows system requirements?",
        a: "ECHO runs on Windows 10 or Windows 11 (64-bit) with at least 4 GB of RAM, 500 MB of free disk space and a display of 1366 × 768 or larger (minimum window size 1280 × 672).",
      },
      {
        q: "How does offline activation work?",
        a: "On first launch, enter the activation key sent for your machine ID and confirm your shop edition (BarberOS, SalonOS or SpaOS). No internet connection is required during activation or daily use.",
      },
      {
        q: "How do backups and exports work?",
        a: "ECHO automatically copies its database at every startup and every close into the backups folder beside ECHO.exe, keeping the newest 30 copies. You can also trigger Backup Now in Settings or export CSV and Excel (.xlsx) reports to a USB drive or external folder.",
      },
      {
        q: "Does ECHO need a thermal receipt printer or cash drawer hardware?",
        a: "No. ECHO generates visual receipt and End-of-Day Z-report images that you can save locally or send directly to clients via WhatsApp Desktop. USB and Bluetooth keyboard-wedge barcode scanners are supported out of the box.",
      },
      {
        q: "What happens if I change my counter computer?",
        a: "Copy your ECHO program folder (which holds your database and backups folder) to the new PC, launch ECHO to copy the new machine ID, and send it to Support. We issue a replacement key for the same edition at no extra charge.",
      },
      {
        q: "Which currencies and languages are supported?",
        a: "The desktop interface supports English, French, Arabic (RTL), Spanish, Italian and Portuguese. You can configure your shop currency symbol and decimal format once in Settings for all POS screens, receipts and Z-reports.",
      },
      {
        q: "How do pricing and local currency work?",
        a: "Pricing is automatically displayed in your local currency for your region. Contact us on WhatsApp or at contact@echosoft.online for multi-station licensing or custom setup quotes.",
      },
    ],
    formTitle: "Ask support",
    formSub:
      "Send us a message here, email contact@echosoft.online, or chat via WhatsApp. We reply in English, French or Arabic.",
    name: "Your name",
    email: "Email address",
    phone: "Phone number (optional)",
    message: "Your message",
    messageHint:
      "Include your ECHO version and machine ID (Help > About) if asking about an active install.",
    submit: "Send to support",
    successTitle: "Message received.",
    successBody: "We will reply by email or phone shortly.",
  },
  privacy: {
    supportLink: "Open support form",
    whatsapp: "Write on WhatsApp",
    title: "Privacy",
    description:
      "What echosoft.online collects through its forms, why it is collected, how it is processed and your rights.",
    lede: "Plain details on what this website collects, where it goes and how to manage your data.",
    updated: "Last updated: 18 December 2026",
    sections: [
      {
        title: "What our forms collect",
        paragraphs: [
          "Order requests: your shop name, email address, phone number and chosen edition (BarberOS, SalonOS or SpaOS).",
          "Demo requests: your email address and phone number.",
          "Support inquiries: your name, email address, optional phone number and message (plus your ECHO version and machine ID if you share them).",
          "We do not create user accounts or collect payment card numbers on this website.",
        ],
      },
      {
        title: "Purpose",
        paragraphs: [
          "We use your details solely to send licence quotes, schedule live demos and provide technical support. We never sell, rent or share your details for third-party advertising.",
        ],
      },
      {
        title: "Service providers & hosting",
        paragraphs: [
          "Form submissions are processed through Formspree (formspree.io, United States), which forwards your message to our team.",
          "If you contact us on WhatsApp, your conversation is handled by WhatsApp (Meta) under its own privacy terms.",
          "This website is hosted on Vercel, which retains brief technical access logs (such as IP addresses) to deliver pages reliably and block abuse.",
          "This site uses zero analytics trackers, zero ad pixels and zero third-party fonts or script CDNs.",
        ],
      },
      {
        title: "Browser storage",
        paragraphs: [
          "We store only an echo_lang cookie for your chosen language and a local storage entry (echo.theme) for dark or light mode. Local currency pricing is determined server-side from standard CDN region headers without tracking cookies or third-party trackers.",
        ],
      },
      {
        title: "Retention & your rights",
        paragraphs: [
          "Pre-sales inquiries are retained for at most 12 months after our last exchange. Customer licensing records are kept while your licence and support remain active and as required for accounting.",
          "Depending on your jurisdiction (including Algerian Law 18-07 and applicable international data protection rules), you may request access, correction or deletion of your contact data at any time via contact@echosoft.online, our support form or WhatsApp.",
        ],
      },
    ],
  },
  notFound: {
    title: "Page not found",
    body: "This page does not exist or has moved.",
    home: "Back to home",
    help: "Get help",
  },
  error: {
    title: "This page did not load",
    body: "Something went wrong on our side. Try again or return home.",
    retry: "Try again",
    home: "Home page",
  },
  footer: {
    tagline: "Offline-first desktop POS for barbershops, beauty salons and spas worldwide.",
    rights: "All rights reserved.",
  },
  v3: {
    hero: {
      title: "Offline POS for your counter.",
      order: "Order ECHO",
      demo: "Book a demo",
    },
    order: {
      title: "Order ECHO",
      sub: "Tell us about your shop to receive pricing and setup details.",
      shop: "Shop name",
      phone: "Phone number",
      email: "Email address",
      os: "Which edition do you want?",
      submit: "Request licence offer",
    },
    demo: {
      title: "Book a live demo",
      sub: "Leave your details and we will walk you through ECHO live on a video call or in person.",
      email: "Email address",
      phone: "Phone number",
      submit: "Book my demo",
    },
    form: {
      sending: "Sending…",
      required: "This field is required",
      invalidEmail: "Enter a valid email address",
      invalidPhone: "Enter a valid phone number",
      successTitle: "Request received.",
      successBody: "Our team will reach out shortly with next steps.",
      error: "Could not send your message. Check your connection or reach us on WhatsApp.",
      tooLong: "Keep it under {n} characters",
      tooFast: "That was very quick. Please review your details and send again.",
      privacyNote: "Used only to respond to your request.",
      privacyLink: "Privacy",
      close: "Close",
    },
  },
};

export type Dict = typeof en;
