/* Business info, services, workshops, upcoming dates and menu copy.
   Anything rendered inside <mark class="tbc"> is a placeholder for Yina to confirm (see feedback.html).
   House style: no em dashes anywhere in visible text. */

const SHOP = {
  whatsapp: "85265046384",                 // published on innerblissdesigns.com/pages/advanced-payment-options
  whatsappDisplay: "+852 6504 6384",
  email: "namaste@innerblissdesigns.com",
  instagram: "https://www.instagram.com/innerblissdesigns/",
  facebook: "https://www.facebook.com/innerblissdesigns",
  freeDeliveryHK: 400,                     // proposal, needs a margin check
  // From the old "Our Story" page (still live on innerblissdesigns.com). Yina to confirm both are current.
  address: "Shop S2, Mui Wo Cooked Food Market, Ferry Pier Road",
  hours: "Daily, 11 am to 7:30 pm",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Mui+Wo+Cooked+Food+Market+Ferry+Pier+Road+Lantau",
};

const IMG = {
  heroCandle: "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/KashgarBazaar-InnerBlissDesigns-InHands_335d7ad3-bf26-4723-add2-fbf9f8b67ddb.png?v=1725511807",
  giftsCandle: "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/KashgarBazaar--InnerBlissDesigns-Orange_Clove.png?v=1725511824",
  workshopPeople: "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/7979d1d5-eebd-4bfe-a4cc-85b99c9cae33.jpg?v=1761863411",
  workshopTable: "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/e0c2dcc0-5eb0-4ed4-bfed-0a79df143752.jpg?v=1761863410",
  sunset: "https://innerblissdesigns.com/cdn/shop/files/ChatGPT_Image_Nov_5_2025_05_42_42_PM.png",
  aromatherapy: "https://innerblissdesigns.com/cdn/shop/files/AROMATHERAPY_-_Inner_Bliss_Designs.png",
};

// Order follows Yina's menu map. "short" is the one-liner shown in the menus.
// Durations and prices are placeholders until Yina confirms. "expect" is a first draft for Yina to correct (shown in yellow).
const SERVICES = [
  { slug: "crystal-healing", name: "Crystal Healing", glyph: "💎", with: "Yina & Josh", short: "Rebalance your energy with crystals",
    line: "Crystals placed on and around you to release tension and rebalance your energy.", meta: "60 min · in person, Mui Wo",
    expect: "We start with a short chat about what you'd like support with. You then rest, fully clothed, while we place crystals on and around you and work quietly with the stones. We finish by talking through what came up and simple ways to carry it into your week." },
  { slug: "reiki", name: "Reiki", glyph: "🤲", with: "Yina", short: "Gentle hands-on healing for deep rest",
    line: "Gentle, hands-on energy healing for deep rest and calm.", meta: "60 min · in person or distance",
    expect: "You lie fully clothed on a treatment table while Yina works with light touch or with her hands just above you. Many people drift into deep rest. For a distance session you simply lie down at home at the agreed time." },
  { slug: "akashic-records", name: "Akashic Records Reading", glyph: "📜", with: "Yina", short: "Clarity on your path and patterns",
    line: "A guided reading of your soul's records, for clarity on patterns, purpose and next steps.", meta: "60 to 90 min · in person or online",
    expect: "Bring a few questions, about relationships, work, purpose or a pattern that keeps repeating. Yina opens your records and shares what comes through, and you can ask follow-up questions. Many people take notes." },
  { slug: "kinesiology", name: "Kinesiology", glyph: "🧠", with: "Josh", short: "Find and release stress held in the body",
    line: "Neuro-energetic kinesiology uses gentle muscle testing to find and release stress held in the body.", meta: "75 min · in person, Mui Wo",
    expect: "Josh uses gentle muscle testing to find where stress is held, then simple techniques to help release it. You stay fully clothed, so wear something comfortable." },
  { slug: "sound-bath", name: "Sound Bath", glyph: "🔔", with: null, short: "Singing bowls to calm body and mind",
    line: "Lie back as singing bowls wash over you, privately or in a small group.", meta: "60 min · private or group",
    expect: "You lie on a mat under a blanket while singing bowls play around you. No experience needed: you simply listen and rest." },
  { slug: "womens-circles", name: "Women's Circles", glyph: "🌕", with: null, short: "Share, reflect and set intentions together",
    line: "A warm gathering to share, reflect and set intentions with other women.", meta: "Monthly · group, Mui Wo",
    expect: "A small group sits together in a calm, held space: a short meditation, sharing only if you wish, and setting intentions for the month ahead." },
  { slug: "tarot", name: "Tarot Card Reading", glyph: "🃏", with: null, short: "Insight for a question or a crossroads",
    line: "Insight into a question or a crossroads, read with care.", meta: "45 min · in person or online",
    expect: "Bring a question or a situation. The cards are drawn and read with care, and we talk through what they show and what could help you move forward." },
];

