/* Business info, services, workshops and upcoming dates.
   Anything rendered inside <mark class="tbc"> is a placeholder for Yina to confirm (see feedback.html). */

const SHOP = {
  whatsapp: "85265046384",                 // published on innerblissdesigns.com/pages/advanced-payment-options
  whatsappDisplay: "+852 6504 6384",
  email: "namaste@innerblissdesigns.com",
  instagram: "https://www.instagram.com/innerblissdesigns/",
  facebook: "https://www.facebook.com/innerblissdesigns",
  freeDeliveryHK: 400,                     // proposal — needs margin check
};

const IMG = {
  heroCandle: "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/KashgarBazaar-InnerBlissDesigns-InHands_335d7ad3-bf26-4723-add2-fbf9f8b67ddb.png?v=1725511807",
  giftsCandle: "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/KashgarBazaar--InnerBlissDesigns-Orange_Clove.png?v=1725511824",
  workshopPeople: "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/7979d1d5-eebd-4bfe-a4cc-85b99c9cae33.jpg?v=1761863411",
  workshopTable: "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/e0c2dcc0-5eb0-4ed4-bfed-0a79df143752.jpg?v=1761863410",
  sunset: "https://innerblissdesigns.com/cdn/shop/files/ChatGPT_Image_Nov_5_2025_05_42_42_PM.png",
  aromatherapy: "https://innerblissdesigns.com/cdn/shop/files/AROMATHERAPY_-_Inner_Bliss_Designs.png",
};

// Order follows Yina's menu map. Durations/prices are placeholders until Yina confirms.
const SERVICES = [
  { slug: "crystal-healing", name: "Crystal Healing", glyph: "💎", with: "Yina & Josh",
    line: "Crystals placed on and around you to release tension and rebalance your energy.", meta: "60 min · in person, Mui Wo" },
  { slug: "reiki", name: "Reiki", glyph: "🤲", with: "Yina",
    line: "Gentle, hands-on energy healing for deep rest and calm.", meta: "60 min · in person or distance" },
  { slug: "akashic-records", name: "Akashic Records Reading", glyph: "📜", with: "Yina",
    line: "A guided reading of your soul's records — clarity on patterns, purpose and next steps.", meta: "60–90 min · in person or online" },
  { slug: "kinesiology", name: "Kinesiology", glyph: "🧠", with: "Josh",
    line: "Neuro-energetic kinesiology uses gentle muscle testing to find and release stress held in the body.", meta: "75 min · in person, Mui Wo" },
  { slug: "sound-bath", name: "Sound Bath", glyph: "🔔", with: null,
    line: "Lie back as singing bowls wash over you — privately or in a small group.", meta: "60 min · private or group" },
  { slug: "womens-circles", name: "Women's Circles", glyph: "🌕", with: null,
    line: "A warm gathering to share, reflect and set intentions with other women.", meta: "Monthly · group, Mui Wo" },
  { slug: "tarot", name: "Tarot Card Reading", glyph: "🃏", with: null,
    line: "Insight into a question or a crossroads, read with care.", meta: "45 min · in person or online" },
];

const WORKSHOPS = [
  { slug: "candle-making", name: "Candle Making", glyph: "🕯", img: IMG.workshopPeople, price: 450, confirmed: true,
    duration: "1.5–2 hours", line: "Blend your own scent, choose your crystals and pour a candle to take home. Come solo, with friends or as a couple." },
  { slug: "diy-jewellery", name: "DIY Jewellery", glyph: "📿", img: IMG.workshopTable, price: null,
    duration: "2 hours", line: "Design and knot your own crystal bracelet, with stones chosen for your intention." },
  { slug: "incense-making", name: "Incense Making", glyph: "🌿", img: null, price: null,
    duration: "1.5 hours", line: "Hand-roll incense from natural herbs, resins and oils — and leave with your own blend." },
];

// Upcoming dates — ALL placeholders, to be replaced with Yina's real season calendar
const EVENTS = [
  { date: "2026-10-17", day: "Sat", workshop: "candle-making", title: "Candle Making — Autumn Scents", time: "2:30 pm" },
  { date: "2026-10-25", day: "Sun", workshop: "incense-making", title: "Incense Making", time: "2:30 pm" },
  { date: "2026-11-07", day: "Sat", workshop: "diy-jewellery", title: "DIY Crystal Bracelets", time: "2:30 pm" },
  { date: "2026-11-21", day: "Sat", workshop: "candle-making", title: "Candle Making — Holiday Edition", time: "2:30 pm" },
  { date: "2026-12-05", day: "Sat", workshop: "candle-making", title: "Christmas Gift Candle Making", time: "2:30 pm" },
  { date: "2026-12-12", day: "Sat", workshop: "candle-making", title: "Christmas Gift Candle Making", time: "2:30 pm" },
  { date: "2026-12-21", day: "Mon", workshop: null, service: "sound-bath", title: "Winter Solstice Sound Bath", time: "7:30 pm" },
];
