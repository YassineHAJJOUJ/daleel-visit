import { Site } from "@/types/site";

export const sites: Site[] = [
  {
    slug: "villa-perdicaris",
    name: "Villa Perdicaris",
    city: "Tangier",
    shortDescription: "Historic villa in Rmilat Park with Atlantic panoramas.",
    description:
      "A romantic 19th-century villa surrounded by eucalyptus trails, cliffs, and sweeping ocean views.",
    tags: ["outdoor", "heritage"],
    images: [
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      "https://images.unsplash.com/photo-1472396961693-142e6e269027"
    ],
    coordinates: { lat: 35.8012, lng: -5.8588, address: "Forêt de Rmilat, Tangier" },
    openingHours: [
      { season: "Summer", range: "Apr 1 - Sep 30", daily: "09:00 - 19:00" },
      { season: "Winter", range: "Oct 1 - Mar 31", daily: "09:00 - 17:30" }
    ],
    admissions: [
      { label: "Foreign adult", price: 120, notes: "Audio guide included" },
      { label: "Foreign child", price: 60, notes: "7 to 16 years" },
      { label: "Moroccan adult", price: 40, notes: "With national ID" },
      { label: "Moroccan child", price: 20, notes: "7 to 16 years" }
    ],
    prohibitedIcons: ["No pets", "No drones", "No smoking", "No flash"],
    accessibility: {
      transport: ["Bus L3 from Tangier center", "Shared taxi drop-off at main gate"],
      parking: "On-site parking at 120m from the main entrance.",
      reducedMobility: "Main paths are paved; wheelchair assistance is available at info desk."
    },
    audioGuideHighlights: [
      "Immersive stories in EN/FR/AR",
      "Offline map with narrated route",
      "Kid-friendly audio mode"
    ],
    storySections: [
      {
        title: "The Diplomatic Era",
        body: "The villa became a gathering point for diplomats and writers in early 20th-century Tangier.",
        image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d"
      },
      {
        title: "Nature and Cliffs",
        body: "Walking loops reveal scenic viewpoints over the strait and old military landmarks.",
        image: "https://images.unsplash.com/photo-1521292270410-a8c4d716d518"
      }
    ]
  },
  {
    slug: "grottes-hercule",
    name: "Grottes d’Hercule",
    city: "Tangier",
    shortDescription: "Legendary sea caves where myth meets geology.",
    description: "Iconic limestone caverns with ocean-carved openings and rich local legends.",
    tags: ["archaeological", "coastal"],
    images: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
      "https://images.unsplash.com/photo-1431794062232-2a99a5431c6c",
      "https://images.unsplash.com/photo-1472396961693-142e6e269027"
    ],
    coordinates: { lat: 35.7896, lng: -5.9374, address: "Cap Spartel Road, Tangier" },
    openingHours: [
      { season: "All year", range: "Jan 1 - Dec 31", daily: "10:00 - 18:00" }
    ],
    admissions: [
      { label: "Foreign adult", price: 100, notes: "Includes audio route" },
      { label: "Foreign child", price: 50, notes: "7 to 16 years" },
      { label: "Moroccan adult", price: 30, notes: "With national ID" },
      { label: "Moroccan child", price: 15, notes: "7 to 16 years" }
    ],
    prohibitedIcons: ["No littering", "No climbing", "No loudspeakers"],
    accessibility: {
      transport: ["City bus to Cap Spartel", "Taxi stand near cave entrance"],
      parking: "Two public parking areas, 80m and 220m from access.",
      reducedMobility: "Main chamber is accessible; some rocky passages are not wheelchair-friendly."
    },
    audioGuideHighlights: ["Mythology chapters", "Geology layer visualizations", "3D cave soundscape"],
    storySections: [
      {
        title: "Myth of Hercules",
        body: "The cave is tied to tales of Hercules resting after creating the Strait of Gibraltar.",
        image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750"
      },
      {
        title: "Natural Carvings",
        body: "Water and wind sculpted openings over millennia, forming the famous map-shaped window.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
      }
    ]
  },
  {
    slug: "palais-el-badi",
    name: "Palais El Badi",
    city: "Marrakech",
    shortDescription: "Monumental ruins of a Saadian masterpiece.",
    description: "A grand 16th-century palace where scale, gardens, and craftsmanship still impress today.",
    tags: ["historical", "architectural"],
    images: [
      "https://images.unsplash.com/photo-1518684079-3c830dcef090",
      "https://images.unsplash.com/photo-1514924013411-cbf25faa35bb",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    ],
    coordinates: { lat: 31.6184, lng: -7.9853, address: "Ksibat Nhass, Marrakech" },
    openingHours: [
      { season: "Summer", range: "Apr 1 - Sep 30", daily: "09:00 - 18:30" },
      { season: "Winter", range: "Oct 1 - Mar 31", daily: "09:00 - 17:00" }
    ],
    admissions: [
      { label: "Foreign adult", price: 130, notes: "Audio guide in 3 languages" },
      { label: "Foreign child", price: 65, notes: "7 to 16 years" },
      { label: "Moroccan adult", price: 50, notes: "With national ID" },
      { label: "Moroccan child", price: 25, notes: "7 to 16 years" }
    ],
    prohibitedIcons: ["No tripods", "No touching walls", "No food inside"],
    accessibility: {
      transport: ["Walk from Jemaa el-Fna", "Taxi stop near Bab Agnaou"],
      parking: "Public lot at 300m from entry gate.",
      reducedMobility: "Courtyard paths are accessible with support ramps at key points."
    },
    audioGuideHighlights: ["Before/after palace reconstruction", "Saadian dynasty timeline", "Architectural notes"],
    storySections: [
      {
        title: "A Palace of Gold",
        body: "Built by Sultan Ahmad al-Mansur, El Badi once featured gold, marble, and elaborate gardens.",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963"
      },
      {
        title: "From Splendor to Ruins",
        body: "Later dismantled, the site now offers a striking open-air monument to historical power.",
        image: "https://images.unsplash.com/photo-1483721310020-03333e577078"
      }
    ]
  },
  {
    slug: "palais-bahia",
    name: "Palais Bahia",
    city: "Marrakech",
    shortDescription: "Elegant palace of courtyards, zellij, and cedar ceilings.",
    description: "Late 19th-century palace blending Andalusian and Moroccan decorative arts.",
    tags: ["historical", "indoor"],
    images: [
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d",
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    ],
    coordinates: { lat: 31.6217, lng: -7.9818, address: "Avenue Imam El Ghazali, Marrakech" },
    openingHours: [{ season: "All year", range: "Jan 1 - Dec 31", daily: "09:00 - 17:00" }],
    admissions: [
      { label: "Foreign adult", price: 110, notes: "Audio guide included" },
      { label: "Foreign child", price: 55, notes: "7 to 16 years" },
      { label: "Moroccan adult", price: 35, notes: "With national ID" },
      { label: "Moroccan child", price: 15, notes: "7 to 16 years" }
    ],
    prohibitedIcons: ["No flash", "No selfie sticks", "No food/drink"],
    accessibility: {
      transport: ["Bus to Mellah district", "Taxi rank 150m away"],
      parking: "Street parking plus guarded lot within 400m.",
      reducedMobility: "Most courtyards are flat; a few historical thresholds may need assistance."
    },
    audioGuideHighlights: ["Room-by-room narration", "Craft techniques explained", "Quick tours for families"],
    storySections: [
      {
        title: "Vizier’s Residence",
        body: "Commissioned by Si Moussa and expanded by Ba Ahmed, Bahia reflects prestige and refined taste.",
        image: "https://images.unsplash.com/photo-1533240332313-0db49b459ad6"
      },
      {
        title: "Living Ornament",
        body: "Cedar carving, painted ceilings, and zellij mosaics create one of Marrakech’s most iconic interiors.",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e"
      }
    ]
  },
  {
    slug: "tombeaux-saadiens",
    name: "Tombeaux Saadiens",
    city: "Marrakech",
    shortDescription: "Royal necropolis rediscovered in the 20th century.",
    description: "A serene burial complex celebrated for its carved stucco and marble columns.",
    tags: ["spiritual", "historical"],
    images: [
      "https://images.unsplash.com/photo-1454391304352-2bf4678b1a7a",
      "https://images.unsplash.com/photo-1514924013411-cbf25faa35bb",
      "https://images.unsplash.com/photo-1518684079-3c830dcef090"
    ],
    coordinates: { lat: 31.6173, lng: -7.9888, address: "Rue de la Kasbah, Marrakech" },
    openingHours: [{ season: "All year", range: "Jan 1 - Dec 31", daily: "09:00 - 17:00" }],
    admissions: [
      { label: "Foreign adult", price: 90, notes: "Audio narration included" },
      { label: "Foreign child", price: 45, notes: "7 to 16 years" },
      { label: "Moroccan adult", price: 30, notes: "With national ID" },
      { label: "Moroccan child", price: 15, notes: "7 to 16 years" }
    ],
    prohibitedIcons: ["No noise", "No touching graves", "No tripods"],
    accessibility: {
      transport: ["Walk from Kasbah Mosque", "Taxi to entrance lane"],
      parking: "Limited street parking nearby.",
      reducedMobility: "Narrow passages can be busy; staff support available at off-peak times."
    },
    audioGuideHighlights: ["Royal family biographies", "Decorative symbols explained", "Quiet mode for reflective visits"],
    storySections: [
      {
        title: "Hidden for Centuries",
        body: "Sealed from public access for generations, the tombs were rediscovered in 1917.",
        image: "https://images.unsplash.com/photo-1528127269322-539801943592"
      },
      {
        title: "Hall of Twelve Columns",
        body: "The mausoleum’s most famous chamber showcases exquisite Saadian craftsmanship.",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963"
      }
    ]
  },
  {
    slug: "site-archeologique-lixus",
    name: "Site archéologique de Lixus",
    city: "Larache",
    shortDescription: "Ancient Phoenician-Roman hilltop ruins over the Loukkos river.",
    description: "One of Morocco’s oldest archaeological sites, with temples, baths, and amphitheater remains.",
    tags: ["archaeological", "outdoor"],
    images: [
      "https://images.unsplash.com/photo-1521292270410-a8c4d716d518",
      "https://images.unsplash.com/photo-1483721310020-03333e577078",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e"
    ],
    coordinates: { lat: 35.1823, lng: -6.1296, address: "Route de Lixus, Larache" },
    openingHours: [
      { season: "Summer", range: "Apr 1 - Sep 30", daily: "09:30 - 18:30" },
      { season: "Winter", range: "Oct 1 - Mar 31", daily: "09:30 - 17:30" }
    ],
    admissions: [
      { label: "Foreign adult", price: 80, notes: "Audio guide included" },
      { label: "Foreign child", price: 40, notes: "7 to 16 years" },
      { label: "Moroccan adult", price: 25, notes: "With national ID" },
      { label: "Moroccan child", price: 10, notes: "7 to 16 years" }
    ],
    prohibitedIcons: ["No artifact collection", "No fires", "No drones"],
    accessibility: {
      transport: ["Shared taxi from Larache center", "Local bus stop 500m away"],
      parking: "Open parking area 60m from entry.",
      reducedMobility: "Uneven archaeological terrain; recommended assisted route available."
    },
    audioGuideHighlights: ["Roman quarter walkthrough", "Myth of the Garden of Hesperides", "Archaeology insights"],
    storySections: [
      {
        title: "Crossroads of Civilizations",
        body: "From Phoenician traders to Roman settlers, Lixus saw centuries of layered history.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
      },
      {
        title: "River and Trade",
        body: "Its strategic river location made it a major trade center in antiquity.",
        image: "https://images.unsplash.com/photo-1431794062232-2a99a5431c6c"
      }
    ]
  }
];

export const cities = ["Tangier", "Marrakech", "Larache"];

export const groupedSites = cities.map((city) => ({
  city,
  sites: sites.filter((site) => site.city === city)
}));
