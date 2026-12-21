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
  // Address confirmed by Yina 15 Oct 2026; the shop moves in 2027, so update it here then. Hours confirmed 26 Oct 2026.
  address: "Shop S2, Mui Wo Cooked Food Market, Ferry Pier Road",
  hours: "Daily, 11 am to 7:30 pm",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Mui+Wo+Cooked+Food+Market+Ferry+Pier+Road+Lantau",
};

// All photos are self-hosted and made by tools/photos.py.
// W2 is her real DIY photo (26 Oct); AU1 is her real Mui Wo landscape (29 Oct). W3 is no longer used.
const IMG = {
  giftsCandle: "images/p/legacy-33-4",
  workshopCandle: "images/workshop-candle",     // W1
  workshopDiy: "images/workshop-diy",           // W2
  sunset: "images/about-mui-wo",
  family: "images/about-family",                // AU2
  yina: "images/yina",
  josh: "images/josh",
};

// Order follows Yina's menu map. "short" is the one-liner shown in the menus.
// confirmed: Yina's own copy, price and length (feedback file, 15 Oct 2026), shown without yellow.
// Without it, "meta" and "expect" are my drafts (yellow). Prices are HK$, shown with money(): Sound Bath and Tarot have
// Yina's prices (26 Oct 2026); remaining displayed copy was approved on 29 Oct. Hosts stay omitted where not named.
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
    line: "Lie back as singing bowls wash over you, privately or in a small group.", meta: "60 min · private or group", price: 680, confirmed: true,
    expect: "You lie on a mat under a blanket while singing bowls play around you. No experience needed: you simply listen and rest." },
  { slug: "womens-circles", name: "Women's Circles", glyph: "🌕", with: null, short: "Share, reflect and set intentions together",
    line: "A warm gathering to share, reflect and set intentions with other women.", meta: "In-person gathering, Mui Wo",
    confirmed: true, priceNote: "Donation-based, pay what you can", badge: "Donation-based",
    expect: "A small group sits together in a calm, held space: a short meditation, sharing only if you wish, and setting intentions for the month ahead." },
  { slug: "tarot", name: "Tarot Card Reading", glyph: "🃏", with: null, short: "Insight for a question or a crossroads",
    line: "Insight into a question or a crossroads, read with care.", meta: "45 min · in person or online", price: 450, confirmed: true,
    expect: "Bring a question or a situation. The cards are drawn and read with care, and we talk through what they show and what could help you move forward." },
];

// Incense Making was dropped on 26 Oct 2026.
const WORKSHOPS = [
  { slug: "candle-making", name: "Candle Making", glyph: "🕯", img: IMG.workshopCandle, imgPos: "50% 0%", price: 450, confirmed: true,
    duration: "2 hours", short: "Pour your own crystal candle",
    line: "Blend your own scent, choose your crystals and pour a candle to take home. Come solo, with friends or as a couple." },
  { slug: "diy-jewellery", name: "DIY Jewelry", glyph: "📿", img: IMG.workshopDiy, imgPos: "50% 8%", price: 350, confirmed: true,
    duration: "1.5 hours", short: "Design and knot your own bracelet",
    line: "Design and knot your own crystal bracelet, with stones chosen for your intention." },
];

const EVENTS = [
  { date: "2027-01-09", day: "Sat", title: "Candle Making", workshop: "candle-making", time: "3 to 5 pm" },
  { date: "2027-01-23", day: "Sat", title: "Candle Making", workshop: "candle-making", time: "3 to 5 pm" },
  { date: "2027-02-13", day: "Sat", title: "Candle Making", workshop: "candle-making", time: "3 to 5 pm" },
  { date: "2027-02-27", day: "Sat", title: "Candle Making", workshop: "candle-making", time: "3 to 5 pm" },
];

// Shared by the storefront and bookmarked workshop checkout links.
const wa = (text) => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
function workshopEnquiry(event) {
  const date = new Date(event.date + "T12:00:00").toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
  return wa(`Hi Yina! I'd like to book ${event.title} on ${date}, ${event.time} HKT in Mui Wo. Please confirm availability and payment details.\nNumber of people: `);
}

// Unknown inventory means manual confirmation. A known zero means sold out.
async function loadShopStock() {
  try {
    const response = await fetch("/api/shop-stock", {
      cache: "no-store", signal: AbortSignal.timeout?.(5000)
    });
    if (!response.ok) return null;
    const data = await response.json();
    const quantities = data?.quantities;
    return data?.enabled === true && quantities && typeof quantities === "object" &&
      !Array.isArray(quantities) ? quantities : null;
  } catch {
    return null;
  }
}

// Menu copy. Visible text says "Jewelry" (Yina's SEO choice, 15 Oct 2026); the internal key and URLs stay "jewellery".
// The Shop groups mirror Yina's menu map (Jewelry > Bracelets > Zodiac / Designer / DIY etc.)
const SHOP_MENU = [
  { title: "Jewelry", icon: "📿", href: "shop.html?cat=jewellery", items: [
    { label: "Bracelets", href: "shop.html?cat=jewellery&sub=bracelets", desc: "Hand-knotted with genuine stones",
      subs: [["Zodiac", "shop.html?cat=jewellery&sub=bracelets&style=zodiac"], ["Intention", "shop.html?cat=jewellery&sub=bracelets&style=intention"],
        ["Designer", "shop.html?cat=jewellery&sub=bracelets&style=designer"], ["DIY", "shop.html?cat=jewellery&sub=bracelets&style=diy"]] },
    { label: "Necklaces", href: "shop.html?cat=jewellery&sub=necklaces", desc: "Pendants and beaded pieces" },
    { label: "Earrings", href: "shop.html?cat=jewellery&sub=earrings", desc: "Studs and drops with meaning" },
  ] },
  { title: "Crystals & rituals", icon: "🕯", href: "shop.html", items: [
    { label: "Tumbled Stone Sets", href: "shop.html?cat=tumbled", desc: "Pocket stones for an intention or your sign",
      subs: [["Intention sets", "shop.html?cat=tumbled&sub=intention"], ["Zodiac sets", "shop.html?cat=tumbled&sub=zodiac"]] },
    { label: "Gua Sha", href: "shop.html?cat=guasha", desc: "Crystal tools for a facial ritual" },   // under the tumbled sets (Yina, 26 Oct 2026)
    { label: "Smudging & Cleansing", href: "shop.html?cat=cleansing", desc: "Clear your space and recharge your crystals",
      subs: [["Sage", "shop.html?cat=cleansing&sub=sage"], ["Palo Santo", "shop.html?cat=cleansing&sub=palo-santo"], ["Smudging Sets", "shop.html?cat=cleansing&sub=sets"]] },
    { label: "Candles", href: "shop.html?cat=candles", desc: "Hand-poured, with a crystal inside" },
    { label: "Incense", href: "shop.html?cat=incense", desc: "Hong Kong artisan sticks" },
    { label: "Tea", href: "shop.html?cat=tea", desc: "Ritual blends for quiet moments" },
  ] },
];

const MENU_DESC = {
  services: "Healing sessions in Mui Wo or online",
  shop: "Jewelry, crystals, candles and rituals",
  workshops: "Candle making and DIY jewelry",
  gifts: "Gift guide, vouchers and team gifts",
  about: "Yina and Josh's story",
  contact: "WhatsApp, visits and delivery",
  private: "Celebrations, teams and birthdays",
};