const WORKSHOPS = [
  { slug: "candle-making", name: "Candle Making", glyph: "🕯", img: IMG.workshopPeople, price: 450, confirmed: true,
    duration: "1.5 to 2 hours", short: "Pour your own crystal candle",
    line: "Blend your own scent, choose your crystals and pour a candle to take home. Come solo, with friends or as a couple." },
  { slug: "diy-jewellery", name: "DIY Jewellery", glyph: "📿", img: IMG.workshopTable, price: null,
    duration: "2 hours", short: "Design and knot your own bracelet",
    line: "Design and knot your own crystal bracelet, with stones chosen for your intention." },
  { slug: "incense-making", name: "Incense Making", glyph: "🌿", img: null, price: null,
    duration: "1.5 hours", short: "Hand-roll your own natural incense",
    line: "Hand-roll incense from natural herbs, resins and oils, and leave with your own blend." },
];

// Upcoming dates: ALL placeholders, to be replaced with Yina's real season calendar
const EVENTS = [
  { date: "2026-10-17", day: "Sat", workshop: "candle-making", title: "Candle Making: Autumn Scents", time: "2:30 pm" },
  { date: "2026-10-25", day: "Sun", workshop: "incense-making", title: "Incense Making", time: "2:30 pm" },
  { date: "2026-11-07", day: "Sat", workshop: "diy-jewellery", title: "DIY Crystal Bracelets", time: "2:30 pm" },
  { date: "2026-11-21", day: "Sat", workshop: "candle-making", title: "Candle Making: Holiday Edition", time: "2:30 pm" },
  { date: "2026-12-05", day: "Sat", workshop: "candle-making", title: "Christmas Gift Candle Making", time: "2:30 pm" },
  { date: "2026-12-12", day: "Sat", workshop: "candle-making", title: "Christmas Gift Candle Making", time: "2:30 pm" },
  { date: "2026-12-21", day: "Mon", workshop: null, service: "sound-bath", title: "Winter Solstice Sound Bath", time: "7:30 pm" },
];

// Menu copy. The Shop groups mirror Yina's menu map (Jewellery > Bracelets > Zodiac / Designer / DIY etc.)
const SHOP_MENU = [
  { title: "Jewellery", icon: "📿", href: "shop.html?cat=jewellery", items: [
    { label: "Bracelets", href: "shop.html?cat=jewellery&sub=bracelets", desc: "Hand-knotted with genuine stones",
      subs: [["Zodiac", "shop.html?cat=jewellery&sub=bracelets&style=zodiac"], ["Designer", "shop.html?cat=jewellery&sub=bracelets&style=designer"], ["DIY", "shop.html?cat=jewellery&sub=bracelets&style=diy"]] },
    { label: "Necklaces", href: "shop.html?cat=jewellery&sub=necklaces", desc: "Pendants and beaded pieces" },
    { label: "Earrings", href: "shop.html?cat=jewellery&sub=earrings", desc: "Studs and drops with meaning" },
  ] },
  { title: "Crystals & rituals", icon: "🕯", href: "shop.html", items: [
    { label: "Tumbled Stone Sets", href: "shop.html?cat=tumbled", desc: "Pocket stones for an intention or your sign",
      subs: [["Intention sets", "shop.html?cat=tumbled&sub=intention"], ["Zodiac sets", "shop.html?cat=tumbled&sub=zodiac"]] },
    { label: "Smudging & Cleansing", href: "shop.html?cat=cleansing", desc: "Clear your space and recharge your crystals",
      subs: [["Sage", "shop.html?cat=cleansing&sub=sage"], ["Palo Santo", "shop.html?cat=cleansing&sub=palo-santo"], ["Cedar", "shop.html?cat=cleansing&sub=cedar"], ["Smudging Sets", "shop.html?cat=cleansing&sub=sets"]] },
    { label: "Candles", href: "shop.html?cat=candles", desc: "Hand-poured, with a crystal inside" },
    { label: "Incense", href: "shop.html?cat=incense", desc: "Hong Kong artisan sticks" },
    { label: "Tea", href: "shop.html?cat=tea", desc: "Ritual blends for quiet moments" },
  ] },
];

const MENU_DESC = {
  services: "Healing sessions in Mui Wo or online",
  shop: "Jewellery, crystals, candles and rituals",
  workshops: "Candle, jewellery and incense making",
  gifts: "Gift guide, vouchers and team gifts",
  about: "Yina and Josh's story",
  contact: "WhatsApp, visits and delivery",
  private: "Christmas parties, teams and birthdays",
};
