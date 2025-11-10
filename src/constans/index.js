import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "Über uns",
  },
  {
    id: "work",
    title: "Prozesse",
  },
  {
    id: "contact",
    title: "Kontakt",
  },
];

const services = [
  {
    title: "Umsatzsteigerung durch AI‑Workflows & Prozessautomatisierung",
    icon: web,
    short: "AI‑Workflows, die Umsatzpotenziale heben und wiederkehrende Aufgaben automatisieren.",
    medium:
      "Strategische Automatisierung: Lead-Generierung, Terminbuchung und Sales‑Follow-ups – alles integriert und messbar.",
    long:
      "Wir entwerfen und implementieren AI‑Workflows, die wiederkehrende Vertriebs- und Marketingaufgaben automatisieren, Leads qualifizieren und Termine vereinbaren. Ziel: mehr Umsatz, weniger manueller Aufwand und skalierbares Wachstum.",
  },
  {
    title: "24/7 Lead‑Maschine",
    icon: mobile,
    short: "Rund-um-die-Uhr Leadgenerierung und -qualifizierung via Chat, Formulare und Automationen.",
    medium:
      "Automatisierte Qualifizierung: Chatbots, E‑Mail‑Sequenzen und CRM‑Sync sorgen für konstante Lead‑Zufuhr und schnelle Follow‑ups.",
    long:
      "Aufbau einer vollautomatischen Lead‑Maschine, die Interessenten automatisch anspricht, qualifiziert und bei Bedarf Termine vereinbart. Inklusive Tracking, Scoring und Anbindung an Ihr CRM.",
  },
  {
    title: "Automatisierte Verkaufsprozesse",
    icon: backend,
    short: "Verkaufsabläufe, die automatisch konvertieren: von Erstkontakt bis Abschluss.",
    medium:
      "Conversion-Focused Flows: Automatische Angebote, Nachfassaktionen und personalisierte Sequenzen, optimiert per A/B‑Testing.",
    long:
      "Implementierung intelligenter Verkaufsprozesse: personalisierte E‑Mails, automatische Follow‑ups, Angebots­verwaltung und Analyse zur stetigen Steigerung der Abschlussraten.",
  },
  {
    title: "Intelligente Kundengewinnung",
    icon: creator,
    short: "Social‑AI, Content‑Automation und gezielte Ansprache für mehr Leads.",
    medium:
      "Social AI Marketing: Automatische Content‑Generierung, Posting‑Planung und Engagement‑Optimierung für konstante Reichweite.",
    long:
      "Wir automatisieren Ihre Social‑Media‑Strategie: KI‑gestützte Content‑Erstellung, geplante Ausspielung und datenbasierte Optimierung, um konstant neue, relevante Leads zu generieren.",
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },

  {
    name: "Tailwind CSS",
    icon: tailwind,
  },

  {
    name: "git",
    icon: git,
  },
];

