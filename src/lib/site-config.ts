export const SITE_CONFIG = {
  "brand": "Sprout Space",
  "slugName": "sprout-space",
  "tagline": "Container gardening tips, balcony layouts, and seed-starting calendars by zone.",
  "heroTitle": "Sprout Space: Grow Food & Herbs in Small Spaces",
  "heroSubtitle": "Zone-based seed calendars, milk-jug winter sowing guides, and balcony container checklists.",
  "niche": "Small-Space & Balcony Gardening",
  "pinterest": "@thesproutspace",
  "postRoute": "blog",
  "privacyRoute": "privacy-policy",
  "extraLegal": "disclaimer",
  "aboutSummary": "Sprout Space shares beginner-friendly container, windowsill, and balcony gardening guides.",
  "honestyNote": "Guides are research-based for Northern Hemisphere zones. We never make guaranteed harvest claims.",
  "categories": [
    {
      "name": "Small Space Gardening Ideas",
      "slug": "small-space-gardening-ideas"
    },
    {
      "name": "Container Garden Tips",
      "slug": "container-garden-tips"
    },
    {
      "name": "Seed Starting Calendar and Tips",
      "slug": "seed-starting-calendar-and-tips"
    },
    {
      "name": "Indoor Herb Garden Ideas",
      "slug": "indoor-herb-garden-ideas"
    },
    {
      "name": "Balcony Garden Ideas",
      "slug": "balcony-garden-ideas"
    }
  ]
} as const;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://sprout-space.vercel.app').replace(/\/+$/, '');
