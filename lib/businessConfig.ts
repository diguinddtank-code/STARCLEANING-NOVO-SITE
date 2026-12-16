/** The software that runs the schedule, quotes and house notes. Built inside this company: always say so when we link it. */
export const SOFTWARE = { name: "MaidIntel", url: "https://www.maidintel.com" };

/**
 * Canonical Business Profile Data for Star Cleaning SC
 * Sourced directly from verified Google Business Profile (GMB)
 */
export const BUSINESS_CONFIG = {
  name: "Star Cleaning SC",
  legalName: "Star Cleaning LLC",
  phone: "(843) 297-9935",
  phoneRaw: "+18432979935",
  email: "admin@starcleaningsc.com",
  ratingValue: "4.9",
  bestRating: "5",
  // Update both when the Google profile changes (checked 2026-12-16: 4.9, 79 reviews)
  reviewCount: 79,
  reviewCountDisplay: "79",
  reviewsVerifiedOn: "2026-12-16",
  googleMapsShareUrl: "https://share.google/udkA7cxV0VCC39Ag2",
  // Service-area business: the Google profile shows the service area (Charleston metro), the
  // street address of the office in Nexton is not public. Keep the same city/ZIP everywhere.
  office: {
    neighborhood: "Nexton",
    locality: "Summerville",
    region: "SC",
    postalCode: "29486",
    country: "US",
  },
  // Public profiles. Add Yelp, BBB, Bing Places, Apple Business and Angi here once they exist.
  profiles: [
    "https://share.google/udkA7cxV0VCC39Ag2",
    "https://www.facebook.com/profile.php?id=100068655907779",
    "https://instagram.com/star.cleaningsc",
    "https://nextdoor.com/pages/star-cleaning-sc-charleston-sc",
    "https://www.thumbtack.com/sc/summerville/house-cleaning/star-cleaning-sc/service/492880610574876680",
  ],
  hours: {
    displayWeekday: "Mon–Fri: 9:00 AM – 5:00 PM",
    displaySaturday: "Sat: 9:00 AM – 3:00 PM",
    displaySunday: "Sun: Closed",
    scheduleText: "Mon–Fri 9 AM–5 PM, Sat 9 AM–3 PM",
  },
  schemaOpeningHours: [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Saturday"],
      "opens": "09:00",
      "closes": "15:00"
    }
  ]
};