const experiences = [
  {
    title: "Umsatz-Analyse & Strategie",
    company_name: "",
    icon: starbucks,
    iconBg: "#383E56",
    date: "Erster Schritt",
    summaryShort:
      "Identifikation von Umsatzchancen und Priorisierung von Automatisierungs‑Massnahmen.",
    summaryLong:
      "Analyse Ihrer Prozesse mit Fokus auf Umsatzsteigerung und Zeitersparnis: Wir finden Quick‑Wins, berechnen ROI und priorisieren Maßnahmen, die schnell wirken.",
    points: [
      "Umsatzpotential: Identifikation von versteckten Umsatzchancen in Ihren aktuellen Prozessen - wo verlieren Sie aktuell Kunden und Einnahmen?",
      "Automatisierungspotential: Welche zeitraubenden Vertriebs- und Marketing-Aktivitäten können durch AI‑Workflows (24/7) profitabel automatisiert werden?",
      "ROI-Berechnung: Konkrete Berechnung der Kosteneinsparung und Umsatzsteigerung durch AI‑Workflow‑Automatisierung - mit realistischem Zeitplan.",
      "Quick-Win-Strategie: Priorisierung der Maßnahmen nach schnellster Amortisation und höchstem ROI-Potential für Ihr Geschäft.",
  "Beispiel-KPIs: Ziel: +40 qualifizierte Leads/Monat innerhalb 3 Monaten; CPL-Reduktion um 25% innerhalb 90 Tagen; Zeitersparnis pro Vertriebsmitarbeiter: 6+ Std/Woche.",
    ],
  },
  {
    title: "Ihre AI‑gestützte Verkaufsmaschine",
    company_name: "",
    icon: tesla,
    iconBg: "#383E56",
    date: " Zweiter Schritt",
    summaryShort:
      "Aufbau einer automatisierten Verkaufs-Pipeline: Leads → Qualifizierung → Termine → Abschluss.",
    summaryLong:
      "Implementierung einer durchgängigen AI‑Workflow‑Pipeline, die Interessenten anspricht, qualifiziert, Termine vergibt und den Verkauf vorbereitet — alles messbar und optimierbar.",
    points: [
      "24/7 Lead-Generierung: Entwicklung Ihrer automatischen Lead-Maschine - qualifizierte Interessenten & Terminbuchungen auch außerhalb der Geschäftszeiten.",
      "Verkaufs-Automation: Implementierung intelligenter Verkaufsprozesse die Interessenten automatisch zu Kunden konvertieren - ohne manuelle Eingriffe.",
      "Personalisierte Kundenansprache: AI‑gesteuerte Workflows, die jeden Interessenten individuell abholen und durch den Verkaufsprozess führen.",
      "Conversion-Optimierung: Kontinuierliche Verbesserung der Verkaufsraten durch AI‑gestützte A/B‑Tests und datengestützte Analyse des Kundenverhaltens.",
  "Beispiel-KPIs: Ziel: +25% höhere Conversion-Rate in 3 Monaten; Ziel: 20 qualifizierte Termine/Woche aus automatischen Kanälen; Zeitersparnis: 6+ Std/Woche pro Vertriebsmitarbeiter.",
    ],
  },
  {
    title: "Profit-Maximierung",
    company_name: "",
    icon: shopify,
    iconBg: "#383E56",
    date: " Dritter Schritt",
    points: [
      "Umsatz-Monitoring: Echtzeitüberwachung aller Verkaufskennzahlen - volle Transparenz über Leads, Conversions und Umsatz pro Verkaufskanal.",
      "Kosten-Optimierung: Automatische Anpassung der Marketing-Budgets basierend auf Performance-Daten - Fokus auf profitable Kanäle.",
      "Verkaufs-Skalierung: Systematische Ausweitung erfolgreicher Kampagnen auf neue Zielgruppen und Märkte - mit minimalem Mehraufwand.",
      "ROI-Maximierung: Kontinuierliche Optimierung aller Prozesse für maximalen Return on Investment - messbar an Ihrem Kontostand.",
  "Beispiel-KPIs: Steigerung der Abschlussquote um 15% und Reduktion des CPL um 20% in 6 Monaten; mehr Abschlüsse pro Vertriebsmitarbeiter: +12%.",
    ],
  },
  {
    title: "Expansion & Wachstum",
    company_name: "",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "Vierter Schritt",
    points: [
      "Erfolgs-Analyse: Detaillierte Auswertung der Umsatzsteigerung, Kosteneinsparungen und Gesamtperformance Ihrer AI‑gestützten Verkaufsmaschine.",
      "Wachstums-Chancen: Identifikation neuer Märkte und Zielgruppen basierend auf den Erfolgen - wo ist das nächste Umsatzpotential?",
      "Automation-Offensive: Planung weiterer Prozessoptimierungen für noch mehr Effizienz und Profitabilität in Ihrem Unternehmen.",
      "Zukunfts-Strategie: Entwicklung Ihrer individuellen Roadmap für nachhaltiges Wachstum - mit messbaren Zielen für Umsatz und Gewinn.",
  "Beispiel-KPIs: Erweiterung des Kundenstamms um 30% innerhalb 12 Monaten; durchschnittliche Zeitersparnis für Unternehmer: 10+ Stunden/Woche; Skalierbarkeit: konsistente Lead-Zufuhr über neue Kanäle.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
  "Dank der AI‑Workflow‑Automatisierung haben wir unseren Umsatz in 3 Monaten verdoppelt - bei gleichzeitig 60% weniger manuellem Aufwand im Vertrieb.",
    name: "Michael Schmidt",
    designation: "Geschäftsführer",
    company: "Digital Solutions GmbH",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "Die automatische Lead-Qualifizierung und Terminbuchung läuft 24/7. Mein Kalender ist voll mit vorqualifizierten Interessenten - ohne dass ich einen Finger rühren muss.",
    name: "Christina Weber",
    designation: "Sales Director",
    company: "Tech Innovators AG",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
  "Endlich können wir uns auf die wichtigen Gespräche konzentrieren. Die AI‑Workflows übernehmen die zeitraubende Lead-Generierung und Qualifizierung - mit besseren Ergebnissen als zuvor.",
    name: "Thomas Bauer",
    designation: "CEO",
    company: "Growth Experts",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "24/7 Lead-Maschine",
    description:
      "Vollautomatische Lead-Generierung und Qualifizierung: KI-gesteuerte Chatbots und Formulare generieren und qualifizieren Leads rund um die Uhr. Inklusive automatischer Terminvereinbarung und CRM-Integration.",
    tags: [
      {
        name: "AI Workflows",
        color: "blue-text-gradient",
      },
      {
        name: "Automation",
        color: "green-text-gradient",
      },
      {
        name: "CRM",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://ssc-block.netlify.app",
  },
  {
    name: "Smart Sales Automation",
    description:
  "Intelligente Verkaufsautomatisierung: Personalisierte E-Mail-Sequenzen, Follow-ups und Content-Distribution, gesteuert durch AI‑Workflows. Maximale Conversion durch automatische A/B-Tests und Personalisierung.",
    tags: [
      {
        name: "AI Verkaufsautomation",
        color: "blue-text-gradient",
      },
      {
        name: "Automation",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://schmittinger-react-landingpage.netlify.app/",
  },
  {
    name: "Social AI Marketing",
    description:
      "KI-gestütztes Social Media Marketing: Automatische Content-Erstellung, Posting-Planung und Engagement-Optimierung. Inklusive Lead-Generierung und Conversion-Tracking über alle Kanäle.",
    tags: [
      {
        name: "Social AI",
        color: "blue-text-gradient",
      },
      {
        name: "Marketing",
        color: "green-text-gradient",
      },
      {
        name: "Automation",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://ssc-tailwindcourse.netlify.app",
  },
];

export { services, technologies, experiences, testimonials, projects };
