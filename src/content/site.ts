/**
 * Locale-independent sample facts for the demo.
 *
 * DEMO CONTENT. Marlow Lane Driving School is a made-up business. The phone
 * numbers, address, founding year, prices and course hours below are
 * placeholders and do not belong to any real school.
 */

export const SITE_URL = "https://marlow-lane-driving-demo.vercel.app";

export const business = {
  name: "Marlow Lane Driving School",
  shortName: "Marlow Lane Driving",
  legalName: "Marlow Lane Driving School",
  foundedYear: 2012,

  phone: "832-555-0142",
  phoneHref: "tel:+18325550142",
  phoneAlt: "832-555-0178",
  phoneAltHref: "tel:+18325550178",

  /** Invented address. There is no office here. */
  address: {
    street: "1200 Example Parkway",
    suite: "Suite 100",
    city: "Houston",
    region: "TX",
    regionName: "Texas",
    postalCode: "",
    country: "US",
  },

  /** Generic centre point of Houston, not a business location. */
  geo: { lat: 29.7604, lng: -95.3698 },


  agency: {
    // `name` is what we hyperlink in the footer; `legalName` is the full
    // registered name used for plain-text credits and metadata.
    name: "Smart Scale",
    suffix: ", LLC",
    legalName: "Smart Scale, LLC",
    url: "https://smartscaleagent.com",
  },
} as const;

export const fullAddress = `${business.address.street}, ${business.address.suite}, ${business.address.city}, ${business.address.region}`;

/** Sample road test sites, named after areas of the city only. */
export const roadTestSites = ["Northwest Houston", "West Houston", "Cypress"] as const;

/**
 * Sample pricing. A `null` price renders as "call for pricing".
 * Set a `price` value here and the UI renders it automatically.
 */
export const pricing = {
  roadTest: { price: 75, attempts: 3 },
  teenCourse: { price: null as number | null },
  adultCourse: { price: null as number | null },
  defensiveDriving: { price: null as number | null },
} as const;

/** Sample course structure. */
export const teenCourse = {
  classroomHours: 24,
  inCarHours: 14,
  behindTheWheelHours: 7,
  observationHours: 7,
  permitTestAfterHours: 6,
  newClassEveryWeeks: 2,
} as const;

export const adultCourse = {
  hours: 6,
  minimumAge: 18,
} as const;

export const paymentMethods = ["Visa", "Mastercard", "Discover", "American Express", "Zelle"] as const;
