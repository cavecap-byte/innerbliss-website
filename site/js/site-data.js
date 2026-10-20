/* Business info, services, workshops, upcoming dates and menu copy.
   Anything rendered inside <mark class="tbc"> is a placeholder for Yina to confirm (see feedback.html).
   House style: no em dashes anywhere in visible text. */

const SHOP = {
  whatsapp: "85255124533",                 // WhatsApp Business, set up by Yina 16 Oct 2026 (was +852 6504 6384)
  whatsappDisplay: "+852 5512 4533",
  email: "namaste@innerblissdesigns.com",
  instagram: "https://www.instagram.com/innerblissdesigns/",
  facebook: "https://www.facebook.com/innerblissdesigns",
  // Shipping in Hong Kong is free, no minimum (Yina, 15 Oct 2026). Overseas is quoted on WhatsApp for now:
  // her "free worldwide over HK$400" is waiting on a parcel-cost check (asked 17 Oct).
  // Address confirmed by Yina 15 Oct 2026; the shop moves in 2027, so update it here then. Hours still to confirm.
  address: "Shop S2, Mui Wo Cooked Food Market, Ferry Pier Road",
  hours: "Daily, 11 am to 7:30 pm",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Mui+Wo+Cooked+Food+Market+Ferry+Pier+Road+Lantau",
};

// "images/..." are self-hosted (Yina's photos, 16 Oct 2026, made by tools/photos.py); the rest still come from Shopify.
// Her AU1, W2 and W3 aren't used yet: they carry a visible "made with Doubao AI" label (a question on feedback.html).
const IMG = {
  giftsCandle: "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/KashgarBazaar--InnerBlissDesigns-Orange_Clove.png?v=1725511824",
  workshopCandle: "images/workshop-candle",     // W1
  workshopTable: "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/e0c2dcc0-5eb0-4ed4-bfed-0a79df143752.jpg?v=1761863410",
  sunset: "https://innerblissdesigns.com/cdn/shop/files/ChatGPT_Image_Nov_5_2025_05_42_42_PM.png",
  family: "images/about-family",                // AU2
  yina: "images/yina",
  josh: "images/josh",
};

