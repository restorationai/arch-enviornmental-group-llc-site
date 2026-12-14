// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "arch-enviornmental-group-llc",
  displayName: "Arch Environmental Group LLC",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "Arch Environmental",
  shortName: "Arch Environmental Group LLC",
  legalName: "Arch Environmental Group LLC",
  domain: "archenviroservice.com",
  canonicalUrl: "https://archenviroservice.com",
  phone: "(559) 296-2088",
  phoneRaw: "+15592962088",
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(559) 254-4763",
  trackingPhoneRaw: "+15592544763",
  email: "info@archenviroservice.com",
  hours: "By appointment",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "2026",
  primaryCity: "Kingsburg",
  primaryState: "CA",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Kingsburg, Fresno & the Central Valley",
  serviceRegionDetail: "Selma, Reedley, Dinuba, Sanger, Visalia, Hanford, Clovis, Tulare and nearby towns",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Kingsburg",
  addressState: "CA",
  streetAddress: "2453 16th Ave",
  postalCode: "93631",
  lat: "36.5138398",
  lng: "-119.5538929",
  placeId: "ChIJw9aO0Idq82sRNFXGkfL6roA",
  googleCid: "",
  imagesBase: "https://images.archenviroservice.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-QF2RVBMZC8",
  clarityProjectId: "zkt1atfko4",
  logoUrl: "/images/logo.png?v=20261214",
  licenseNumbers: [] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: ["Cal/OSHA Certified Asbestos Consultant", "NIOSH 582 equivalent, Air Sampling and Analysis of Airborne Asbestos", "CDPH Lead Inspector/Assessor"] as string[],
  trustBadges: ["Licensed & Insured", "Locally Owned & Operated"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788198240333/job-photos/posted/gbp-AF1QipP_oOaq_QKclHVY_CyyHUCdSM40YaPiLMwkcI2L.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788198240333/job-photos/posted/gbp-AF1QipMaoLUWkMueci2hfb4iIhcPPR3CS4j8Apj1a4BN.jpg"] as string[],
  sameAsUrls: ["https://maps.google.com/maps?cid=9272624602537153844", "https://www.dnb.com/business-directory/company-profiles.arch_environmental_group_inc.e04473bb7ca4e77b95cfa7cee4f361c9.html", "https://www.glassdoor.com/Reviews/Arch-Environmental-Group--Anonymous-Employee-Former-Employee-Reviews-EI_IE483211.0,24_KO25,60.htm", "https://homeguide.com/ca/hanford/water-damage-restoration/arch-enviornmental-group-llc-h6MfKMIQ8"] as string[],
  credentials: [{"name": "Cal/OSHA Certified Asbestos Consultant", "kind": "certification", "authority": "Cal/OSHA", "holder": "company"}, {"name": "NIOSH 582 equivalent, Air Sampling and Analysis of Airborne Asbestos", "kind": "certification", "authority": "Ecologics Training Institute", "holder": "company"}, {"name": "CDPH Lead Inspector/Assessor", "kind": "certification", "authority": "California Department of Public Health", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Cal/OSHA Certified Asbestos Consultant"}, {"text": "NIOSH 582 equivalent, Air Sampling and Analysis of Airborne Asbestos"}, {"text": "CDPH Lead Inspector/Assessor"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "5.0",
  gbpReviewCount: "34",
  gbpReviews: [
    { author: "Fig", rating: 5, text: "I work a lot with Mike on all my projects that need asbestos and lead testing, him and Rob are great at what they do. Highly recommend.", when: "September 2026" },
    { author: "Natalie", rating: 5, text: "Arch and Environmental were efficient and professional with their work. Results were amazing highly recommend.", when: "September 2026" },
    { author: "J", rating: 5, text: "Very impressed with Arch Environmental's professionalism. I called during the week, forget which day, but they had somebody out here in Bakersfield the following day to do the testing. Overall I'm satisfied. It didn't take much effort from my part. 5/5", when: "September 2026" },
    { author: "Alicia", rating: 5, text: "Arch Environmental did mold testing at my place in Visalia. They were fast and great to work with.", when: "September 2026" },
    { author: "Austin", rating: 5, text: "Mike Luna is the guy to go to if you need fast, professional, or even education about testing. Mike patiently explained how pricing could vary depending on our specific needs. If you aren’t sure about the process, Arch environmental will make sure you have the right tools to make the right…", when: "July 2026" },
    { author: "Hani", rating: 5, text: "My experience with Mike (the owner) was completely not what I expected. Having dealt with a couple environmental company executives for our buisness in the area, I was expecting to be met with a driver form, but he was and still has been so amazing and helpful. Constant follow ups and…", when: "July 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "Independent environmental testing and inspections across California's Central Valley.",
  ctaLabel: "Schedule an Inspection",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  tradeNoun: "environmental testing",
  specialistPhrase: "Environmental Testing & Inspection Specialists",
  announcementSuffix: "Independent, Lab-Verified Testing",
  homeAboutBlurb: "Arch Environmental Group LLC provides independent environmental testing and inspections for homes and businesses across Kingsburg and communities throughout California's Central Valley. From mold and air quality testing to asbestos, lead, and water testing, every assessment is backed by accredited laboratory analysis and a clear written report. Because we don't perform the remediation ourselves, our findings are unbiased: we have no incentive to find problems that aren't there.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
