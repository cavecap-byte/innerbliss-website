// Product data for the festive-season draft, taken from the live Inner Bliss catalog (products.json, 27 Sep 2026).
// Prices, options, stock and photos are real. Names are shortened; "forWho" lines come from Yina's own product
// descriptions where they exist. Grouping follows Yina's menu map (Sept 2026). Regenerate: tools/gen_products.py.
// From id 38: listings built from Yina's photos (16 Oct 2026), self-hosted under images/p/. "draft": my texts, shown
// in yellow; "price": null means no price yet ("Price to come", the button asks on WhatsApp). "quote": a price range, and
// the button asks for a quote on WhatsApp. "men": the Men filter. "aiPhotos": photos made with AI, noted on the product page.
// RETIRED: ids of merged or removed listings and the listing that replaced them (ids never move or get reused).
const PRODUCTS = [
 {
  "id": 1,
  "handle": "lapis-lazuli-evil-eye-bracelet",
  "name": "Guardian's Eye Protection Bracelet",
  "subtitle": "Lapis Lazuli · Evil Eye",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": null,
  "price": 285.0,
  "priceMax": 305.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Screenshot2023-01-30at10.53.07PM.png?v=1725513535",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Screenshot2023-01-30at10.53.21PM.png?v=1725513540",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Screenshot2023-01-30at10.52.52PM.png?v=1725513545",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/LapisLazuli_TibetanCube_HeartBracelet_TheStoneofTruth_Wisdom.png?v=1725513549",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/LapisLazuli_CircularEvilEyeBracelet_TheStoneofTruth_Wisdom.png?v=1725513554",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/LapisLazuli_OvalEvilEyeBracelet_TheStoneofTruth_Wisdom.png?v=1725513558"
  ],
  "intentions": [
   "protection",
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "A watchful shield for empaths, to keep your calm in any room.",
  "forWho": "This bracelet is for someone looking to give their internal voice more recognition, and who is looking for more confidence",
  "options": [
   {
    "name": "Style",
    "values": [
     "Tibetan Cube & Heart",
     "Circular Evil Eye",
     "Oval Evil Eye",
     "Tube Bead"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   },
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Tibetan Cube & Heart",
     "6mm",
     "14cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Tibetan Cube & Heart",
     "6mm",
     "15cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Tibetan Cube & Heart",
     "6mm",
     "16cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Tibetan Cube & Heart",
     "6mm",
     "17cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Tibetan Cube & Heart",
     "8mm",
     "14cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Tibetan Cube & Heart",
     "8mm",
     "15cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Tibetan Cube & Heart",
     "8mm",
     "16cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Tibetan Cube & Heart",
     "8mm",
     "17cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Circular Evil Eye",
     "6mm",
     "14cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Circular Evil Eye",
     "6mm",
     "15cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Circular Evil Eye",
     "6mm",
     "16cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Circular Evil Eye",
     "6mm",
     "17cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Circular Evil Eye",
     "8mm",
     "14cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Circular Evil Eye",
     "8mm",
     "15cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Circular Evil Eye",
     "8mm",
     "16cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Circular Evil Eye",
     "8mm",
     "17cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Oval Evil Eye",
     "6mm",
     "14cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Oval Evil Eye",
     "6mm",
     "15cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Oval Evil Eye",
     "6mm",
     "16cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Oval Evil Eye",
     "6mm",
     "17cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Oval Evil Eye",
     "8mm",
     "14cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Oval Evil Eye",
     "8mm",
     "15cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Oval Evil Eye",
     "8mm",
     "16cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Oval Evil Eye",
     "8mm",
     "17cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Tube Bead",
     "6mm",
     "14cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Tube Bead",
     "6mm",
     "15cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Tube Bead",
     "6mm",
     "16cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Tube Bead",
     "6mm",
     "17cm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Tube Bead",
     "8mm",
     "14cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Tube Bead",
     "8mm",
     "15cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Tube Bead",
     "8mm",
     "16cm"
    ],
    "p": 305.0,
    "a": true
   },
   {
    "o": [
     "Tube Bead",
     "8mm",
     "17cm"
    ],
    "p": 305.0,
    "a": true
   }
  ]
 },
 {
  "id": 2,
  "handle": "healing-crystal-zodiac-bracelet",
  "name": "Zodiac Birthstone Bracelet Collection",
  "subtitle": "5 birthstones for your sign",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "zodiac",
  "price": 250.0,
  "priceMax": 250.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Aries_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1740992049",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Taurus_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1740992049",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Gemini_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1740992049",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Cancer_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1740992049",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Leo_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1740992049",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Virgo_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1740992049",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Libra_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1740992049",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Scorpio_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1740992049",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Sagitarrius_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1740992049",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Capricorn_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1753516181",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Aquarius_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1753516181",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Pisces_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1740992049"
  ],
  "intentions": [
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Crystals chosen for your sign's strengths. A birthday or festive gift that means something.",
  "forWho": "For anyone who wants their sign's strengths close. Choose the sign and the band colour.",
  "options": [
   {
    "name": "Zodiac",
    "values": [
     "Aries",
     "Taurus",
     "Gemini",
     "Cancer",
     "Leo",
     "Virgo",
     "Libra",
     "Scorpio",
     "Sagittarius",
     "Capricorn",
     "Aquarius",
     "Pisces"
    ]
   },
   {
    "name": "Band Coating",
    "values": [
     "Gold",
     "Rose Gold",
     "Silver"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Aries",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Aries",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Aries",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Taurus",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Taurus",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Taurus",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Gemini",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Gemini",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Gemini",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Cancer",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Cancer",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Cancer",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Leo",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Leo",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Leo",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Virgo",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Virgo",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Virgo",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Libra",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Libra",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Libra",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Scorpio",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Scorpio",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Scorpio",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Sagittarius",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Sagittarius",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Sagittarius",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Capricorn",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Capricorn",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Capricorn",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Aquarius",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Aquarius",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Aquarius",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Pisces",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Pisces",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Pisces",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   }
  ],
  "optionImages": {
   "Aries": 0,
   "Taurus": 1,
   "Gemini": 2,
   "Cancer": 3,
   "Leo": 4,
   "Virgo": 5,
   "Libra": 6,
   "Scorpio": 7,
   "Sagittarius": 8,
   "Capricorn": 9,
   "Aquarius": 10,
   "Pisces": 11
  },
  "goodFor": "Balancing your life and setting intentions",
  "photoFit": "top",
  "optionStones": {
   "Aries": "Citrine · Clear Quartz · Jade · Kyanite · Red Jasper",
   "Taurus": "Chrysocolla · Iolite · Rhodonite · Rose Quartz · Rutilated Quartz",
   "Gemini": "Amber · Apatite · Botswana Agate · Peach Moonstone · Selenite",
   "Cancer": "Agatized Coral · Blue Calcite · Moonstone · Ocean Jasper · Strawberry Quartz",
   "Leo": "Carnelian · Landscape Jasper · Mookaite Jasper · Pyrite · Sunstone",
   "Virgo": "Amazonite · Flower Agate · Moss Agate · Petrified Wood · Snowflake Obsidian",
   "Libra": "Chrysoprase · Green Aventurine · Lepidolite · Prehnite · Tourmalinated Quartz",
   "Scorpio": "Golden Healer Quartz · Howlite · Kambaba Jasper · Smoky Quartz · Unakite",
   "Sagittarius": "Charoite · Lapis Lazuli · Turquoise · Obsidian · Sodalite",
   "Capricorn": "Black Tourmaline · Fluorite · Garnet · Malachite · Tiger's Eye",
   "Aquarius": "Amethyst · Angelite · Fire Quartz (Red Hematoid) · Hematite · Dragon's Blood",
   "Pisces": "Aquamarine · Bloodstone · Blue Lace Agate · Crazy Lace Agate · Labradorite"
  }
 },
 {
  "id": 3,
  "handle": "crystal-intentions-bracelet",
  "name": "Build-Your-Intention Bracelet",
  "subtitle": "Choose your intention & band colour",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "intention",
  "price": 250.0,
  "priceMax": 300.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Seven_Chakras_Intentions_Adjustable_Healing_Crystal_Bracelet_Inner_Bliss_Designs.jpg?v=1740994644",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Creativity_Self-Expression_Intentions_Adjustable_Healing_Crystal_Bracelet_Inner_Bliss_Designs.jpg?v=1740994731",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Fears_Phobias_Intentions_Adjustable_Healing_Crystal_Bracelet_Inner_Bliss_Designs.jpg?v=1740994750",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Love_Relationships_Intentions_Adjustable_Healing_Crystal_Bracelet_Inner_Bliss_Designs.jpg?v=1740994768",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Psychic_Protection_Intentions_Adjustable_Healing_Crystal_Bracelet_Inner_Bliss_Designs.jpg?v=1740994794",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Self-Patience_Forgiveness_Intentions_Adjustable_Healing_Crystal_Bracelet_Inner_Bliss_Designs.jpg?v=1740994811",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Sleep_Enhancement_Intentions_Adjustable_Healing_Crystal_Bracelet_Inner_Bliss_Designs.jpg?v=1740994825",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Study_Concentration_Intentions_Adjustable_Healing_Crystal_Bracelet_Inner_Bliss_Designs.jpg?v=1740994841"
  ],
  "intentions": [
   "new-beginnings",
   "love",
   "abundance"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Pick the intention and the band, and we hand-pick the stones and make it for you in Mui Wo.",
  "forWho": "For anyone who knows what they're calling in and wants a bracelet made for exactly that.",
  "options": [
   {
    "name": "Metaphysical Intentions",
    "values": [
     "Seven Chakras",
     "Creativity & Self Expression",
     "Overcoming Fears & Phobias",
     "Love & Relationships",
     "Psychic Protection",
     "Self-Patience & Forgiveness",
     "Sleep Enhancement",
     "Study & Concentration"
    ]
   },
   {
    "name": "Band Coating",
    "values": [
     "Gold",
     "Rose Gold",
     "Silver"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Seven Chakras",
     "Gold"
    ],
    "p": 300.0,
    "a": true
   },
   {
    "o": [
     "Seven Chakras",
     "Rose Gold"
    ],
    "p": 300.0,
    "a": true
   },
   {
    "o": [
     "Seven Chakras",
     "Silver"
    ],
    "p": 300.0,
    "a": true
   },
   {
    "o": [
     "Creativity & Self Expression",
     "Gold"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Creativity & Self Expression",
     "Rose Gold"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Creativity & Self Expression",
     "Silver"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Overcoming Fears & Phobias",
     "Gold"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Overcoming Fears & Phobias",
     "Rose Gold"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Overcoming Fears & Phobias",
     "Silver"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Love & Relationships",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Love & Relationships",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Love & Relationships",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Psychic Protection",
     "Gold"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Psychic Protection",
     "Rose Gold"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Psychic Protection",
     "Silver"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Self-Patience & Forgiveness",
     "Gold"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Self-Patience & Forgiveness",
     "Rose Gold"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Self-Patience & Forgiveness",
     "Silver"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "Sleep Enhancement",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Sleep Enhancement",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Sleep Enhancement",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Study & Concentration",
     "Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Study & Concentration",
     "Rose Gold"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "Study & Concentration",
     "Silver"
    ],
    "p": 250.0,
    "a": true
   }
  ],
  "optionImages": {
   "Seven Chakras": 0,
   "Creativity & Self Expression": 1,
   "Overcoming Fears & Phobias": 2,
   "Love & Relationships": 3,
   "Psychic Protection": 4,
   "Self-Patience & Forgiveness": 5,
   "Sleep Enhancement": 6,
   "Study & Concentration": 7
  },
  "photoFit": "top"
 },
 {
  "id": 4,
  "handle": "rutilated-quartz-with-pixiu-gold-plated",
  "name": "Pixiu Prosperity Bracelet",
  "subtitle": "Bronze Rutilated Quartz · gold-plated sterling Pixiu",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 675.0,
  "priceMax": 675.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/BronzeRutilatedQuartz_GoldPlatedLion_Pixiu.jpg?v=1725514489",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Rutilatedquartzpixiu.jpg?v=1725514492",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/RutilatedQuartzPixiu3.jpg?v=1725514495"
  ],
  "intentions": [
   "abundance",
   "protection"
  ],
  "badge": "one-of-a-kind",
  "gift": true,
  "blurb": "A guardian Pixiu on golden-threaded quartz: the prosperity piece.",
  "forWho": "This bracelet is for someone look for aura protection and chakra enhancement, and looking to attract wealth and abundance.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14.5cm",
     "15.5cm",
     "16.5cm",
     "17.5cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "10mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14.5cm",
     "10mm"
    ],
    "p": 675.0,
    "a": true
   },
   {
    "o": [
     "15.5cm",
     "10mm"
    ],
    "p": 675.0,
    "a": true
   },
   {
    "o": [
     "16.5cm",
     "10mm"
    ],
    "p": 675.0,
    "a": true
   },
   {
    "o": [
     "17.5cm",
     "10mm"
    ],
    "p": 675.0,
    "a": true
   }
  ]
 },
 {
  "id": 5,
  "handle": "red-rutilated-quartz-healing-crystal-bracelet",
  "name": "Red Rutilated Quartz Bracelet",
  "subtitle": "AAA Red Rabbit Hair Rutilated Quartz",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 675.0,
  "priceMax": 675.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3605125338_ssgc.jpg?v=1725512234",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3652739713_n47q.jpg?v=1725512237",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3652739513_pwlg.jpg?v=1725512241",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3605125352_lj3g.jpg?v=1725512245",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3743424348_1ri8.jpg?v=1725512247",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3743424252_3oo9.jpg?v=1725512249"
  ],
  "intentions": [
   "energy",
   "intuition"
  ],
  "badge": "one-of-a-kind",
  "gift": false,
  "blurb": "Rare red-threaded quartz, our most striking designer piece.",
  "forWho": "For anyone wanting a bold, energising piece with real presence.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "13cm",
     "14cm",
     "15cm",
     "16cm",
     "17cm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "13cm"
    ],
    "p": 675.0,
    "a": true
   },
   {
    "o": [
     "14cm"
    ],
    "p": 675.0,
    "a": true
   },
   {
    "o": [
     "15cm"
    ],
    "p": 675.0,
    "a": true
   },
   {
    "o": [
     "16cm"
    ],
    "p": 675.0,
    "a": true
   },
   {
    "o": [
     "17cm"
    ],
    "p": 675.0,
    "a": true
   }
  ]
 },
 {
  "id": 6,
  "handle": "kunzite-pink-healing-crystal-bracelet",
  "name": "Kunzite Self-Love Bracelet",
  "subtitle": "Pink Kunzite · 18k gold-plated beads",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 315.0,
  "priceMax": 355.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3743468384_l0js.jpg?v=1725512204",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3743468406_hkmn.jpg?v=1725512207",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.4670272363_1aua.jpg?v=1725512210",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.4621879942_o26f.jpg?v=1725512212"
  ],
  "intentions": [
   "love"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Soft pink kunzite for kindness towards others and yourself.",
  "forWho": "For anyone learning to be kinder to themselves and to others.",
  "options": [
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   },
   {
    "name": "Wrist Size",
    "values": [
     "13.5cm",
     "14cm",
     "14.5cm",
     "15cm",
     "15.5cm",
     "16cm",
     "16.5cm",
     "17cm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "6mm",
     "13.5cm"
    ],
    "p": 315.0,
    "a": true
   },
   {
    "o": [
     "6mm",
     "14cm"
    ],
    "p": 315.0,
    "a": true
   },
   {
    "o": [
     "6mm",
     "14.5cm"
    ],
    "p": 315.0,
    "a": true
   },
   {
    "o": [
     "6mm",
     "15cm"
    ],
    "p": 315.0,
    "a": true
   },
   {
    "o": [
     "6mm",
     "15.5cm"
    ],
    "p": 315.0,
    "a": true
   },
   {
    "o": [
     "6mm",
     "16cm"
    ],
    "p": 315.0,
    "a": true
   },
   {
    "o": [
     "6mm",
     "16.5cm"
    ],
    "p": 315.0,
    "a": true
   },
   {
    "o": [
     "6mm",
     "17cm"
    ],
    "p": 315.0,
    "a": true
   },
   {
    "o": [
     "8mm",
     "13.5cm"
    ],
    "p": 355.0,
    "a": true
   },
   {
    "o": [
     "8mm",
     "14cm"
    ],
    "p": 355.0,
    "a": true
   },
   {
    "o": [
     "8mm",
     "14.5cm"
    ],
    "p": 355.0,
    "a": true
   },
   {
    "o": [
     "8mm",
     "15cm"
    ],
    "p": 355.0,
    "a": true
   },
   {
    "o": [
     "8mm",
     "15.5cm"
    ],
    "p": 355.0,
    "a": true
   },
   {
    "o": [
     "8mm",
     "16cm"
    ],
    "p": 355.0,
    "a": true
   },
   {
    "o": [
     "8mm",
     "16.5cm"
    ],
    "p": 355.0,
    "a": true
   },
   {
    "o": [
     "8mm",
     "17cm"
    ],
    "p": 355.0,
    "a": true
   }
  ]
 },
 {
  "id": 7,
  "handle": "citrine-tube-bead-bracelet",
  "name": "Citrine Success Bracelet",
  "subtitle": "AAA Citrine tube beads",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": null,
  "price": 380.0,
  "priceMax": 380.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3900227377_474b.jpg?v=1725512216",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3900239123_eilz.jpg?v=1725512220",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3852729096_b31m.jpg?v=1725512224",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3900227355_mmg8.jpg?v=1725512228",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.4622396139_2em3.jpg?v=1725512231"
  ],
  "intentions": [
   "abundance",
   "energy"
  ],
  "badge": null,
  "gift": false,
  "blurb": "The merchant's stone, worn for confidence, warmth and abundance.",
  "forWho": "This bracelet cleanses and reenergizes, bringing vibrance and clarity and focus to the things that truly matter in your life.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "13cm",
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm",
     "19cm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "13cm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "14cm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "15cm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "16cm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "17cm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "18cm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "19cm"
    ],
    "p": 380.0,
    "a": true
   }
  ]
 },
 {
  "id": 8,
  "handle": "carnelian-bracelet",
  "name": "Carnelian Creative Fire Bracelet",
  "subtitle": "Carnelian · choose bead size",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": null,
  "price": 155.0,
  "priceMax": 215.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/carnalian.jpg?v=1725514694",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/carnalianq.jpg?v=1725514698",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/carnaliandd.jpg?v=1725514701",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/carnalian2.jpg?v=1725514703",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Carnelian_StretchyCordBracelet_TheStoneofCreativity.jpg?v=1725514707",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Carnelian_StretchyCordBracelet_TheStoneofCreativity2.jpg?v=1725514708"
  ],
  "intentions": [
   "energy"
  ],
  "badge": null,
  "gift": true,
  "blurb": "For momentum: the stone makers and founders reach for when they need a spark.",
  "forWho": "This bracelet has been crafted to aid the wearer in creativity and to bring a bit of grounding.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "13cm",
     "13.5cm",
     "14cm",
     "14.5cm",
     "15cm",
     "15.5cm",
     "16cm",
     "16.5cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "4mm",
     "6mm",
     "8mm",
     "10mm",
     "12mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "13cm",
     "4mm"
    ],
    "p": 155.0,
    "a": true
   },
   {
    "o": [
     "13cm",
     "6mm"
    ],
    "p": 175.0,
    "a": true
   },
   {
    "o": [
     "13cm",
     "8mm"
    ],
    "p": 195.0,
    "a": true
   },
   {
    "o": [
     "13cm",
     "10mm"
    ],
    "p": 205.0,
    "a": true
   },
   {
    "o": [
     "13cm",
     "12mm"
    ],
    "p": 215.0,
    "a": true
   },
   {
    "o": [
     "13.5cm",
     "4mm"
    ],
    "p": 155.0,
    "a": true
   },
   {
    "o": [
     "13.5cm",
     "6mm"
    ],
    "p": 175.0,
    "a": true
   },
   {
    "o": [
     "13.5cm",
     "8mm"
    ],
    "p": 195.0,
    "a": true
   },
   {
    "o": [
     "13.5cm",
     "10mm"
    ],
    "p": 205.0,
    "a": true
   },
   {
    "o": [
     "13.5cm",
     "12mm"
    ],
    "p": 215.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "4mm"
    ],
    "p": 155.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 175.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 195.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "10mm"
    ],
    "p": 205.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "12mm"
    ],
    "p": 215.0,
    "a": true
   },
   {
    "o": [
     "14.5cm",
     "4mm"
    ],
    "p": 155.0,
    "a": true
   },
   {
    "o": [
     "14.5cm",
     "6mm"
    ],
    "p": 175.0,
    "a": true
   },
   {
    "o": [
     "14.5cm",
     "8mm"
    ],
    "p": 195.0,
    "a": true
   },
   {
    "o": [
     "14.5cm",
     "10mm"
    ],
    "p": 205.0,
    "a": true
   },
   {
    "o": [
     "14.5cm",
     "12mm"
    ],
    "p": 215.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "4mm"
    ],
    "p": 155.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 175.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 195.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "10mm"
    ],
    "p": 205.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "12mm"
    ],
    "p": 215.0,
    "a": true
   },
   {
    "o": [
     "15.5cm",
     "4mm"
    ],
    "p": 155.0,
    "a": true
   },
   {
    "o": [
     "15.5cm",
     "6mm"
    ],
    "p": 175.0,
    "a": true
   },
   {
    "o": [
     "15.5cm",
     "8mm"
    ],
    "p": 195.0,
    "a": true
   },
   {
    "o": [
     "15.5cm",
     "10mm"
    ],
    "p": 205.0,
    "a": true
   },
   {
    "o": [
     "15.5cm",
     "12mm"
    ],
    "p": 215.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "4mm"
    ],
    "p": 155.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 175.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 195.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "10mm"
    ],
    "p": 205.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "12mm"
    ],
    "p": 215.0,
    "a": true
   },
   {
    "o": [
     "16.5cm",
     "4mm"
    ],
    "p": 155.0,
    "a": true
   },
   {
    "o": [
     "16.5cm",
     "6mm"
    ],
    "p": 175.0,
    "a": true
   },
   {
    "o": [
     "16.5cm",
     "8mm"
    ],
    "p": 195.0,
    "a": true
   },
   {
    "o": [
     "16.5cm",
     "10mm"
    ],
    "p": 205.0,
    "a": true
   },
   {
    "o": [
     "16.5cm",
     "12mm"
    ],
    "p": 215.0,
    "a": true
   }
  ]
 },
 {
  "id": 9,
  "handle": "watermelon-tourmaline-黑碧璽-stretchy-cord-bracelet-with-gold-tone-evil-eye-the-psychic-shield-stone",
  "name": "Tourmaline Psychic Shield Bracelet",
  "subtitle": "Watermelon Tourmaline · gold evil eye",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": null,
  "price": 375.0,
  "priceMax": 375.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/WatermelonTourmaline_StretchyCordBraceletwithGoldToneEvilEye_ThePsychicShieldStone.jpg?v=1725512900",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/WatermelonTourmaline_StretchyCordBraceletwithGoldToneEvilEye_ThePsychicShieldStone2.jpg?v=1725512903"
  ],
  "intentions": [
   "protection"
  ],
  "badge": "one-of-a-kind",
  "gift": false,
  "blurb": "The bodyguard stone: a boundary you can wear.",
  "forWho": "This bracelet has been crafted to aid the wearer as a psychic shield, bringing calm and increased awareness, mixed with a sense of self love and tenderness",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "13cm",
     "14cm",
     "15cm",
     "16cm",
     "17cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "13cm",
     "8mm"
    ],
    "p": 375.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 375.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 375.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 375.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 375.0,
    "a": true
   }
  ]
 },
 {
  "id": 10,
  "handle": "pearl-bracelet-gold-plated-spacers-evil-eye",
  "name": "Sea Blessing Pearl Bracelet",
  "subtitle": "Pearl · gold-plated evil eye",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": null,
  "price": 280.0,
  "priceMax": 280.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/PearlBracelet_GoldPlatedSpacerBeads_EvilEye_TheStoneOfSensuality4.jpg?v=1725514733",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/IMG_3498copy.jpg?v=1725514735",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/pearl1.jpg?v=1725514737",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/IMG_3501copy.jpg?v=1725514740",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/PearlBracelet_GoldPlatedSpacerBeads_EvilEye_TheStoneOfSensuality5.jpg?v=1725514743"
  ],
  "intentions": [
   "protection",
   "love"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Ocean-born calm with a guardian's eye.",
  "forWho": "For anyone who has been tough on themselves lately and wants to learn to love themselves again.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "13cm",
     "14cm",
     "15cm",
     "16cm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "13cm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "14cm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "15cm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "16cm"
    ],
    "p": 280.0,
    "a": true
   }
  ]
 },
 {
  "id": 11,
  "handle": "seven-chakras-8mm-version-healing-crystal-bracelet-choose-band-color",
  "name": "Seven Chakras Balance Bracelet",
  "subtitle": "8mm · choose your band stone",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": null,
  "price": 320.0,
  "priceMax": 375.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SevenChakraStoneBracelet-Tourmaline_LavaonSeleniteCleansingPlate_04d4bd95-7fb3-439c-bef4-7805e934daac.jpg?v=1725512260",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SevenChakraStoneBracelet-ClearQuartz_fba9a403-fcf5-44c3-a05d-c306ef4edbb1.jpg?v=1725512264",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SevenChakraStoneBracelet-LavaStone_39cda623-3533-4970-bc1b-e15dfd475398.jpg?v=1725512268",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SevenChakraStoneBracelet-SmokyQuartzRondelle_1570b929-5522-4725-a013-e96702fd0223.jpg?v=1725512270",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SevenChakraStoneBracelet-Tourmaline_LavaonSelenitePlate_8ffdc1d7-a60f-4621-8b17-cd2ad372f744.jpg?v=1725512274",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SevenChakraStoneBracelet-Tourmaline_bd7a4c6c-165b-4344-8579-fd29627ceeb6.jpg?v=1725512277"
  ],
  "intentions": [
   "grounding"
  ],
  "badge": null,
  "gift": false,
  "blurb": "All seven chakras on one wrist, the everyday alignment piece.",
  "forWho": "For anyone wanting to feel balanced and steady through busy days.",
  "options": [
   {
    "name": "Band Bead Type",
    "values": [
     "Black Tourmaline",
     "Clear Quartz",
     "Matte Clear Quartz",
     "Lava Stone",
     "Matte Onyx",
     "Smoky Quartz",
     "Watermelon Tourmaline"
    ]
   },
   {
    "name": "Wrist Size",
    "values": [
     "14.5cm",
     "15cm",
     "15.5cm",
     "16cm",
     "16.5cm",
     "17cm",
     "17.5cm",
     "18cm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Black Tourmaline",
     "14.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Black Tourmaline",
     "15cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Black Tourmaline",
     "15.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Black Tourmaline",
     "16cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Black Tourmaline",
     "16.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Black Tourmaline",
     "17cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Black Tourmaline",
     "17.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Black Tourmaline",
     "18cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Clear Quartz",
     "14.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Clear Quartz",
     "15cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Clear Quartz",
     "15.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Clear Quartz",
     "16cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Clear Quartz",
     "16.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Clear Quartz",
     "17cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Clear Quartz",
     "17.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Clear Quartz",
     "18cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Clear Quartz",
     "14.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Clear Quartz",
     "15cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Clear Quartz",
     "15.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Clear Quartz",
     "16cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Clear Quartz",
     "16.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Clear Quartz",
     "17cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Clear Quartz",
     "17.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Clear Quartz",
     "18cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Lava Stone",
     "14.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Lava Stone",
     "15cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Lava Stone",
     "15.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Lava Stone",
     "16cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Lava Stone",
     "16.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Lava Stone",
     "17cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Lava Stone",
     "17.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Lava Stone",
     "18cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Onyx",
     "14.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Onyx",
     "15cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Onyx",
     "15.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Onyx",
     "16cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Onyx",
     "16.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Onyx",
     "17cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Onyx",
     "17.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Matte Onyx",
     "18cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Smoky Quartz",
     "14.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Smoky Quartz",
     "15cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Smoky Quartz",
     "15.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Smoky Quartz",
     "16cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Smoky Quartz",
     "16.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Smoky Quartz",
     "17cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Smoky Quartz",
     "17.5cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Smoky Quartz",
     "18cm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "Watermelon Tourmaline",
     "14.5cm"
    ],
    "p": 375.0,
    "a": true
   },
   {
    "o": [
     "Watermelon Tourmaline",
     "15cm"
    ],
    "p": 375.0,
    "a": true
   },
   {
    "o": [
     "Watermelon Tourmaline",
     "15.5cm"
    ],
    "p": 375.0,
    "a": true
   },
   {
    "o": [
     "Watermelon Tourmaline",
     "16cm"
    ],
    "p": 375.0,
    "a": true
   },
   {
    "o": [
     "Watermelon Tourmaline",
     "16.5cm"
    ],
    "p": 375.0,
    "a": true
   },
   {
    "o": [
     "Watermelon Tourmaline",
     "17cm"
    ],
    "p": 375.0,
    "a": true
   },
   {
    "o": [
     "Watermelon Tourmaline",
     "17.5cm"
    ],
    "p": 375.0,
    "a": true
   },
   {
    "o": [
     "Watermelon Tourmaline",
     "18cm"
    ],
    "p": 375.0,
    "a": true
   }
  ]
 },
 {
  "id": 12,
  "handle": "rhodochrosite-菱錳礦-healing-crystal-stretchy-cord-bracelet-w-gold-tone-heart-the-stone-of-well-being-trauma",
  "name": "Rhodochrosite Inner Child Bracelet",
  "subtitle": "Rhodochrosite · gold heart",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": null,
  "price": 250.0,
  "priceMax": 325.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Rhodochrosite_HealingCrystalStretchyCordBraceletw_GoldToneHeart_THESTONEOFWELLBEING_TRAUMA.jpg?v=1725512351",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Rhodochrosite_HealingCrystalStretchyCordBraceletw_GoldToneHeart_THESTONEOFWELLBEING_TRAUMA1.jpg?v=1725512354"
  ],
  "intentions": [
   "love"
  ],
  "badge": null,
  "gift": false,
  "blurb": "The stone of self-compassion, for the tender places.",
  "forWho": "This bracelet will help bring repressed emotions to the surface to be acknowledged, addressed, and released, allowing for growth",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "13.5cm",
     "14cm",
     "14.5cm",
     "15cm",
     "15.5cm",
     "16cm",
     "16.5cm",
     "17cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "4mm",
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "13.5cm",
     "4mm"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "13.5cm",
     "6mm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "13.5cm",
     "8mm"
    ],
    "p": 325.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "4mm"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 325.0,
    "a": true
   },
   {
    "o": [
     "14.5cm",
     "4mm"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "14.5cm",
     "6mm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "14.5cm",
     "8mm"
    ],
    "p": 325.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "4mm"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 325.0,
    "a": true
   },
   {
    "o": [
     "15.5cm",
     "4mm"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "15.5cm",
     "6mm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "15.5cm",
     "8mm"
    ],
    "p": 325.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "4mm"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 325.0,
    "a": true
   },
   {
    "o": [
     "16.5cm",
     "4mm"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "16.5cm",
     "6mm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "16.5cm",
     "8mm"
    ],
    "p": 325.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "4mm"
    ],
    "p": 250.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 285.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 325.0,
    "a": true
   }
  ]
 },
 {
  "id": 13,
  "handle": "flower-cherry-blossom-agate-櫻花瑪瑙-pendant-necklace-the-stone-of-new-birth",
  "name": "Cherry Blossom Agate Necklace",
  "subtitle": "Flower Agate pendant",
  "cat": "jewellery",
  "sub": "necklaces",
  "style": null,
  "price": 360.0,
  "priceMax": 420.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Flower_CherryBlossom_Agate_PendantNecklace_TheStoneofNewBirth.jpg?v=1725513108"
  ],
  "intentions": [
   "new-beginnings",
   "love"
  ],
  "badge": "one-of-a-kind",
  "gift": true,
  "blurb": "Blossoms frozen in stone, for the chapter just beginning.",
  "forWho": "This necklace is great for your path to self discovery, new beginnings, and self exploration.",
  "options": [
   {
    "name": "Chain",
    "values": [
     "Small",
     "Medium",
     "Large"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Small"
    ],
    "p": 360.0,
    "a": true
   },
   {
    "o": [
     "Medium"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "Large"
    ],
    "p": 420.0,
    "a": true
   }
  ]
 },
 {
  "id": 14,
  "handle": "amber-necklace",
  "name": "Baltic Amber Necklace",
  "subtitle": "Mixed Baltic amber · titanium pyrite",
  "cat": "jewellery",
  "sub": "necklaces",
  "style": null,
  "price": 358.0,
  "priceMax": 438.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/AmberNecklace_MixedBalticAmber_Honey_Lemon_Cherry_Cognac_TitaniumPyriteSpacers.jpg?v=1725514757",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/amber5.jpg?v=1725514760",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/AmberNecklace_MixedBalticAmber_Honey_Lemon_Cherry_Cognac_TitaniumPyriteSpacers2.jpg?v=1725514762",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/amber3.jpg?v=1725514765",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/amber4.jpg?v=1725514768",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/amber1.jpg?v=1725514770"
  ],
  "intentions": [
   "energy",
   "protection"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Warm honey tones, like ancient sunlight against the skin.",
  "forWho": "This necklace cleanses spaces, places, and people as its constant warmth shields you from pain and negative energies.",
  "options": [
   {
    "name": "Length",
    "values": [
     "48cm",
     "54cm",
     "60cm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "48cm"
    ],
    "p": 358.0,
    "a": true
   },
   {
    "o": [
     "54cm"
    ],
    "p": 398.0,
    "a": true
   },
   {
    "o": [
     "60cm"
    ],
    "p": 438.0,
    "a": true
   }
  ]
 },
 {
  "id": 15,
  "handle": "labradorite-拉長石-chip-and-cross-dangle-earrings-the-shielding-stone",
  "name": "Labradorite Shield Earrings",
  "subtitle": "Labradorite chips · gold-plated loops",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 220.0,
  "priceMax": 220.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Labradorite_ChipandCross_DangleEarrings_TheShieldingStone.jpg?v=1725513606",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Labradorite_ChipandCross_DangleEarrings_TheShieldingStone2.jpg?v=1725513609",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Labradorite_ChipandCross_DangleEarrings_TheShieldingStone3.jpg?v=1725513612"
  ],
  "intentions": [
   "protection",
   "intuition"
  ],
  "badge": "one-of-a-kind",
  "gift": true,
  "blurb": "Flashes of aurora in the stone said to guard your energy.",
  "forWho": "For anyone wanting elegance with a sense of protection.",
  "options": [],
  "variants": []
 },
 {
  "id": 16,
  "handle": "pearl-珍珠-dangle-earrings-gold-plated-droplets-stone-of-sensuality",
  "name": "Pearl Droplet Earrings",
  "subtitle": "Pearl · gold-plated droplets",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 220.0,
  "priceMax": 220.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Pearl_DangleEarrings_GoldPlatedDroplets_StoneofSensuality.jpg?v=1725513509",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Pearl_DangleEarrings_GoldPlatedDroplets_StoneofSensuality2.jpg?v=1725513511"
  ],
  "intentions": [
   "love"
  ],
  "badge": "one-of-a-kind",
  "gift": true,
  "blurb": "Quiet elegance from the ocean's own stone.",
  "forWho": "For anyone who loves understated elegance with a gentle, loving energy.",
  "options": [],
  "variants": []
 },
 {
  "id": 17,
  "handle": "lapis-lazuli-青金石-stud-earrings-stone-of-truth-wisdom",
  "name": "Lapis Truth Studs",
  "subtitle": "Lapis Lazuli · everyday studs",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 170.0,
  "priceMax": 170.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/LapisLazuli_StudEarrings_StoneofTruth_Wisdom.jpg?v=1725513440",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/LapisLazuli_StudEarrings_StoneofTruth_Wisdom2.jpg?v=1725513442"
  ],
  "intentions": [
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Deep-sky lapis for speaking your truth, subtle enough for every day.",
  "forWho": "For anyone finding their inner voice and learning to speak their truth.",
  "options": [],
  "variants": []
 },
 {
  "id": 18,
  "handle": "love-relationships-tumbled-crystal-stone-intention-set-rose-quartz-carnelian-moonstone-clear-quartz-garnet",
  "name": "Love & Relationships Set",
  "subtitle": "Rose Quartz · Carnelian · Moonstone · Clear Quartz · Garnet",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 190.0,
  "priceMax": 190.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/LOVE_RELATIONSHIPS-INTENTIONSTUMBLEDSTONESET.png?v=1725512591",
   "images/p/love-set-2"
  ],
  "intentions": [
   "love"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Open-heart stones for deeper connection.",
  "forWho": "Ideal for anyone looking to attract a long-lasting loving relationship.",
  "options": [],
  "variants": []
 },
 {
  "id": 19,
  "handle": "anxiety-depression-tumbled-crystal-stone-intention-set-clear-quartz-moonstone-labradorite-amethyst-fluorite-rose-quartz",
  "name": "Calm Mind Set",
  "subtitle": "Clear Quartz · Moonstone · Labradorite · Amethyst · Fluorite · Rose Quartz",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 225.0,
  "priceMax": 225.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/ANTI-ANXIETY_DEPRESSION-INTENTIONSTUMBLEDSTONESET.png?v=1725512585",
   "images/p/calm-set-2"
  ],
  "intentions": [
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Six soothing stones for the days your thoughts won't sit still.",
  "forWho": "For anyone going through heavy or anxious days who wants a small, steady companion.",
  "options": [],
  "variants": []
 },
 {
  "id": 20,
  "handle": "sleep-enhancement-tumbled-crystal-stone-intention-set-red-jasper-amethyst-howlite-moonstone-labradorite",
  "name": "Deep Sleep Set",
  "subtitle": "Red Jasper · Amethyst · Howlite · Moonstone · Labradorite",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 190.0,
  "priceMax": 190.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SLEEPENHANCEMENT-INTENTIONSTUMBLEDSTONESET.jpg?v=1725512587",
   "images/p/sleep-set-2"
  ],
  "intentions": [
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "A bedside set for softer nights and quieter minds.",
  "forWho": "For anyone who wants calmer evenings and more restful sleep.",
  "options": [],
  "variants": []
 },
 {
  "id": 21,
  "handle": "copy-of-anger-management-tumbled-crystal-stone-intention-set-amethyst-blue-lace-agate-kambaba-jasper-moonstone-sodalite",
  "name": "Good Luck & Abundance Set",
  "subtitle": "Chrysoprase · Citrine · Jade · Moss Agate · Pyrite",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 250.0,
  "priceMax": 250.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/GOODLUCK-INTENTIONSTUMBLEDSTONESET.png?v=1725512445",
   "images/p/luck-set-2"
  ],
  "intentions": [
   "abundance"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Lucky stones for a fresh run of good fortune. A favourite for Lunar New Year.",
  "forWho": "For anyone ready to invite good luck, wealth and new opportunities.",
  "options": [],
  "variants": []
 },
 {
  "id": 22,
  "handle": "psychic-protection-tumbled-crystal-stone-intention-set-labradorite-smoky-quartz-sunstone-tigers-eye-tourmaline",
  "name": "Psychic Protection Set",
  "subtitle": "Labradorite · Selenite · Smoky Quartz · Sunstone · Tiger's Eye",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 225.0,
  "priceMax": 225.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/PSYCHICPROTECTION-INTENTIONSTUMBLEDSTONESET.png?v=1725512419",
   "images/p/protection-set-2"
  ],
  "intentions": [
   "protection"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Shielding stones for when the world feels loud.",
  "forWho": "For anyone who feels drained by other people's energy and wants courage and clarity.",
  "options": [],
  "variants": []
 },
 {
  "id": 23,
  "handle": "new-beginnings-tumbled-crystal-stone-intention-set-amazonite-charoite-chrysocolla-flower-agate-malachite",
  "name": "New Beginnings Set",
  "subtitle": "Amazonite · Botswana Agate · Charoite · Chrysocolla",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 225.0,
  "priceMax": 225.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/NEWBEGINNINGS-INTENTIONSTUMBLEDSTONESET.png?v=1725512423",
   "images/p/new-beginnings-set-2"
  ],
  "intentions": [
   "new-beginnings"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Five stones for fresh starts: new job, new home, new chapter.",
  "forWho": "Perfect for anyone experiencing changes, such as moving, ending a long-term relationship, starting a new job, or leaving a long-time position.",
  "options": [],
  "variants": []
 },
 {
  "id": 24,
  "handle": "strength-confidence-tumbled-crystal-stone-intention-set-amazonite-bloodstone-dragons-blood-red-jasper-tigers-eye",
  "name": "Strength & Confidence Set",
  "subtitle": "Amazonite · Bloodstone · Dragon's Blood · Red Jasper",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 190.0,
  "priceMax": 190.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/STRENGTH-INTENTIONSTUMBLEDSTONESET.png?v=1725512415"
  ],
  "intentions": [
   "energy"
  ],
  "badge": null,
  "gift": true,
  "blurb": "For powering through, and believing you can.",
  "forWho": "Ideal for anyone seeking strength and a renewed sense of confidence.",
  "options": [],
  "variants": []
 },
 {
  "id": 25,
  "handle": "study-concentration-tumbled-crystal-stone-intention-set-apatite-chrysocolla-clear-quartz-fluorite-lapis-lazuli",
  "name": "Study & Focus Set",
  "subtitle": "Apatite · Chrysocolla · Clear Quartz · Fluorite",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 190.0,
  "priceMax": 190.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/STUDY-INTENTIONSTUMBLEDSTONESET.png?v=1725512440",
   "images/p/study-set-2"
  ],
  "intentions": [
   "energy",
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "The exam-season set: clear head, steady focus.",
  "forWho": "Ideal for anyone needing assistance with studying and concentration for upcoming tests, exams, work-related projects, or major tasks.",
  "options": [],
  "variants": []
 },
 {
  "id": 26,
  "handle": "for-my-child-tumbled-crystal-stone-intention-set-amazonite-angelite-apatite-carnelian-rose-quartz-tigers-eye",
  "name": "For My Child Set",
  "subtitle": "Amazonite · Angelite · Apatite · Carnelian · Rose Quartz",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 225.0,
  "priceMax": 225.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/FORMYCHILD-INTENTIONSTUMBLEDSTONESET.png?v=1725512358",
   "images/p/child-set-2"
  ],
  "intentions": [
   "protection",
   "love"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Gentle protective stones, chosen with love for little ones.",
  "forWho": "Ideal for anyone with children, focusing on protecting and enhancing their mental and physical well-being.",
  "options": [],
  "variants": []
 },
 {
  "id": 27,
  "handle": "chakra-tumbled-stone-crystal-w-grounding-intention-set-clear-quartz-amethyst-lapis-lazuli-rose-quartz-citrine-tigers-eye-red-jasper-garnet",
  "name": "Seven Chakras Grounding Set",
  "subtitle": "Eight stones to balance all seven chakras",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 220.0,
  "priceMax": 220.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SEVENCHAKRAS_GROUNDING-INTENTIONSTUMBLEDSTONESET.png?v=1725512595",
   "images/p/chakras-set-2"
  ],
  "intentions": [
   "grounding"
  ],
  "badge": null,
  "gift": false,
  "blurb": "A complete chakra kit to come back to your body.",
  "forWho": "For anyone wanting to rebalance and feel grounded. A great first set.",
  "options": [],
  "variants": []
 },
 {
  "id": 28,
  "handle": "smudging-kit-deluxe-edition-sage-palo-santo-crystals-genuine-smudging-feather",
  "name": "Deluxe Smudge Kit",
  "subtitle": "White sage · Palo Santo · abalone shell · feather · 4 crystals",
  "cat": "cleansing",
  "sub": "sets",
  "style": null,
  "price": 590.0,
  "priceMax": 590.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SmudgingKit_Sage_PaloSanto_3copy.jpg?v=1725513986",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SmudgingKit_Sage_PaloSanto_copy.jpg?v=1725513989"
  ],
  "intentions": [
   "protection",
   "new-beginnings"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Everything to clear a home or welcome a new year, beautifully boxed.",
  "forWho": "For anyone moving house, starting fresh, or wanting to clear heavy energy from a space.",
  "options": [],
  "variants": []
 },
 {
  "id": 29,
  "handle": "selenite-natural-healing-thin-tower-master-cleansing-stone",
  "name": "Selenite Cleansing Tower",
  "subtitle": "The master cleansing stone",
  "cat": "cleansing",
  "sub": "selenite",
  "style": null,
  "price": 190.0,
  "priceMax": 375.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/ThinTowerSmallcopy.jpg?v=1725514498",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/ThinTowerSmall.4copy.jpg?v=1725514501",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/ThinTowerTall5copy.jpg?v=1725514503",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/ThinTowerTall6copy.jpg?v=1725514506"
  ],
  "intentions": [
   "calm",
   "grounding"
  ],
  "badge": null,
  "gift": false,
  "blurb": "Recharges your other crystals overnight. Every collection's first tool.",
  "forWho": "This healing energy thin tower is for anyone looking to bring cleansing into their lives.",
  "options": [
   {
    "name": "Size",
    "values": [
     "Small",
     "Medium",
     "Large"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Small"
    ],
    "p": 190.0,
    "a": false
   },
   {
    "o": [
     "Medium"
    ],
    "p": 300.0,
    "a": false
   },
   {
    "o": [
     "Large"
    ],
    "p": 375.0,
    "a": true
   }
  ]
 },
 {
  "id": 30,
  "handle": "selenite-natural-healing-hexagon-plate",
  "name": "Selenite Charging Plate",
  "subtitle": "Tree of Life or Chakras design",
  "cat": "cleansing",
  "sub": "selenite",
  "style": null,
  "price": 275.0,
  "priceMax": 275.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/IMG_3630_1.jpg?v=1725514582",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/IMG_3632_1.jpg?v=1725514585",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/IMG_3631_1.jpg?v=1725514589",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/IMG_3633_1.jpg?v=1725514593",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/IMG_3634_1.jpg?v=1725514597"
  ],
  "intentions": [
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Rest your jewelry on it overnight to cleanse and recharge.",
  "forWho": "This healing energy plate is for anyone looking to bring cleansing into their lives.",
  "options": [
   {
    "name": "Design",
    "values": [
     "Tree of Life",
     "Chakras"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Tree of Life"
    ],
    "p": 275.0,
    "a": true
   },
   {
    "o": [
     "Chakras"
    ],
    "p": 275.0,
    "a": true
   }
  ]
 },
 {
  "id": 31,
  "handle": "selenite-natural-healing-spiral-wand-master-cleansing-stone",
  "name": "Selenite Spiral Wand",
  "subtitle": "Natural selenite · three sizes",
  "cat": "cleansing",
  "sub": "selenite",
  "style": null,
  "price": 245.0,
  "priceMax": 375.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Selenite_NaturalHealingSpiralWand_Medium_2copy.jpg?v=1725514509",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Selenite_NaturalHealingSpiralWand_Medium_5.jpg?v=1725514512",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Selenite_NaturalHealingSpiralWand_Medium_4copy.jpg?v=1725514515"
  ],
  "intentions": [
   "calm",
   "protection"
  ],
  "badge": null,
  "gift": false,
  "blurb": "A cleansing wand for rituals and energy sweeps.",
  "forWho": "This healing energy spiral wand is for anyone looking to bring cleansing into their lives.",
  "options": [
   {
    "name": "Size",
    "values": [
     "Small",
     "Medium",
     "Large"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Small"
    ],
    "p": 245.0,
    "a": false
   },
   {
    "o": [
     "Medium"
    ],
    "p": 290.0,
    "a": true
   },
   {
    "o": [
     "Large"
    ],
    "p": 375.0,
    "a": false
   }
  ]
 },
 {
  "id": 32,
  "handle": "seasonal-and-holiday-healing-crystal-candles",
  "name": "Holiday Crystal Candle",
  "subtitle": "Limited edition · 5 festive scents",
  "cat": "candles",
  "sub": null,
  "style": null,
  "price": 350.0,
  "priceMax": 350.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Zen_Tranquility_-_RV_3.jpg?v=1751607949",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/FallIntoAppalachia.png?v=1751607949",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/ByTheHandful.png?v=1751607949",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/HolidayHoopla.png?v=1751607949",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Spice_EverythingNice.png?v=1751607949",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/SpicePatchHarvest.png?v=1751607949"
  ],
  "intentions": [
   "calm",
   "love"
  ],
  "badge": "festive",
  "gift": true,
  "blurb": "Winter spice and holiday warmth, hand-poured with a crystal inside. This season only.",
  "forWho": "For anyone who wants the season's cosiness in a candle, and a crystal to keep when it's burned.",
  "options": [
   {
    "name": "Scent",
    "values": [
     "Fall Into Appalachia",
     "By The Handful",
     "Holiday Hoopla",
     "Spice & Everything Nice",
     "Spice Patch Harvest"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Fall Into Appalachia"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "By The Handful"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Holiday Hoopla"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Spice & Everything Nice"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Spice Patch Harvest"
    ],
    "p": 350.0,
    "a": true
   }
  ]
 },
 {
  "id": 33,
  "handle": "best-candles-hong-kong",
  "name": "Signature Crystal Candle",
  "subtitle": "Our best-sellers · 5 scents",
  "cat": "candles",
  "sub": null,
  "style": null,
  "price": 350.0,
  "priceMax": 350.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/KashgarBazaar--InnerBlissDesigns-Cinnamon.png?v=1725511779",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/KashgarBazaar--InnerBlissDesigns-CANDLES.png?v=1725511793",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/KashgarBazaar-InnerBlissDesigns-InHands_335d7ad3-bf26-4723-add2-fbf9f8b67ddb.png?v=1725511807",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/KashgarBazaar--InnerBlissDesigns-Orange_Clove.png?v=1725511824",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Sparkling_Sunset_Delight_-_Inner_Bliss_-_Crystal_Candle.png?v=1751433537",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Sparkling_Sunset_Delight_-_Inner_Bliss_-_Crystal_Candle_-_Wood_Display.png?v=1751433539"
  ],
  "intentions": [
   "calm",
   "grounding"
  ],
  "badge": null,
  "gift": true,
  "blurb": "The candles that started it all: slow-burning, crystal-charged, poured in Mui Wo.",
  "forWho": "For anyone new to our candles. Start with the scents Hong Kong loves most.",
  "options": [
   {
    "name": "Scent",
    "values": [
     "Kashgar Bazaar",
     "Sparkling Sunset Delight",
     "Vixen's Embrace",
     "Bayou of the Dixie Spectre",
     "Turkish Delight"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Kashgar Bazaar"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Sparkling Sunset Delight"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Vixen's Embrace"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Bayou of the Dixie Spectre"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Turkish Delight"
    ],
    "p": 350.0,
    "a": true
   }
  ]
 },
 {
  "id": 34,
  "handle": "spiritual-intentions-healing-crystal-candle",
  "name": "Sacred Intentions Candle",
  "subtitle": "Ritual, meditation & sleep · 5 scents",
  "cat": "candles",
  "sub": null,
  "style": null,
  "price": 350.0,
  "priceMax": 350.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/SacredRituals-InnerBlissDesigns-SmudgeCandle.png?v=1725512194",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/NaturalSage_PaloSanto_InnerBliss.jpg?v=1725512196",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Serenity_in_Bloom_-_Inner_Bliss_-_Sandalwood_Rose_Candle.png?v=1751436083",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Serenity_in_Bloom_-_Inner_Bliss_-_Sandalwood_Rose_Candle_on_Wood.png?v=1751436085",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Serenity_in_Bloom_-_Inner_Bliss_-_Sandalwood_Rose_Candle_on_Wood_with_spice.png?v=1751436082",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Serenity_in_Bloom_-_Inner_Bliss_-_Sandalwood_Rose_Candle_in_Hands.png?v=1751436081"
  ],
  "intentions": [
   "new-beginnings",
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Light it, speak your intention, keep the crystal as your anchor.",
  "forWho": "For meditation, evening rituals and winding down before sleep.",
  "options": [
   {
    "name": "Scent",
    "values": [
     "Sacred Rituals",
     "Serenity in Bloom",
     "Whispers of A Dream",
     "Auric Cleanse",
     "Avena Leche con Miel"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Sacred Rituals"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Serenity in Bloom"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Whispers of A Dream"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Auric Cleanse"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Avena Leche con Miel"
    ],
    "p": 350.0,
    "a": true
   }
  ]
 },
 {
  "id": 35,
  "handle": "floral-citrus-healing-crystal-candles",
  "name": "Floral & Citrus Candle",
  "subtitle": "Uplifting blends · 5 scents",
  "cat": "candles",
  "sub": null,
  "style": null,
  "price": 350.0,
  "priceMax": 350.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Limoncello-InnerBlissDesigns-CandleinHands.png?v=1725511909",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Limoncello-InnerBlissDesigns-Candle.png?v=1725511922",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/HImalayan_High.png?v=1751442198",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Granada_s_Allure.png?v=1751441308",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Persephone_s_Awakening.png?v=1751441308",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Midnight_Blossom_-_Inner_Bliss_-_Healing_Candle.png?v=1751441051"
  ],
  "intentions": [
   "energy",
   "new-beginnings"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Bright florals and citrus for clean, lifted energy.",
  "forWho": "For anyone who wants a brighter, fresher mood at home.",
  "options": [
   {
    "name": "Scent",
    "values": [
     "Lemoncello Italiana",
     "Midnight Blossoms",
     "Granada's Allure",
     "Himalayan High",
     "Persephone's Awakening"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Lemoncello Italiana"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Midnight Blossoms"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Granada's Allure"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Himalayan High"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "Persephone's Awakening"
    ],
    "p": 350.0,
    "a": true
   }
  ]
 },
 {
  "id": 36,
  "handle": "hong-kong-artisan-incense-sticks",
  "name": "Hong Kong Artisan Incense",
  "subtitle": "8 sticks · 40-minute burn · 13 scents",
  "cat": "incense",
  "sub": null,
  "style": null,
  "price": 55.0,
  "priceMax": 55.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/StickIncense-BundleBurning-INNERBLISScopy.jpg?v=1762852247"
  ],
  "intentions": [
   "grounding",
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Hand-rolled in Hong Kong. Clears a room and settles the mind.",
  "forWho": "For anyone wanting a simple daily ritual. Also a lovely stocking filler.",
  "options": [
   {
    "name": "Scent",
    "values": [
     "Serenity in Bloom",
     "Kashgar Bazaar",
     "Citrus Blossom Veil",
     "Coastal Strolls",
     "Eden's Orchard",
     "Forget Me Knot",
     "Jasmine Filigree",
     "Midnight in Mumbai",
     "Mystic Shores",
     "Sticky Finger Bliss",
     "Stops Along the Darjeeling Express",
     "Sultan's Salutations",
     "Temple of Devotion"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Serenity in Bloom"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Kashgar Bazaar"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Citrus Blossom Veil"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Coastal Strolls"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Eden's Orchard"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Forget Me Knot"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Jasmine Filigree"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Midnight in Mumbai"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Mystic Shores"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Sticky Finger Bliss"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Stops Along the Darjeeling Express"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Sultan's Salutations"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Temple of Devotion"
    ],
    "p": 55.0,
    "a": true
   }
  ]
 },
 {
  "id": 37,
  "handle": "tumbled-crystal-stone-zodiac-set",
  "name": "Zodiac Crystal Set",
  "subtitle": "Five tumbled stones for your sign",
  "cat": "tumbled",
  "sub": "zodiac",
  "style": null,
  "price": 190.0,
  "priceMax": 190.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/ARIES.png?v=1725512394",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/TAURUS.png?v=1725512390",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/GEMINI.png?v=1725512386",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/CANCER.png?v=1725512383",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/LEO.png?v=1725512379",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/VIRGO.png?v=1725512375",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/LIBRA.png?v=1725512371",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SCORPIO.png?v=1725512366",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SAGITTARIUS.png?v=1725512362",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/CAPRICORN.png?v=1725512407",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/AQUARIUS.png?v=1725512403",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/PISCES.png?v=1725512399"
  ],
  "intentions": [
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Five tumbled stones matched to your sign. A birthday or stocking gift with meaning.",
  "forWho": "For every sign. Choose yours and see its five stones.",
  "options": [
   {
    "name": "Sign",
    "values": [
     "Aries",
     "Taurus",
     "Gemini",
     "Cancer",
     "Leo",
     "Virgo",
     "Libra",
     "Scorpio",
     "Sagittarius",
     "Capricorn",
     "Aquarius",
     "Pisces"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Aries"
    ],
    "p": 190.0,
    "a": true
   },
   {
    "o": [
     "Taurus"
    ],
    "p": 190.0,
    "a": true
   },
   {
    "o": [
     "Gemini"
    ],
    "p": 190.0,
    "a": true
   },
   {
    "o": [
     "Cancer"
    ],
    "p": 190.0,
    "a": true
   },
   {
    "o": [
     "Leo"
    ],
    "p": 190.0,
    "a": true
   },
   {
    "o": [
     "Virgo"
    ],
    "p": 190.0,
    "a": true
   },
   {
    "o": [
     "Libra"
    ],
    "p": 190.0,
    "a": true
   },
   {
    "o": [
     "Scorpio"
    ],
    "p": 190.0,
    "a": true
   },
   {
    "o": [
     "Sagittarius"
    ],
    "p": 190.0,
    "a": true
   },
   {
    "o": [
     "Capricorn"
    ],
    "p": 190.0,
    "a": true
   },
   {
    "o": [
     "Aquarius"
    ],
    "p": 190.0,
    "a": true
   },
   {
    "o": [
     "Pisces"
    ],
    "p": 190.0,
    "a": true
   }
  ],
  "optionImages": {
   "Aries": 0,
   "Taurus": 1,
   "Gemini": 2,
   "Cancer": 3,
   "Leo": 4,
   "Virgo": 5,
   "Libra": 6,
   "Scorpio": 7,
   "Sagittarius": 8,
   "Capricorn": 9,
   "Aquarius": 10,
   "Pisces": 11
  },
  "optionStones": {
   "Aries": "Citrine · Clear Quartz · Jade · Kyanite · Red Jasper",
   "Taurus": "Chrysocolla · Iolite · Rhodonite · Rose Quartz · Rutilated Quartz",
   "Gemini": "Amber · Apatite · Botswana Agate · Peach Moonstone · Selenite",
   "Cancer": "Agatized Coral · Blue Calcite · Moonstone · Ocean Jasper · Strawberry Quartz",
   "Leo": "Carnelian · Landscape Jasper · Mookaite Jasper · Pyrite · Sunstone",
   "Virgo": "Amazonite · Flower Agate · Moss Agate · Petrified Wood · Snowflake Obsidian",
   "Libra": "Chrysoprase · Green Aventurine · Lepidolite · Prehnite · Tourmalinated Quartz",
   "Scorpio": "Golden Healer Quartz · Howlite · Kambaba Jasper · Smoky Quartz · Unakite",
   "Sagittarius": "Charoite · Lapis Lazuli · Turquoise · Obsidian · Sodalite",
   "Capricorn": "Black Tourmaline · Fluorite · Garnet · Malachite · Tiger's Eye",
   "Aquarius": "Amethyst · Angelite · Fire Quartz (Red Hematoid) · Hematite · Dragon's Blood",
   "Pisces": "Aquamarine · Bloodstone · Blue Lace Agate · Crazy Lace Agate · Labradorite"
  }
 },
 {
  "handle": "anger-management-tumbled-crystal-stone-intention-set-amethyst-blue-lace-agate-kambaba-jasper-moonstone-sodalite",
  "name": "Anger & Self-Control Set",
  "subtitle": "Amethyst · Blue Lace Agate · Kambaba Jasper · Moonstone · Petrified Wood · Sodalite",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 225.0,
  "priceMax": 225.0,
  "images": [
   "images/p/anger-set-1",
   "images/p/anger-set-2"
  ],
  "intentions": [
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Six calming stones for keeping a cool head when emotions run high.",
  "forWho": "For anyone who wants to stay calm and in control when emotions run high.",
  "options": [],
  "variants": [],
  "id": 38
 },
 {
  "handle": "daily-tumbled-crystal-stone-intention-set-carnelian-malachite-tigers-eye-amethyst-black-tourmaline-moss-agate",
  "name": "Brighten Your Everyday Set",
  "subtitle": "Carnelian · Malachite · Tiger's Eye · Amethyst · Black Tourmaline · Moss Agate",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 225.0,
  "priceMax": 225.0,
  "images": [
   "images/p/brighten-set-1",
   "images/p/brighten-set-2"
  ],
  "intentions": [
   "energy",
   "protection"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Six cheerful stones for confidence, calm and a little luck, every day.",
  "forWho": "Ideal for anyone looking to add calmness, clarity, and positivity into their everyday lives.",
  "options": [],
  "variants": [],
  "id": 39
 },
 {
  "handle": "creativity-tumbled-crystal-stone-intention-set-apatite-carnelian-clear-quartz-kambaba-jasper-lapis-lazuli",
  "name": "Creativity & Inspiration Set",
  "subtitle": "Agatized Coral · Apatite · Carnelian · Clear Quartz · Kambaba Jasper · Lapis Lazuli",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 225.0,
  "priceMax": 225.0,
  "images": [
   "images/p/creativity-set-1",
   "images/p/creativity-set-2"
  ],
  "intentions": [
   "energy"
  ],
  "badge": null,
  "gift": true,
  "blurb": "For artists, writers and dreamers: six stones to get the ideas flowing.",
  "forWho": "Perfect for artists, writers, and musicians seeking to overcome writer's block and enhance their artistic inspiration.",
  "options": [],
  "variants": [],
  "id": 40
 },
 {
  "handle": "overcoming-fears-phobias-tumbled-crystal-stone-intention-set-bloodstone-dragons-blood-lapis-lazuli-rose-quartz-rutilated-quartz",
  "name": "Overcoming Fears Set",
  "subtitle": "Bloodstone · Dragon's Blood · Golden Healer Quartz · Lapis Lazuli · Rose Quartz · Rutilated Quartz",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 225.0,
  "priceMax": 225.0,
  "images": [
   "images/p/fears-set-1",
   "images/p/fears-set-2"
  ],
  "intentions": [
   "protection",
   "energy"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Six stones for courage, to face what feels too big.",
  "forWho": "For anyone who feels held back by fear and wants the courage to move forward.",
  "options": [],
  "variants": [],
  "id": 41
 },
 {
  "handle": "spiritual-guidance-connection-tumbled-crystal-stone-intention-set-angelite-golden-healer-iolite-kyanite-rutilated-quartz-super-seven-turquoise",
  "name": "Spiritual Guidance Set",
  "subtitle": "Angelite · Golden Healer Quartz · Iolite · Kyanite · Rutilated Quartz · Super Seven · Turquoise",
  "cat": "tumbled",
  "sub": "intention",
  "style": null,
  "price": 300.0,
  "priceMax": 300.0,
  "images": [
   "images/p/spiritual-set-1",
   "images/p/spiritual-set-2"
  ],
  "intentions": [
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Seven stones to deepen meditation, prayer and your spiritual path.",
  "forWho": "Ideal for anyone with blocked Crown or Third Eye chakras, those looking to grow in their faith or spirituality, or enhance their yoga and meditation sessions.",
  "options": [],
  "variants": [],
  "id": 42
 },
 {
  "handle": "gua-sha-facial-lifting-massage-tool",
  "name": "Crystal Gua Sha",
  "subtitle": "Seven crystals to choose from",
  "cat": "guasha",
  "sub": null,
  "style": null,
  "price": 90.0,
  "priceMax": 90.0,
  "images": [
   "images/p/gua-sha-1",
   "images/p/gua-sha-2",
   "images/p/gua-sha-3"
  ],
  "intentions": [
   "calm",
   "love"
  ],
  "badge": null,
  "gift": true,
  "blurb": "A smooth, cool crystal for a slow facial massage, morning or evening.",
  "forWho": "For anyone who wants a few calm minutes of self-care in their day.",
  "options": [
   {
    "name": "Stone",
    "values": [
     "Rose Quartz",
     "Carnelian",
     "Amethyst",
     "Clear Quartz",
     "Tiger's Eye",
     "Red Jasper",
     "Onyx"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Rose Quartz"
    ],
    "p": 90.0,
    "a": true
   },
   {
    "o": [
     "Carnelian"
    ],
    "p": 90.0,
    "a": true
   },
   {
    "o": [
     "Amethyst"
    ],
    "p": 90.0,
    "a": true
   },
   {
    "o": [
     "Clear Quartz"
    ],
    "p": 90.0,
    "a": true
   },
   {
    "o": [
     "Tiger's Eye"
    ],
    "p": 90.0,
    "a": true
   },
   {
    "o": [
     "Red Jasper"
    ],
    "p": 90.0,
    "a": true
   },
   {
    "o": [
     "Onyx"
    ],
    "p": 90.0,
    "a": true
   }
  ],
  "id": 43,
  "draft": true,
  "goodFor": "A slow self-care ritual",
  "story": "Gua sha is a traditional Chinese massage technique. With a cool crystal and a little face oil, a few minutes of skincare become a calming ritual."
 },
 {
  "handle": "amber-bracelet",
  "name": "Amber Sunlight Bracelet",
  "subtitle": "Amber",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 420.0,
  "priceMax": 420.0,
  "images": [
   "images/p/amber-bracelet-1",
   "images/p/amber-bracelet-2",
   "images/p/amber-bracelet-3"
  ],
  "intentions": [
   "energy",
   "protection"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Honey-coloured amber, warm on the skin, like a little sunlight you can wear.",
  "forWho": "For anyone who wants to feel lighter and more positive, and for anyone who loves warm, natural colours.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 420.0,
    "a": true
   }
  ],
  "goodFor": "Warmth, optimism and a gentle shield",
  "story": "Amber is tree resin, hardened over millions of years. It has long been worn as a warm, protective stone, said to lift the mood and bring light to heavy days.",
  "draft": true,
  "care": "Amber is soft and light: keep it away from perfume, hot water and hard knocks. Cleanse it with sage or Palo Santo smoke, or on selenite.",
  "id": 44
 },
 {
  "handle": "clear-quartz-bracelet",
  "name": "Clear Quartz Clarity Bracelet",
  "subtitle": "Clear Quartz",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 280.0,
  "priceMax": 280.0,
  "images": [
   "images/p/clear-quartz-bracelet-1",
   "images/p/clear-quartz-bracelet-2",
   "images/p/clear-quartz-bracelet-3"
  ],
  "intentions": [
   "intuition",
   "energy"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Crystal-clear quartz for a clear head, and the stone that amplifies every intention you set.",
  "forWho": "For anyone starting a new practice or facing a big decision. A good first crystal, too.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   }
  ],
  "goodFor": "Clarity, focus and amplifying your intentions",
  "story": "Clear quartz is known as the master healer. It is said to amplify energy and intention, which is why it sits beside so many other stones in our designs.",
  "draft": true,
  "id": 45
 },
 {
  "handle": "dark-jade-bracelet",
  "name": "Dark Jade Harmony Bracelet",
  "subtitle": "Dark green Jade · gold-tone tube bead",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 380.0,
  "priceMax": 380.0,
  "images": [
   "images/p/dark-jade-bracelet-1",
   "images/p/dark-jade-bracelet-2"
  ],
  "intentions": [
   "abundance",
   "grounding"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Deep green jade with a touch of gold, quiet and steady, for every day.",
  "forWho": "For anyone wanting more balance and steadiness, and a meaningful gift for a new job or a new home.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   }
  ],
  "goodFor": "Balance, good fortune and a calm heart",
  "story": "In Chinese tradition jade is the stone of harmony and good fortune, passed down through families and worn for protection. Its deep green is said to calm the heart.",
  "draft": true,
  "id": 46
 },
 {
  "handle": "fluorite-bracelet",
  "name": "Rainbow Fluorite Focus Bracelet",
  "subtitle": "Rainbow Fluorite",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 320.0,
  "priceMax": 320.0,
  "images": [
   "images/p/fluorite-bracelet-1",
   "images/p/fluorite-bracelet-2",
   "images/p/fluorite-bracelet-3"
  ],
  "intentions": [
   "energy",
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Bands of purple and green in one stone, for the days your thoughts need tidying.",
  "forWho": "For students and busy minds who want to stay focused and organised.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   }
  ],
  "goodFor": "Focus, order and a clear mind",
  "story": "Fluorite is known as the stone of positivity. Its purple and green bands are said to clear mental clutter and help you focus.",
  "draft": true,
  "care": "A softer stone: take it off for workouts, showers and swimming, and keep it away from perfume. Cleanse it with smoke or on selenite.",
  "id": 47
 },
 {
  "handle": "jade-bracelet",
  "name": "Jade Infinity Bracelet",
  "subtitle": "Jade · gold-tone infinity link",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 380.0,
  "priceMax": 380.0,
  "images": [
   "images/p/jade-bracelet-1",
   "images/p/jade-bracelet-2"
  ],
  "intentions": [
   "abundance",
   "love"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Soft green jade around our infinity symbol: a small promise you can wear.",
  "forWho": "For anyone celebrating a bond that lasts. A lovely gift for a partner, a friend or a mother.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   }
  ],
  "goodFor": "Lasting love, luck and harmony",
  "story": "The infinity link echoes our logo and stands for a bond without end. It is carried by jade, the stone of harmony and good fortune in Chinese tradition.",
  "draft": true,
  "id": 48
 },
 {
  "handle": "jade-lapis-bracelet",
  "name": "Jade & Lapis Bracelet",
  "subtitle": "Jade · Lapis Lazuli · silver-tone spacers",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 380.0,
  "priceMax": 380.0,
  "images": [
   "images/p/jade-lapis-bracelet-1",
   "images/p/jade-lapis-bracelet-2"
  ],
  "intentions": [
   "abundance",
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Fresh green jade with a single deep-blue lapis bead at its heart.",
  "forWho": "For anyone looking for calm and confidence in equal measure.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   }
  ],
  "goodFor": "Harmony, wisdom and speaking your truth",
  "story": "Jade brings harmony and good fortune, and lapis lazuli, the stone of truth and wisdom, helps you say what you mean. Together they pair a calm heart with a clear voice.",
  "draft": true,
  "id": 49
 },
 {
  "handle": "kyanite-bracelet",
  "name": "Kyanite Calm Bracelet",
  "subtitle": "Kyanite · silver-tone Buddha bead",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 380.0,
  "priceMax": 380.0,
  "images": [
   "images/p/kyanite-bracelet-1"
  ],
  "intentions": [
   "calm",
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Deep blue kyanite with a small Buddha bead, a reminder to pause and breathe.",
  "forWho": "For anyone who meditates, or wants a quiet anchor through a busy day.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   }
  ],
  "goodFor": "Calm, meditation and clear communication",
  "story": "Kyanite is said to calm the mind and open communication, and it is one of the few stones believed never to hold on to negative energy.",
  "draft": true,
  "id": 50
 },
 {
  "handle": "labradorite-bracelet",
  "name": "Labradorite Shield Bracelet",
  "subtitle": "Labradorite · silver-tone spacers",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 320.0,
  "priceMax": 320.0,
  "images": [
   "images/p/labradorite-bracelet-1",
   "images/p/labradorite-bracelet-2",
   "images/p/labradorite-bracelet-3"
  ],
  "intentions": [
   "protection",
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Grey labradorite that flashes blue in the light, to guard your energy.",
  "forWho": "For empaths and anyone going through change who wants to feel protected.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   }
  ],
  "goodFor": "Protection, intuition and change",
  "story": "Labradorite is known as the shielding stone. Its flashes of blue and gold are said to protect your energy and strengthen your intuition.",
  "draft": true,
  "id": 51
 },
 {
  "handle": "lapis-bracelet",
  "name": "Lapis Truth Bracelet",
  "subtitle": "Lapis Lazuli",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 320.0,
  "priceMax": 320.0,
  "images": [
   "images/p/lapis-bracelet-1",
   "images/p/lapis-bracelet-2",
   "images/p/lapis-bracelet-3"
  ],
  "intentions": [
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Deep-sky lapis lazuli, flecked with gold, for speaking your truth.",
  "forWho": "For anyone finding their inner voice and learning to speak up for themselves.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   }
  ],
  "goodFor": "Truth, wisdom and self-expression",
  "story": "Lapis lazuli has been treasured for thousands of years as the stone of truth and wisdom. It is said to support honest communication and self-awareness.",
  "draft": true,
  "care": "A softer stone: take it off for workouts, showers and swimming, and keep it away from perfume. Cleanse it with smoke or on selenite.",
  "id": 52
 },
 {
  "handle": "malachite-bracelet",
  "name": "Malachite Heart Bracelet",
  "subtitle": "Malachite · heart charm",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 350.0,
  "priceMax": 350.0,
  "images": [
   "images/p/malachite-bracelet-1",
   "images/p/malachite-bracelet-2",
   "images/p/malachite-bracelet-3",
   "images/p/malachite-bracelet-4"
  ],
  "intentions": [
   "protection",
   "new-beginnings"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Swirling green malachite with a small heart charm, for courage when life changes.",
  "forWho": "For travellers and anyone stepping into a new chapter.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   }
  ],
  "goodFor": "Protection, change and growth",
  "story": "Malachite is known as the traveller's protection stone and the stone of transformation. Its bands are said to absorb negative energy and carry you through change.",
  "draft": true,
  "care": "Keep it dry: water and salt dull this stone. Take it off for showers and swimming, and cleanse it with sage or Palo Santo smoke, or on selenite.",
  "id": 53
 },
 {
  "handle": "malachite-pyrite-bracelet",
  "name": "Malachite & Pyrite Abundance Bracelet",
  "subtitle": "Malachite · Pyrite",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 350.0,
  "priceMax": 350.0,
  "images": [
   "images/p/malachite-pyrite-bracelet-1",
   "images/p/malachite-pyrite-bracelet-2",
   "images/p/malachite-pyrite-bracelet-3"
  ],
  "intentions": [
   "abundance",
   "protection"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Green malachite and golden pyrite, a bold pairing for growth and good fortune.",
  "forWho": "For founders and anyone building something new who wants confidence and a little luck.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   }
  ],
  "goodFor": "Abundance, confidence and protection",
  "story": "Pyrite, also called fool's gold, is a classic stone of abundance and willpower. Paired with malachite, the stone of transformation, it is said to protect and attract.",
  "draft": true,
  "care": "Keep it dry: water and salt dull this stone. Take it off for showers and swimming, and cleanse it with sage or Palo Santo smoke, or on selenite.",
  "id": 54
 },
 {
  "handle": "rabbit-hair-quartz-bracelet",
  "name": "Rabbit Hair Quartz Bracelet",
  "subtitle": "Rabbit Hair Rutilated Quartz",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 420.0,
  "priceMax": 420.0,
  "images": [
   "images/p/rabbit-hair-quartz-bracelet-1",
   "images/p/rabbit-hair-quartz-bracelet-2"
  ],
  "intentions": [
   "energy",
   "abundance"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Fine golden threads inside clear quartz, delicate and full of light.",
  "forWho": "For anyone who wants a quiet boost of energy, and a piece that looks different in every light.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 420.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 420.0,
    "a": true
   }
  ],
  "goodFor": "Energy, clarity and manifesting",
  "story": "Rabbit hair quartz is clear quartz with very fine threads of rutile inside. It is said to amplify energy and intention, and to help turn ideas into action.",
  "draft": true,
  "id": 55
 },
 {
  "handle": "red-jasper-amethyst-bracelet",
  "name": "Red Jasper & Amethyst Bracelet",
  "subtitle": "Red Jasper · Amethyst",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 280.0,
  "priceMax": 280.0,
  "images": [
   "images/p/red-jasper-amethyst-bracelet-1"
  ],
  "intentions": [
   "grounding",
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Earthy red jasper and soft purple amethyst: strength and calm on one wrist.",
  "forWho": "For anyone juggling a lot who wants to stay grounded without losing their calm.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   }
  ],
  "goodFor": "Grounding, steady energy and calm",
  "story": "Red jasper, the stone of endurance, is said to ground and steady you. Amethyst brings calm and helps quiet a busy mind.",
  "draft": true,
  "id": 56
 },
 {
  "handle": "rose-quartz-bracelet",
  "name": "Rose Quartz Gentle Heart Bracelet",
  "subtitle": "Rose Quartz",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 280.0,
  "priceMax": 280.0,
  "images": [
   "images/p/rose-quartz-bracelet-1"
  ],
  "intentions": [
   "love"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Soft pink rose quartz, the stone of the heart, for kindness inside and out.",
  "forWho": "For anyone learning to be gentler with themselves, and a sweet gift for someone you love.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   }
  ],
  "goodFor": "Self-love, kindness and connection",
  "story": "Rose quartz is the stone of unconditional love. It is said to open the heart to compassion, for others and for yourself.",
  "draft": true,
  "id": 57
 },
 {
  "handle": "rutilated-quartz-bracelet",
  "name": "Rutilated Quartz Bracelet",
  "subtitle": "Rutilated Quartz · rainbow with mother of pearl, or clear with a gold-tone hamsa",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 450.0,
  "priceMax": 450.0,
  "images": [
   "images/p/rutilated-quartz-bracelet-1",
   "images/p/rutilated-quartz-bracelet-2",
   "images/p/rutilated-quartz-bracelet-3",
   "images/p/rutilated-quartz-bracelet-4"
  ],
  "intentions": [
   "energy",
   "abundance",
   "protection"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Light-filled rutilated quartz in two designs: rainbow tones with mother of pearl, or clear quartz with a sparkling hamsa hand.",
  "forWho": "For anyone who loves a statement piece with meaning, and for bold new plans.",
  "options": [
   {
    "name": "Design",
    "values": [
     "Rainbow",
     "Hamsa"
    ]
   },
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Rainbow",
     "14cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Rainbow",
     "14cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Rainbow",
     "15cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Rainbow",
     "15cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Rainbow",
     "16cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Rainbow",
     "16cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Rainbow",
     "17cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Rainbow",
     "17cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Rainbow",
     "18cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Rainbow",
     "18cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Hamsa",
     "14cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Hamsa",
     "14cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Hamsa",
     "15cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Hamsa",
     "15cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Hamsa",
     "16cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Hamsa",
     "16cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Hamsa",
     "17cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Hamsa",
     "17cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Hamsa",
     "18cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "Hamsa",
     "18cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   }
  ],
  "goodFor": "Energy, abundance and protection",
  "story": "Rutilated quartz is known as the divinity stone: clear quartz with fine needles of rutile inside, said to amplify energy and help intentions take shape. The hamsa hand with its evil eye is a sign of protection in many cultures.",
  "draft": true,
  "optionImages": {
   "Rainbow": 0,
   "Hamsa": 2
  },
  "id": 58
 },
 {
  "handle": "sandalwood-bracelet",
  "name": "Sandalwood Calm Bracelet",
  "subtitle": "Sandalwood beads",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 280.0,
  "priceMax": 280.0,
  "images": [
   "images/p/sandalwood-bracelet-1",
   "images/p/sandalwood-bracelet-2",
   "images/p/sandalwood-bracelet-3"
  ],
  "intentions": [
   "calm",
   "grounding"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Warm sandalwood beads with a soft natural scent, made for slow breaths.",
  "forWho": "For anyone who meditates, or wants a calming ritual they can take everywhere.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 280.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 280.0,
    "a": true
   }
  ],
  "goodFor": "Calm, meditation and grounding",
  "story": "Sandalwood has been used in meditation and prayer for centuries. Its gentle scent is said to calm the mind and ground your energy.",
  "draft": true,
  "care": "Wood soaks up water and oils, so keep it dry and away from perfume, and the scent lasts longer. Cleanse it with smoke or on selenite.",
  "id": 60
 },
 {
  "handle": "super-seven-bracelet",
  "name": "Super Seven Awakening Bracelet",
  "subtitle": "Super Seven · silver-tone woven tube",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 450.0,
  "priceMax": 450.0,
  "images": [
   "images/p/super-seven-bracelet-1",
   "images/p/super-seven-bracelet-2"
  ],
  "intentions": [
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Purple, clear and red tones in one stone, with a woven silver-tone tube.",
  "forWho": "For anyone deepening a spiritual practice, meditation or energy work.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 450.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 450.0,
    "a": true
   }
  ],
  "goodFor": "Spiritual growth and intuition",
  "story": "Super seven holds seven minerals in one stone, among them amethyst, clear quartz and rutile. It is known as the stone of spiritual awakening.",
  "draft": true,
  "id": 61
 },
 {
  "handle": "tourmaline-carnelian-bracelet",
  "name": "Tourmaline & Carnelian Bracelet",
  "subtitle": "Black Tourmaline · Carnelian",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 320.0,
  "priceMax": 320.0,
  "images": [
   "images/p/tourmaline-carnelian-bracelet-1",
   "images/p/tourmaline-carnelian-bracelet-2"
  ],
  "intentions": [
   "protection",
   "energy"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Black tourmaline to shield, carnelian to spark: protection with a little fire.",
  "forWho": "For anyone stepping out of their comfort zone who wants to feel safe and brave.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   }
  ],
  "goodFor": "Protection, courage and motivation",
  "story": "Black tourmaline is one of the best-known protection stones. Carnelian, the stone of creativity, is said to bring courage and motivation.",
  "draft": true,
  "id": 62
 },
 {
  "handle": "turquoise-bracelet",
  "name": "Turquoise Sky Bracelet",
  "subtitle": "Turquoise · silver-tone spacers",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 350.0,
  "priceMax": 350.0,
  "images": [
   "images/p/turquoise-bracelet-1",
   "images/p/turquoise-bracelet-2"
  ],
  "intentions": [
   "protection",
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Sky-blue turquoise, one of the oldest protective stones, light enough for every day.",
  "forWho": "For travellers and anyone who wants a calm, protective piece.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "14cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "14cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "15cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "6mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   }
  ],
  "goodFor": "Protection, calm and communication",
  "story": "Turquoise has been worn as a protective amulet for thousands of years, especially by travellers. It is said to calm the mind and support honest communication.",
  "draft": true,
  "care": "A softer stone: take it off for workouts, showers and swimming, and keep it away from perfume. Cleanse it with smoke or on selenite.",
  "id": 63
 },
 {
  "handle": "mens-black-tourmaline-bracelet",
  "name": "Men's Black Tourmaline Shield Bracelet",
  "subtitle": "Black Tourmaline · raw tourmaline centre stone",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 380.0,
  "priceMax": 380.0,
  "images": [
   "images/p/mens-black-tourmaline-bracelet-1",
   "images/p/mens-black-tourmaline-bracelet-2"
  ],
  "intentions": [
   "protection",
   "grounding"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Polished black tourmaline around a raw tourmaline crystal. Strong, simple, protective.",
  "forWho": "For men who want a grounded, protective piece. A meaningful gift for him.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "16cm",
     "17cm",
     "18cm",
     "19cm",
     "20cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "8mm",
     "10mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "10mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "10mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "10mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "19cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "19cm",
     "10mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "20cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "20cm",
     "10mm"
    ],
    "p": 380.0,
    "a": true
   }
  ],
  "goodFor": "Protection, grounding and boundaries",
  "story": "Black tourmaline is the protection stone. It is said to absorb negative energy and help you keep healthy boundaries, at work and at home.",
  "draft": true,
  "men": true,
  "id": 64
 },
 {
  "handle": "mens-kyanite-bracelet",
  "name": "Men's Kyanite Om Bracelet",
  "subtitle": "Kyanite · silver-tone Om bead",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 380.0,
  "priceMax": 380.0,
  "images": [
   "images/p/mens-kyanite-bracelet-1",
   "images/p/mens-kyanite-bracelet-2"
  ],
  "intentions": [
   "calm",
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Deep blue kyanite with an Om bead, for steady calm in a busy life.",
  "forWho": "For men who meditate or want a quiet reminder to slow down. A thoughtful gift for him.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "16cm",
     "17cm",
     "18cm",
     "19cm",
     "20cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "8mm",
     "10mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "10mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "10mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "10mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "19cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "19cm",
     "10mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "20cm",
     "8mm"
    ],
    "p": 380.0,
    "a": true
   },
   {
    "o": [
     "20cm",
     "10mm"
    ],
    "p": 380.0,
    "a": true
   }
  ],
  "goodFor": "Calm, focus and clear communication",
  "story": "Kyanite is said to calm the mind and support clear communication. Om is the sound chanted at the start and end of meditation.",
  "draft": true,
  "men": true,
  "id": 65
 },
 {
  "handle": "mens-obsidian-bracelet",
  "name": "Men's Obsidian Bracelet",
  "subtitle": "Obsidian · grey stone · silver-tone tube bead",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 320.0,
  "priceMax": 320.0,
  "images": [
   "images/p/mens-obsidian-bracelet-1",
   "images/p/mens-obsidian-bracelet-2"
  ],
  "intentions": [
   "protection",
   "grounding"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Glossy black obsidian with soft grey stones and a silver-tone tube bead.",
  "forWho": "For men who want a protective, grounding piece that goes with everything.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "16cm",
     "17cm",
     "18cm",
     "19cm",
     "20cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "8mm",
     "10mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "10mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "10mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "10mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "19cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "19cm",
     "10mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "20cm",
     "8mm"
    ],
    "p": 320.0,
    "a": true
   },
   {
    "o": [
     "20cm",
     "10mm"
    ],
    "p": 320.0,
    "a": true
   }
  ],
  "goodFor": "Protection, grounding and self-reflection",
  "story": "Obsidian is volcanic glass, known as the mirror stone. It is said to shield against negativity and help you see yourself honestly.",
  "draft": true,
  "men": true,
  "id": 66
 },
 {
  "handle": "mens-smoky-quartz-bracelet",
  "name": "Men's Smoky Quartz Grounding Bracelet",
  "subtitle": "Smoky Quartz · gold-tone cube spacers",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "designer",
  "price": 350.0,
  "priceMax": 350.0,
  "images": [
   "images/p/mens-smoky-quartz-bracelet-1",
   "images/p/mens-smoky-quartz-bracelet-2"
  ],
  "intentions": [
   "grounding",
   "protection"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Smoky quartz with gold-tone cubes, warm and understated.",
  "forWho": "For men who carry a lot and want to stay grounded. A good everyday gift for him.",
  "options": [
   {
    "name": "Wrist Size",
    "values": [
     "16cm",
     "17cm",
     "18cm",
     "19cm",
     "20cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "8mm",
     "10mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "16cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "16cm",
     "10mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "17cm",
     "10mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "18cm",
     "10mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "19cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "19cm",
     "10mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "20cm",
     "8mm"
    ],
    "p": 350.0,
    "a": true
   },
   {
    "o": [
     "20cm",
     "10mm"
    ],
    "p": 350.0,
    "a": true
   }
  ],
  "goodFor": "Grounding, calm and letting go of stress",
  "story": "Smoky quartz is known as the grounding stone. It is said to help release stress and bring you back to the present.",
  "draft": true,
  "men": true,
  "id": 67
 },
 {
  "handle": "diy-bracelet",
  "name": "Design-Your-Own Bracelet",
  "subtitle": "Moonstone or Rhodochrosite · your choice of charm",
  "cat": "jewellery",
  "sub": "bracelets",
  "style": "diy",
  "price": 280.0,
  "priceMax": 450.0,
  "images": [
   "images/p/diy-bracelet-1",
   "images/p/diy-bracelet-2",
   "images/p/diy-bracelet-3",
   "images/p/diy-bracelet-4",
   "images/p/diy-bracelet-5",
   "images/p/diy-bracelet-6",
   "images/p/diy-bracelet-7"
  ],
  "intentions": [
   "love",
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Choose moonstone or rhodochrosite, then a charm, and we make the bracelet for you in Mui Wo.",
  "forWho": "For anyone who wants a piece that is truly theirs, and for a personal gift.",
  "options": [
   {
    "name": "Stone",
    "values": [
     "Moonstone",
     "Rhodochrosite"
    ]
   },
   {
    "name": "Wrist Size",
    "values": [
     "14cm",
     "15cm",
     "16cm",
     "17cm",
     "18cm"
    ]
   },
   {
    "name": "Bead Size",
    "values": [
     "6mm",
     "8mm"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Moonstone",
     "14cm",
     "6mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Moonstone",
     "14cm",
     "8mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Moonstone",
     "15cm",
     "6mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Moonstone",
     "15cm",
     "8mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Moonstone",
     "16cm",
     "6mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Moonstone",
     "16cm",
     "8mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Moonstone",
     "17cm",
     "6mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Moonstone",
     "17cm",
     "8mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Moonstone",
     "18cm",
     "6mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Moonstone",
     "18cm",
     "8mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Rhodochrosite",
     "14cm",
     "6mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Rhodochrosite",
     "14cm",
     "8mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Rhodochrosite",
     "15cm",
     "6mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Rhodochrosite",
     "15cm",
     "8mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Rhodochrosite",
     "16cm",
     "6mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Rhodochrosite",
     "16cm",
     "8mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Rhodochrosite",
     "17cm",
     "6mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Rhodochrosite",
     "17cm",
     "8mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Rhodochrosite",
     "18cm",
     "6mm"
    ],
    "p": null,
    "a": true
   },
   {
    "o": [
     "Rhodochrosite",
     "18cm",
     "8mm"
    ],
    "p": null,
    "a": true
   }
  ],
  "goodFor": "Intuition, self-love and new beginnings",
  "story": "Moonstone, the stone of new beginnings, is said to support intuition and emotional balance. Rhodochrosite, the stone of well-being, is said to open the heart to self-love. The photos show some of the charms you can choose from.",
  "draft": true,
  "optionImages": {
   "Rhodochrosite": 0,
   "Moonstone": 1
  },
  "quote": true,
  "id": 68
 },
 {
  "handle": "flower-of-life-necklace",
  "name": "Flower of Life Necklace",
  "subtitle": "Sacred geometry pendant",
  "cat": "jewellery",
  "sub": "necklaces",
  "style": null,
  "price": null,
  "priceMax": null,
  "images": [
   "images/p/flower-of-life-necklace-1"
  ],
  "intentions": [
   "grounding",
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "The Flower of Life, one of the oldest sacred symbols, as a delicate pendant.",
  "forWho": "For anyone drawn to sacred geometry, and a meaningful gift for someone starting a spiritual path.",
  "options": [],
  "variants": [],
  "goodFor": "Connection, harmony and balance",
  "story": "The Flower of Life is made of overlapping circles that form one perfect pattern. Found in temples around the world, it stands for the connection of all life.",
  "draft": true,
  "id": 69
 },
 {
  "handle": "sri-yantra-necklace",
  "name": "Sri Yantra Necklace",
  "subtitle": "Sacred geometry pendant",
  "cat": "jewellery",
  "sub": "necklaces",
  "style": null,
  "price": null,
  "priceMax": null,
  "images": [
   "images/p/sri-yantra-necklace-1"
  ],
  "intentions": [
   "abundance",
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "The Sri Yantra, a sacred symbol for manifesting, as a pendant to wear every day.",
  "forWho": "For anyone setting big intentions who wants a daily reminder of them.",
  "options": [],
  "variants": [],
  "goodFor": "Manifesting, focus and abundance",
  "story": "The Sri Yantra is formed by nine interlocking triangles around a central point. In Hindu tradition it is used in meditation and is said to attract abundance.",
  "draft": true,
  "id": 70
 },
 {
  "handle": "malachite-necklace",
  "name": "Malachite Pendant Necklace",
  "subtitle": "Malachite pendant",
  "cat": "jewellery",
  "sub": "necklaces",
  "style": null,
  "price": null,
  "priceMax": null,
  "images": [
   "images/p/malachite-necklace-1"
  ],
  "intentions": [
   "protection",
   "new-beginnings"
  ],
  "badge": null,
  "gift": true,
  "blurb": "A bold slice of banded malachite, each pendant with its own pattern.",
  "forWho": "For anyone in a season of change, and for travellers.",
  "options": [],
  "variants": [],
  "goodFor": "Protection, transformation and growth",
  "story": "Malachite is known as the traveller's protection stone and the stone of transformation. No two pendants have the same bands.",
  "draft": true,
  "care": "Keep it dry: water and salt dull this stone. Take it off for showers and swimming, and cleanse it with sage or Palo Santo smoke, or on selenite.",
  "id": 71
 },
 {
  "handle": "white-sage",
  "name": "White Sage Smudge Bundle",
  "subtitle": "Hand-tied white sage · small or large pack",
  "cat": "cleansing",
  "sub": "sage",
  "style": null,
  "price": 40.0,
  "priceMax": 80.0,
  "images": [
   "images/p/white-sage-1"
  ],
  "intentions": [
   "protection",
   "new-beginnings"
  ],
  "badge": null,
  "gift": true,
  "blurb": "A hand-tied bundle of white sage to clear your home, your crystals and your mind.",
  "forWho": "For anyone moving house, starting fresh, or clearing heavy energy after a hard week.",
  "options": [
   {
    "name": "Size",
    "values": [
     "Small Pack",
     "Large Pack"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Small Pack"
    ],
    "p": 40.0,
    "a": true
   },
   {
    "o": [
     "Large Pack"
    ],
    "p": 80.0,
    "a": true
   }
  ],
  "goodFor": "Clearing a space and fresh starts",
  "story": "Burning white sage, or smudging, is a cleansing ritual with deep roots in the Indigenous traditions of North America. Light the tip, set an intention and let the smoke move through the room.",
  "draft": true,
  "care": "Light the tip, let the flame go out and let the smoke drift through the room. Rest it in a fireproof dish, keep a window open and never leave it burning.",
  "id": 72
 },
 {
  "handle": "palo-santo",
  "name": "Palo Santo Sticks",
  "subtitle": "Palo Santo wood",
  "cat": "cleansing",
  "sub": "palo-santo",
  "style": null,
  "price": 85.0,
  "priceMax": 85.0,
  "images": [
   "images/p/palo-santo-1"
  ],
  "intentions": [
   "calm",
   "protection"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Holy wood with a sweet, woody scent, to clear a room and settle the mind.",
  "forWho": "For anyone who wants a gentle daily cleansing ritual, and for recharging crystals.",
  "options": [],
  "variants": [],
  "goodFor": "Calm, cleansing and a sweet, woody scent",
  "story": "Palo Santo, Spanish for holy wood, comes from a tree in South America. It is traditionally burned to cleanse a space and invite calm.",
  "draft": true,
  "care": "Light the tip, let the flame go out and let the smoke drift through the room. Rest it in a fireproof dish, keep a window open and never leave it burning.",
  "id": 73
 },
 {
  "handle": "ritual-tea",
  "name": "Ritual Tea",
  "subtitle": "Eight handmade blends",
  "cat": "tea",
  "sub": null,
  "style": null,
  "price": 55.0,
  "priceMax": 55.0,
  "images": [
   "images/p/tea-1",
   "images/p/tea-2",
   "images/p/tea-3"
  ],
  "intentions": [
   "calm",
   "energy"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Handmade blends for every mood, from Keep Calm and Fast Asleep to Energy & Focus.",
  "forWho": "For anyone who wants a small daily ritual, and a lovely stocking filler.",
  "options": [
   {
    "name": "Blend",
    "values": [
     "Light & Fresh",
     "Keep Calm",
     "Skin & Beauty",
     "Fast Asleep",
     "Energy & Focus",
     "Cycle Comfort",
     "Gut Soother",
     "Winter Warmer"
    ]
   }
  ],
  "variants": [
   {
    "o": [
     "Light & Fresh"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Keep Calm"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Skin & Beauty"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Fast Asleep"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Energy & Focus"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Cycle Comfort"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Gut Soother"
    ],
    "p": 55.0,
    "a": true
   },
   {
    "o": [
     "Winter Warmer"
    ],
    "p": 55.0,
    "a": true
   }
  ],
  "goodFor": "A quiet tea ritual, morning or evening",
  "story": "Each pouch holds a loose blend of herbs, flowers and fruit, enough for five or more cups. Brew a cup, hold it in both hands and give yourself a few quiet minutes.",
  "draft": true,
  "optionImages": {
   "Skin & Beauty": 1
  },
  "id": 74
 },
 {
  "handle": "traveler-candles",
  "name": "Traveler Crystal Candle",
  "subtitle": "Travel-size tin, crystals on top",
  "cat": "candles",
  "sub": null,
  "style": null,
  "price": 185.0,
  "priceMax": 185.0,
  "images": [
   "images/p/traveler-candles-1",
   "images/p/traveler-candles-2",
   "images/p/traveler-candles-3"
  ],
  "intentions": [
   "calm",
   "love"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Our crystal candles in a travel-size tin, topped with its own crystals. Sold one tin at a time.",
  "forWho": "For travellers, small spaces and stocking fillers, or to try a few scents before choosing a big one.",
  "options": [],
  "variants": [],
  "goodFor": "Calm evenings at home or away",
  "story": "Each tin is hand-poured in Mui Wo and topped with crystals to keep once the candle has burned down.",
  "draft": true,
  "photoFit": "whole",
  "id": 75
 },
 {
  "handle": "abalone-earrings",
  "name": "Abalone Shell Earrings",
  "subtitle": "Abalone shell · gold-tone frame",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 220.0,
  "priceMax": 220.0,
  "images": [
   "images/p/abalone-earrings-1",
   "images/p/abalone-earrings-2",
   "images/p/abalone-earrings-3"
  ],
  "intentions": [
   "calm",
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Square drops of abalone shell, shimmering blue and green like the sea.",
  "forWho": "For ocean lovers, and anyone who wants a little calm they can wear.",
  "options": [],
  "variants": [],
  "goodFor": "Calm, intuition and the energy of the sea",
  "story": "Abalone shell is said to carry the soothing energy of the ocean. Its rainbow shimmer is nacre, the same material pearls are made of.",
  "draft": true,
  "care": "A softer stone: take it off for workouts, showers and swimming, and keep it away from perfume. Cleanse it with smoke or on selenite.",
  "aiPhotos": true,
  "id": 76
 },
 {
  "handle": "african-turquoise-earrings",
  "name": "African Turquoise Earrings",
  "subtitle": "African Turquoise · silver-tone fan bead",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 200.0,
  "priceMax": 200.0,
  "images": [
   "images/p/african-turquoise-earrings-1",
   "images/p/african-turquoise-earrings-2"
  ],
  "intentions": [
   "new-beginnings",
   "energy"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Speckled green African turquoise with a small silver-tone fan, light and easy to wear.",
  "forWho": "For anyone starting something new who wants a gentle push forward.",
  "options": [],
  "variants": [],
  "goodFor": "Growth, change and fresh energy",
  "story": "Despite its name, African turquoise is a jasper. It is known as the stone of evolution, said to encourage growth and new beginnings.",
  "draft": true,
  "aiPhotos": true,
  "id": 77
 },
 {
  "handle": "calcite-earrings",
  "name": "Calcite Earrings",
  "subtitle": "Yellow Calcite · silver-tone tube",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 190.0,
  "priceMax": 190.0,
  "images": [
   "images/p/calcite-earrings-1"
  ],
  "intentions": [
   "energy",
   "abundance"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Sunny calcite beads under a textured silver-tone tube.",
  "forWho": "For anyone who wants a little sunshine and confidence every day.",
  "options": [],
  "variants": [],
  "goodFor": "Confidence, warmth and motivation",
  "story": "Yellow calcite is said to lift the mood and boost motivation. Its warm colour is a small reminder to keep going.",
  "draft": true,
  "care": "A softer stone: take it off for workouts, showers and swimming, and keep it away from perfume. Cleanse it with smoke or on selenite.",
  "aiPhotos": true,
  "id": 78
 },
 {
  "handle": "fluorite-earrings",
  "name": "Fluorite Earrings",
  "subtitle": "Rainbow Fluorite · long silver-tone hooks",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 200.0,
  "priceMax": 200.0,
  "images": [
   "images/p/fluorite-earrings-1",
   "images/p/fluorite-earrings-2"
  ],
  "intentions": [
   "energy",
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Three small fluorite beads in purple and green on long, airy hooks.",
  "forWho": "For students and busy minds, and anyone who likes a delicate, modern shape.",
  "options": [],
  "variants": [],
  "goodFor": "Focus, order and a clear mind",
  "story": "Fluorite is known as the stone of positivity. Its purple and green tones are said to clear mental clutter and help you focus.",
  "draft": true,
  "care": "A softer stone: take it off for workouts, showers and swimming, and keep it away from perfume. Cleanse it with smoke or on selenite.",
  "aiPhotos": true,
  "id": 79
 },
 {
  "handle": "labradorite-hexagon-earrings",
  "name": "Labradorite Hexagon Earrings",
  "subtitle": "Faceted Labradorite · gold-tone hooks",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 230.0,
  "priceMax": 230.0,
  "images": [
   "images/p/labradorite-hexagon-earrings-1",
   "images/p/labradorite-hexagon-earrings-2"
  ],
  "intentions": [
   "protection",
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Faceted labradorite hexagons that flash blue and gold as you move.",
  "forWho": "For empaths and anyone going through change who wants to feel protected.",
  "options": [],
  "variants": [],
  "goodFor": "Protection, intuition and change",
  "story": "Labradorite is known as the shielding stone. Its flashes of colour are said to protect your energy and strengthen your intuition.",
  "draft": true,
  "aiPhotos": true,
  "id": 80
 },
 {
  "handle": "labradorite-teardrop-earrings",
  "name": "Labradorite Teardrop Earrings",
  "subtitle": "Labradorite teardrops · gold-tone hooks",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 230.0,
  "priceMax": 230.0,
  "images": [
   "images/p/labradorite-teardrop-earrings-1",
   "images/p/labradorite-teardrop-earrings-2"
  ],
  "intentions": [
   "protection",
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Smooth labradorite teardrops with a soft flash of blue, elegant enough for every day.",
  "forWho": "For anyone wanting elegance with a sense of protection.",
  "options": [],
  "variants": [],
  "goodFor": "Protection, intuition and calm",
  "story": "Labradorite is known as the shielding stone, said to guard your energy and support your intuition through times of change.",
  "draft": true,
  "aiPhotos": true,
  "id": 81
 },
 {
  "handle": "lapis-ocean-jasper-earrings",
  "name": "Lapis & Ocean Jasper Earrings",
  "subtitle": "Lapis Lazuli · Ocean Jasper · gold-tone hooks",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 230.0,
  "priceMax": 230.0,
  "images": [
   "images/p/lapis-ocean-jasper-earrings-1",
   "images/p/lapis-ocean-jasper-earrings-2"
  ],
  "intentions": [
   "intuition",
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "A deep-blue lapis column on discs of ocean jasper: sky and sea in one pair.",
  "forWho": "For anyone finding their voice who wants to stay calm while they speak up.",
  "options": [],
  "variants": [],
  "goodFor": "Truth, calm and self-expression",
  "story": "Lapis lazuli is the stone of truth and wisdom. Ocean jasper, found by the sea in Madagascar, is said to bring calm and patience.",
  "draft": true,
  "care": "A softer stone: take it off for workouts, showers and swimming, and keep it away from perfume. Cleanse it with smoke or on selenite.",
  "aiPhotos": true,
  "id": 82
 },
 {
  "handle": "malachite-earrings",
  "name": "Malachite Earrings",
  "subtitle": "Malachite squares · silver-tone hooks",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 220.0,
  "priceMax": 220.0,
  "images": [
   "images/p/malachite-earrings-1",
   "images/p/malachite-earrings-2"
  ],
  "intentions": [
   "protection",
   "new-beginnings"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Small squares of banded green malachite, each with its own pattern.",
  "forWho": "For travellers and anyone stepping into a new chapter.",
  "options": [],
  "variants": [],
  "goodFor": "Protection, change and growth",
  "story": "Malachite is known as the traveller's protection stone and the stone of transformation. No two squares have the same bands.",
  "draft": true,
  "care": "Keep it dry: water and salt dull this stone. Take it off for showers and swimming, and cleanse it with sage or Palo Santo smoke, or on selenite.",
  "aiPhotos": true,
  "id": 83
 },
 {
  "handle": "malachite-mini-earrings",
  "name": "Malachite Mini Earrings",
  "subtitle": "Malachite beads · long silver-tone hooks",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 200.0,
  "priceMax": 200.0,
  "images": [
   "images/p/malachite-mini-earrings-1",
   "images/p/malachite-mini-earrings-2"
  ],
  "intentions": [
   "protection",
   "new-beginnings"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Tiny malachite beads on long, airy hooks, light enough to forget you're wearing them.",
  "forWho": "For anyone who likes a delicate piece with a little protection.",
  "options": [],
  "variants": [],
  "goodFor": "Protection and courage for change",
  "story": "Malachite is said to absorb negative energy and support you through change. Its deep green is the colour of growth.",
  "draft": true,
  "care": "Keep it dry: water and salt dull this stone. Take it off for showers and swimming, and cleanse it with sage or Palo Santo smoke, or on selenite.",
  "aiPhotos": true,
  "id": 84
 },
 {
  "handle": "mini-pearl-earrings",
  "name": "Mini Pearl Earrings",
  "subtitle": "Freshwater pearls · gold-tone hooks",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 250.0,
  "priceMax": 250.0,
  "images": [
   "images/p/mini-pearl-earrings-1",
   "images/p/mini-pearl-earrings-2",
   "images/p/mini-pearl-earrings-3"
  ],
  "intentions": [
   "love",
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "A slender line of tiny freshwater pearls, simple and timeless.",
  "forWho": "For anyone who loves understated elegance, and a lovely gift for a bride, a mother or a friend.",
  "options": [],
  "variants": [],
  "goodFor": "Gentle love, calm and elegance",
  "story": "Pearls grow slowly inside the shell, layer by layer. They are a symbol of wisdom gained through experience, and of gentle, loving energy.",
  "draft": true,
  "care": "A softer stone: take it off for workouts, showers and swimming, and keep it away from perfume. Cleanse it with smoke or on selenite.",
  "aiPhotos": true,
  "id": 85
 },
 {
  "handle": "tigers-eye-crescent-earrings",
  "name": "Tiger's Eye Crescent Earrings",
  "subtitle": "Tiger's Eye crescent moons · gold-tone band",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 230.0,
  "priceMax": 230.0,
  "images": [
   "images/p/tigers-eye-crescent-earrings-1",
   "images/p/tigers-eye-crescent-earrings-2"
  ],
  "intentions": [
   "energy",
   "protection"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Glossy tiger's eye crescent moons with a gold-tone band, bold and warm.",
  "forWho": "For anyone who wants courage for a big step, and loves a statement piece.",
  "options": [],
  "variants": [],
  "goodFor": "Courage, confidence and protection",
  "story": "Tiger's eye is the stone of courage, said to bring confidence and protection. The crescent moon stands for new phases and intuition.",
  "draft": true,
  "aiPhotos": true,
  "id": 86
 },
 {
  "handle": "ocean-jasper-earrings",
  "name": "Ocean Jasper Earrings",
  "subtitle": "Ocean Jasper · silver-tone hooks",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 200.0,
  "priceMax": 200.0,
  "images": [
   "images/p/ocean-jasper-earrings-1",
   "images/p/ocean-jasper-earrings-2"
  ],
  "intentions": [
   "calm",
   "grounding"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Ocean jasper in soft sea greens, a little piece of the shore.",
  "forWho": "For anyone who feels at home by the sea and wants to carry that calm.",
  "options": [],
  "variants": [],
  "goodFor": "Calm, patience and joy",
  "story": "Ocean jasper is found by the sea in Madagascar. It is said to bring calm, patience and a gentle joy.",
  "draft": true,
  "aiPhotos": true,
  "id": 87
 },
 {
  "handle": "om-earrings",
  "name": "Om Earrings",
  "subtitle": "Silver-tone Om charms",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 190.0,
  "priceMax": 190.0,
  "images": [
   "images/p/om-earrings-1",
   "images/p/om-earrings-2"
  ],
  "intentions": [
   "calm",
   "intuition"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Small round Om charms on silver-tone hooks, a quiet reminder to breathe.",
  "forWho": "For anyone who meditates or does yoga, and a thoughtful gift for a teacher.",
  "options": [],
  "variants": [],
  "goodFor": "Calm, meditation and presence",
  "story": "Om is the sound chanted at the start and end of meditation and yoga. It stands for the connection of all things.",
  "draft": true,
  "aiPhotos": true,
  "id": 88
 },
 {
  "handle": "pyrite-studs",
  "name": "Pyrite Studs",
  "subtitle": "Pyrite hexagon studs",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 190.0,
  "priceMax": 190.0,
  "images": [
   "images/p/pyrite-studs-1",
   "images/p/pyrite-studs-2",
   "images/p/pyrite-studs-3"
  ],
  "intentions": [
   "abundance",
   "protection"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Faceted golden-grey pyrite studs, small enough for every day.",
  "forWho": "For founders, job-seekers and anyone inviting abundance.",
  "options": [],
  "variants": [],
  "goodFor": "Abundance, confidence and protection",
  "story": "Pyrite, also called fool's gold, is a classic stone of abundance and willpower, and is said to shield you from negative energy.",
  "draft": true,
  "care": "Keep it dry: water and salt dull this stone. Take it off for showers and swimming, and cleanse it with sage or Palo Santo smoke, or on selenite.",
  "aiPhotos": true,
  "id": 89
 },
 {
  "handle": "tigers-eye-bead-earrings",
  "name": "Tiger's Eye Drop Earrings",
  "subtitle": "Tiger's Eye beads · gold-tone hooks",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 190.0,
  "priceMax": 190.0,
  "images": [
   "images/p/tigers-eye-bead-earrings-1",
   "images/p/tigers-eye-bead-earrings-2"
  ],
  "intentions": [
   "energy",
   "protection"
  ],
  "badge": null,
  "gift": true,
  "blurb": "A single round tiger's eye bead on each hook, glowing gold and brown.",
  "forWho": "For anyone who wants a simple everyday pair with a little courage in it.",
  "options": [],
  "variants": [],
  "goodFor": "Courage, focus and protection",
  "story": "Tiger's eye is known as the stone of courage. Its moving bands of light are said to sharpen focus and protect.",
  "draft": true,
  "aiPhotos": true,
  "id": 90
 },
 {
  "handle": "tigers-eye-cylinder-earrings",
  "name": "Tiger's Eye Column Earrings",
  "subtitle": "Tiger's Eye tubes · silver-tone hooks",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 200.0,
  "priceMax": 200.0,
  "images": [
   "images/p/tigers-eye-cylinder-earrings-1",
   "images/p/tigers-eye-cylinder-earrings-2"
  ],
  "intentions": [
   "energy",
   "grounding"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Two polished tiger's eye columns on each earring, warm and modern.",
  "forWho": "For anyone who likes a clean, modern shape with natural warmth.",
  "options": [],
  "variants": [],
  "goodFor": "Confidence, grounding and focus",
  "story": "Tiger's eye is said to bring confidence and grounding, and to help you stay focused on what matters.",
  "draft": true,
  "aiPhotos": true,
  "id": 91
 },
 {
  "handle": "turquoise-pearl-earrings",
  "name": "Turquoise & Pearl Earrings",
  "subtitle": "Turquoise beads · freshwater pearl · gold-tone hooks",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 250.0,
  "priceMax": 250.0,
  "images": [
   "images/p/turquoise-pearl-earrings-1",
   "images/p/turquoise-pearl-earrings-2"
  ],
  "intentions": [
   "protection",
   "love"
  ],
  "badge": null,
  "gift": true,
  "blurb": "A line of small turquoise beads ending in a freshwater pearl.",
  "forWho": "For anyone who loves a delicate pair with colour, and a sweet gift.",
  "options": [],
  "variants": [],
  "goodFor": "Protection, calm and gentle love",
  "story": "Turquoise has been worn as a protective stone for thousands of years. Paired with a pearl, it feels calm and gentle.",
  "draft": true,
  "care": "A softer stone: take it off for workouts, showers and swimming, and keep it away from perfume. Cleanse it with smoke or on selenite.",
  "aiPhotos": true,
  "id": 92
 },
 {
  "handle": "turquoise-ring-earrings",
  "name": "Turquoise Hoop Earrings",
  "subtitle": "Turquoise bead hoops · gold-tone hooks",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 220.0,
  "priceMax": 220.0,
  "images": [
   "images/p/turquoise-ring-earrings-1",
   "images/p/turquoise-ring-earrings-2"
  ],
  "intentions": [
   "protection",
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Little hoops of turquoise beads, playful and light.",
  "forWho": "For travellers and anyone who wants a protective, cheerful pair.",
  "options": [],
  "variants": [],
  "goodFor": "Protection, calm and communication",
  "story": "Turquoise is one of the oldest protective stones, worn especially by travellers. It is said to calm the mind and support honest communication.",
  "draft": true,
  "care": "A softer stone: take it off for workouts, showers and swimming, and keep it away from perfume. Cleanse it with smoke or on selenite.",
  "aiPhotos": true,
  "id": 93
 },
 {
  "handle": "turquoise-square-earrings",
  "name": "Turquoise Nugget Earrings",
  "subtitle": "Turquoise nuggets · gold-tone hooks",
  "cat": "jewellery",
  "sub": "earrings",
  "style": null,
  "price": 230.0,
  "priceMax": 230.0,
  "images": [
   "images/p/turquoise-square-earrings-1",
   "images/p/turquoise-square-earrings-2"
  ],
  "intentions": [
   "protection",
   "calm"
  ],
  "badge": null,
  "gift": true,
  "blurb": "Chunky turquoise nuggets with natural dark veins, each one different.",
  "forWho": "For anyone who loves bold natural stones and a pop of colour.",
  "options": [],
  "variants": [],
  "goodFor": "Protection and calm",
  "story": "Turquoise has been treasured as a protective amulet for thousands of years. The dark veins, called matrix, make every nugget unique.",
  "draft": true,
  "care": "A softer stone: take it off for workouts, showers and swimming, and keep it away from perfume. Cleanse it with smoke or on selenite.",
  "aiPhotos": true,
  "id": 94
 }
];
const RETIRED = {"59": 58};

const CATEGORIES = {
  jewellery: { name: "Jewelry", desc: "Hand-knotted bracelets, necklaces and earrings with genuine stones, made in Mui Wo.",
    subs: { bracelets: "Bracelets", necklaces: "Necklaces", earrings: "Earrings" } },
  tumbled: { name: "Tumbled Stone Sets", desc: "Small pouches of polished stones, chosen for one intention or your zodiac sign.",
    subs: { intention: "Intention sets", zodiac: "Zodiac sets" } },
  cleansing: { name: "Smudging & Cleansing", desc: "Sage, Palo Santo and selenite to clear your space and recharge your crystals.",
    subs: { sage: "Sage", "palo-santo": "Palo Santo", sets: "Smudging Sets", selenite: "Selenite" } },
  candles: { name: "Candles", desc: "Hand-poured crystal candles. Every one has a stone inside to keep." },
  incense: { name: "Incense", desc: "Hong Kong artisan incense for your daily ritual." },
  tea: { name: "Tea", desc: "Handmade ritual blends, one for every mood." },
  guasha: { name: "Gua Sha", desc: "Crystal gua sha tools for a slow facial massage ritual." },
};
const BRACELET_STYLES = { zodiac: "Zodiac", intention: "Intention", designer: "Designer", diy: "DIY" };
const GENDERS = { women: "Women", men: "Men" };   // bracelets: "men" pieces vs the rest (Yina's file-name rule, 17 Oct 2026)

const INTENTIONS = {
  protection: { name: "Protection", glyph: "🛡", tag: "Guard your energy" },
  calm: { name: "Calm & Sleep", glyph: "🌊", tag: "Quiet the noise" },
  love: { name: "Love & Self-Love", glyph: "🌸", tag: "Open the heart" },
  abundance: { name: "Luck & Abundance", glyph: "✨", tag: "Invite prosperity" },
  energy: { name: "Energy & Focus", glyph: "🔥", tag: "Spark momentum" },
  grounding: { name: "Grounding", glyph: "🌿", tag: "Come back to earth" },
  intuition: { name: "Intuition", glyph: "🌙", tag: "Trust your knowing" },
  "new-beginnings": { name: "New Beginnings", glyph: "🌅", tag: "Start the chapter" },
};

// Gift vouchers: redeemable for sessions, workshops or the shop (amounts confirmed by Yina, 15 Oct 2026)
const VOUCHERS = [300, 500, 1000].map((v, i) => ({ id: 900 + i, name: `Gift Voucher HK$${v}`, subtitle: "Sessions, workshops or the shop",
  cat: "voucher", price: v, priceMax: v, images: [], intentions: [], options: [], variants: [] }));