// Order follows Yina's menu map. "short" is the one-liner shown in the menus.
// confirmed: Yina's own copy, price and length (feedback file, 15 Oct 2026), shown without yellow.
// Without it, "meta", "expect" and the price are my drafts and placeholders (yellow). Prices are HK$, shown with money().
// expectTitle: the label of the "What happens" box. priceNote replaces a price (Women's Circles), badge sits beside the name.
const SERVICES = [
  { slug: "crystal-healing", name: "Crystal Healing", glyph: "💎", with: "Yina & Josh", short: "Rebalance your energy with crystals",
    line: "Crystals placed on and around you to release tension and rebalance your energy.", meta: "60 min · in person, Mui Wo",
    price: 750, confirmed: true, expectTitle: "What to expect during your session",
    expect: "Designed to harmonize your body, mind, and spirit, this holistic journey begins with an intuitive aura and body scan to identify subtle energetic blockages and assess chakra alignment. Using high-vibrational, intentionally chosen stones, we work directly with your personal intentions to release stress and clear energetic pathways. Your session concludes with a comparative scan and personalized integration guidance, giving you meaningful insights into your emotional patterns and physical well-being. Reconnect with your inner peace and emerge feeling grounded, clear, and fully aligned." },
  { slug: "reiki", name: "Reiki", glyph: "🤲", with: "Yina", short: "Gentle hands-on healing for deep rest",
    line: "Gentle, hands-on energy healing for deep rest and calm.", meta: "45 min · in person or online",
    price: 650, confirmed: true, expectTitle: "What to expect",
    expect: "Experience profound relaxation and energetic renewal with our bespoke Reiki Healing sessions. By channeling gentle universal life-force energy, Reiki works to dissolve stress, clear subtle blockages, and promote deep natural healing throughout your mind and body. We offer flexible sessions tailored to your needs: available either in-person in Hong Kong or remotely via online long-distance healing from anywhere in the world. Step into a peaceful space to realign your energy, quiet your mind, and return to your natural state of balance." },
  { slug: "akashic-records", name: "Akashic Records Consultation", glyph: "📜", with: "Yina", short: "Clarity on your path and patterns",
    line: "A guided exploration of your soul's journey for deep clarity on life patterns, purpose, and spiritual blueprints.", meta: "60 min · in person or online",
    price: 800, confirmed: true, expectTitle: "What the Akashic Records are, and how they heal",
    expect: "The Akashic Records are the energetic repository of your soul's journey, holding the vibrational history of every thought, experience, and potential path across lifetimes. Accessing your Records in a consultation allows us to illuminate root causes behind recurring emotional blocks, relational patterns, and life challenges. By bringing these subconscious patterns into conscious awareness, this process offers profound energetic healing, clears lingering karmic residue, and reconnects you with your true soul blueprint so you can move forward with confidence and alignment." },
  { slug: "kinesiology", name: "Kinesiology", glyph: "🧠", with: "Josh", short: "Find and release stress held in the body",
    line: "Neuro-energetic kinesiology uses gentle muscle testing to find and release stress held in the body.", meta: "80 min · in person, Mui Wo",
    price: 950, confirmed: true, expectTitle: "What happens during a session",
    expect: "Kinesiology utilizes gentle muscle monitoring (biofeedback) to communicate directly with your body's subconscious and nervous system. During an 80-minute session, Josh assesses subtle physical, emotional, and energetic imbalances that may be causing pain, stress, or fatigue. By identifying the root causes of these disruptions rather than just addressing surface symptoms, Josh uses tailored correction techniques to restore balance, release stored tension, and reactivate your body's natural self-healing capabilities." },
  { slug: "sound-bath", name: "Sound Bath", glyph: "🔔", with: null, short: "Singing bowls to calm body and mind",
    line: "Lie back as singing bowls wash over you, privately or in a small group.", meta: "60 min · private or group",
    expect: "You lie on a mat under a blanket while singing bowls play around you. No experience needed: you simply listen and rest." },
  { slug: "womens-circles", name: "Women's Circles", glyph: "🌕", with: null, short: "Share, reflect and set intentions together",
    line: "A warm gathering to share, reflect and set intentions with other women.", meta: "In-person gathering, Mui Wo",
    confirmed: true, priceNote: "Donation-based, pay what you can", badge: "Donation-based",
    expect: "A small group sits together in a calm, held space: a short meditation, sharing only if you wish, and setting intentions for the month ahead." },
  { slug: "tarot", name: "Tarot Card Reading", glyph: "🃏", with: null, short: "Insight for a question or a crossroads",
    line: "Insight into a question or a crossroads, read with care.", meta: "45 min · in person or online",
    expect: "Bring a question or a situation. The cards are drawn and read with care, and we talk through what they show and what could help you move forward." },
];

const WORKSHOPS = [
  { slug: "candle-making", name: "Candle Making", glyph: "🕯", img: IMG.workshopCandle, imgPos: "50% 0%", price: 450, confirmed: true,
    duration: "1.5 to 2 hours", short: "Pour your own crystal candle",
    line: "Blend your own scent, choose your crystals and pour a candle to take home. Come solo, with friends or as a couple." },
  { slug: "diy-jewellery", name: "DIY Jewelry", glyph: "📿", img: IMG.workshopTable, price: 350, confirmed: true,
    duration: "1.5 hours", short: "Design and knot your own bracelet",
    line: "Design and knot your own crystal bracelet, with stones chosen for your intention." },
  { slug: "incense-making", name: "Incense Making", glyph: "🌿", img: null, price: 250, confirmed: true,
    duration: "1 hour", short: "Hand-roll your own natural incense",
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

// Menu copy. Visible text says "Jewelry" (Yina's SEO choice, 15 Oct 2026); the internal key and URLs stay "jewellery".
// The Shop groups mirror Yina's menu map (Jewelry > Bracelets > Zodiac / Designer / DIY etc.)
const SHOP_MENU = [
  { title: "Jewelry", icon: "📿", href: "shop.html?cat=jewellery", items: [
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
    { label: "Gua Sha", href: "shop.html?cat=guasha", desc: "Crystal tools for a facial ritual" },
  ] },
];

const MENU_DESC = {
  services: "Healing sessions in Mui Wo or online",
  shop: "Jewelry, crystals, candles and rituals",
  workshops: "Candle, jewelry and incense making",
  gifts: "Gift guide, vouchers and team gifts",
  about: "Yina and Josh's story",
  contact: "WhatsApp, visits and delivery",
  private: "Christmas parties, teams and birthdays",
};
