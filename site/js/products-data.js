// Product data adapted from the live Inner Bliss Designs catalog (products.json, Sept 2026).
// Prices are real (HKD). Names rewritten to intention-led style per research/04-strategy.md.
// Ratings and review counts are ILLUSTRATIVE placeholders demonstrating the target experience.
const PRODUCTS = [
 {
  "id": 1,
  "handle": "lapis-lazuli-evil-eye-bracelet",
  "name": "Guardian's Eye Protection Bracelet",
  "subtitle": "Lapis Lazuli · Evil Eye",
  "type": "Bracelets",
  "price": 285.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Screenshot2023-01-30at10.53.07PM.png?v=1725513535&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Screenshot2023-01-30at10.53.21PM.png?v=1725513540&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Screenshot2023-01-30at10.52.52PM.png?v=1725513545&width=720&quality=75"
  ],
  "intentions": [
   "protection",
   "intuition"
  ],
  "blurb": "A watchful shield for empaths — deflects draining energy so you keep your calm in any room.",
  "rating": 4.9,
  "reviews": 124,
  "badge": "bestseller"
 },
 {
  "id": 2,
  "handle": "spiritual-intentions-healing-crystal-candle",
  "name": "Set Your Intention Ritual Candle",
  "subtitle": "Hand-poured with charged crystals inside",
  "type": "Healing Crystal Candles",
  "price": 350.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/SacredRituals-InnerBlissDesigns-SmudgeCandle.png?v=1725512194&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/NaturalSage_PaloSanto_InnerBliss.jpg?v=1725512196&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Serenity_in_Bloom_-_Inner_Bliss_-_Sandalwood_Rose_Candle.png?v=1751436083&width=720&quality=75"
  ],
  "intentions": [
   "new-beginnings",
   "calm"
  ],
  "blurb": "Light it, speak your intention, and keep the crystal inside as your daily anchor.",
  "rating": 4.9,
  "reviews": 208,
  "badge": "bestseller"
 },
 {
  "id": 3,
  "handle": "best-candles-hong-kong",
  "name": "Signature Crystal Candle",
  "subtitle": "Our original hand-poured ritual candle",
  "type": "Healing Crystal Candles",
  "price": 350.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/KashgarBazaar--InnerBlissDesigns-Cinnamon.png?v=1725511779&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/KashgarBazaar--InnerBlissDesigns-CANDLES.png?v=1725511793&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/KashgarBazaar-InnerBlissDesigns-InHands_335d7ad3-bf26-4723-add2-fbf9f8b67ddb.png?v=1725511807&width=720&quality=75"
  ],
  "intentions": [
   "calm",
   "grounding"
  ],
  "blurb": "The candle that started it all — slow-burning, crystal-charged, poured in Mui Wo.",
  "rating": 4.8,
  "reviews": 167,
  "badge": "bestseller"
 },
 {
  "id": 4,
  "handle": "floral-citrus-healing-crystal-candles",
  "name": "Morning Light Crystal Candle",
  "subtitle": "Floral & citrus · uplifting blend",
  "type": "Healing Crystal Candles",
  "price": 350.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Limoncello-InnerBlissDesigns-CandleinHands.png?v=1725511909&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Limoncello-InnerBlissDesigns-Candle.png?v=1725511922&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/HImalayan_High.png?v=1751442198&width=720&quality=75"
  ],
  "intentions": [
   "energy",
   "new-beginnings"
  ],
  "blurb": "Bright florals and citrus to open the day with clean, lifted energy.",
  "rating": 4.8,
  "reviews": 92,
  "badge": null
 },
 {
  "id": 5,
  "handle": "hong-kong-candle-making-workshop",
  "name": "Candle-Making Workshop Experience",
  "subtitle": "2.5 hours in our Lantau Island atelier",
  "type": "Workshop",
  "price": 450.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/7979d1d5-eebd-4bfe-a4cc-85b99c9cae33.jpg?v=1761863411&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/e0c2dcc0-5eb0-4ed4-bfed-0a79df143752.jpg?v=1761863410&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/a13558a7-d9ae-47cd-a47c-fb6220fabfa9.jpg?v=1761863410&width=720&quality=75"
  ],
  "intentions": [
   "new-beginnings"
  ],
  "blurb": "Pour your own crystal candle with Josh & Yina — our most-loved experience.",
  "rating": 5.0,
  "reviews": 146,
  "badge": "bestseller"
 },
 {
  "id": 6,
  "handle": "gua-sha-facial-lifting-massage-tool",
  "name": "Rose Quartz Gua Sha Ritual Tool",
  "subtitle": "Facial lifting massage stone",
  "type": "Gua Sha",
  "price": 150.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/GuaSha_FacialLifting_MassageTool.jpg?v=1725513625&width=720&quality=75"
  ],
  "intentions": [
   "love",
   "calm"
  ],
  "blurb": "A two-minute evening ritual of self-care that your face will thank you for.",
  "rating": 4.7,
  "reviews": 88,
  "badge": null
 },
 {
  "id": 7,
  "handle": "new-beginnings-tumbled-crystal-stone-intention-set-amazonite-charoite-chrysocolla-flower-agate-malachite",
  "name": "New Beginnings Intention Set",
  "subtitle": "Amazonite · Charoite · Chrysocolla · Flower Agate · Malachite",
  "type": "Loose Stones",
  "price": 225.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/NEWBEGINNINGS-INTENTIONSTUMBLEDSTONESET.png?v=1725512423&width=720&quality=75"
  ],
  "intentions": [
   "new-beginnings"
  ],
  "blurb": "Five stones chosen for fresh starts — new job, new home, new chapter.",
  "rating": 4.9,
  "reviews": 73,
  "badge": null
 },
 {
  "id": 8,
  "handle": "love-relationships-tumbled-crystal-stone-intention-set-rose-quartz-carnelian-moonstone-clear-quartz-garnet",
  "name": "Love & Relationships Intention Set",
  "subtitle": "Rose Quartz · Carnelian · Moonstone · Clear Quartz · Garnet",
  "type": "Loose Stones",
  "price": 190.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/LOVE_RELATIONSHIPS-INTENTIONSTUMBLEDSTONESET.png?v=1725512591&width=720&quality=75"
  ],
  "intentions": [
   "love"
  ],
  "blurb": "Open-heart stones for deeper connection — with others and with yourself.",
  "rating": 4.8,
  "reviews": 81,
  "badge": null
 },
 {
  "id": 9,
  "handle": "anxiety-depression-tumbled-crystal-stone-intention-set-clear-quartz-moonstone-labradorite-amethyst-fluorite-rose-quartz",
  "name": "Calm Mind Intention Set",
  "subtitle": "Clear Quartz · Moonstone · Labradorite · Amethyst · Fluorite · Rose Quartz",
  "type": "Loose Stones",
  "price": 225.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/ANTI-ANXIETY_DEPRESSION-INTENTIONSTUMBLEDSTONESET.png?v=1725512585&width=720&quality=75"
  ],
  "intentions": [
   "calm"
  ],
  "blurb": "Six soothing stones for the days when your thoughts won't sit still.",
  "rating": 4.9,
  "reviews": 115,
  "badge": "bestseller"
 },
 {
  "id": 10,
  "handle": "chakra-tumbled-stone-crystal-w-grounding-intention-set-clear-quartz-amethyst-lapis-lazuli-rose-quartz-citrine-tigers-eye-red-jasper-garnet",
  "name": "Grounding Chakra Stone Set",
  "subtitle": "Eight stones to balance all seven chakras",
  "type": "Loose Stones",
  "price": 220.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SEVENCHAKRAS_GROUNDING-INTENTIONSTUMBLEDSTONESET.png?v=1725512595&width=720&quality=75"
  ],
  "intentions": [
   "grounding"
  ],
  "blurb": "A complete chakra kit to come back to your body and steady your energy.",
  "rating": 4.8,
  "reviews": 64,
  "badge": null
 },
 {
  "id": 11,
  "handle": "sleep-enhancement-tumbled-crystal-stone-intention-set-red-jasper-amethyst-howlite-moonstone-labradorite",
  "name": "Deep Sleep Intention Set",
  "subtitle": "Red Jasper · Amethyst · Howlite · Moonstone · Labradorite",
  "type": "Loose Stones",
  "price": 190.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SLEEPENHANCEMENT-INTENTIONSTUMBLEDSTONESET.jpg?v=1725512587&width=720&quality=75"
  ],
  "intentions": [
   "calm"
  ],
  "blurb": "A bedside companion set for softer nights and quieter minds.",
  "rating": 4.7,
  "reviews": 57,
  "badge": null
 },
 {
  "id": 12,
  "handle": "citrine-tube-bead-bracelet",
  "name": "Sunstone of Success Citrine Bracelet",
  "subtitle": "AAA Citrine tube beads",
  "type": "Bracelets",
  "price": 380.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3900227377_474b.jpg?v=1725512216&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3900239123_eilz.jpg?v=1725512220&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/il_fullxfull.3852729096_b31m.jpg?v=1725512224&width=720&quality=75"
  ],
  "intentions": [
   "abundance",
   "energy"
  ],
  "blurb": "Citrine is the merchant's stone — worn to invite confidence, warmth and abundance.",
  "rating": 4.9,
  "reviews": 96,
  "badge": null
 },
 {
  "id": 13,
  "handle": "carnelian-bracelet",
  "name": "Creative Fire Carnelian Bracelet",
  "subtitle": "Carnelian · stretch cord",
  "type": "Bracelets",
  "price": 155.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/carnalian.jpg?v=1725514694&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/carnalianq.jpg?v=1725514698&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/carnaliandd.jpg?v=1725514701&width=720&quality=75"
  ],
  "intentions": [
   "energy"
  ],
  "blurb": "For momentum — the stone artists and founders reach for when they need spark.",
  "rating": 4.7,
  "reviews": 49,
  "badge": null
 },
 {
  "id": 14,
  "handle": "watermelon-tourmaline-黑碧璽-stretchy-cord-bracelet-with-gold-tone-evil-eye-the-psychic-shield-stone",
  "name": "Psychic Shield Tourmaline Bracelet",
  "subtitle": "Watermelon Tourmaline · gold evil eye",
  "type": "Bracelets",
  "price": 375.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/WatermelonTourmaline_StretchyCordBraceletwithGoldToneEvilEye_ThePsychicShieldStone.jpg?v=1725512900&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/WatermelonTourmaline_StretchyCordBraceletwithGoldToneEvilEye_ThePsychicShieldStone2.jpg?v=1725512903&width=720&quality=75"
  ],
  "intentions": [
   "protection"
  ],
  "blurb": "Tourmaline is the bodyguard stone — a boundary you can wear.",
  "rating": 4.8,
  "reviews": 42,
  "badge": "one-of-a-kind"
 },
 {
  "id": 15,
  "handle": "pearl-bracelet-gold-plated-spacers-evil-eye",
  "name": "Sea Blessing Pearl Bracelet",
  "subtitle": "Pearl · gold-plated evil eye",
  "type": "Bracelets",
  "price": 280.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/PearlBracelet_GoldPlatedSpacerBeads_EvilEye_TheStoneOfSensuality4.jpg?v=1725514733&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/IMG_3498copy.jpg?v=1725514735&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/pearl1.jpg?v=1725514737&width=720&quality=75"
  ],
  "intentions": [
   "protection",
   "love"
  ],
  "blurb": "Ocean-born calm with a guardian's eye — gentle protection for sensitive souls.",
  "rating": 4.8,
  "reviews": 38,
  "badge": "one-of-a-kind"
 },
 {
  "id": 16,
  "handle": "seven-chakras-8mm-version-healing-crystal-bracelet-choose-band-color",
  "name": "Seven Chakras Balance Bracelet",
  "subtitle": "8mm · choose your band colour",
  "type": "Bracelets",
  "price": 320.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SevenChakraStoneBracelet-Tourmaline_LavaonSeleniteCleansingPlate_04d4bd95-7fb3-439c-bef4-7805e934daac.jpg?v=1725512260&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SevenChakraStoneBracelet-ClearQuartz_fba9a403-fcf5-44c3-a05d-c306ef4edbb1.jpg?v=1725512264&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SevenChakraStoneBracelet-LavaStone_39cda623-3533-4970-bc1b-e15dfd475398.jpg?v=1725512268&width=720&quality=75"
  ],
  "intentions": [
   "grounding"
  ],
  "blurb": "All seven chakras on one wrist — our everyday alignment piece.",
  "rating": 4.8,
  "reviews": 102,
  "badge": null
 },
 {
  "id": 17,
  "handle": "crystal-intentions-bracelet",
  "name": "Personal Intention Bracelet",
  "subtitle": "Adjustable · choose your intention",
  "type": "Bracelets",
  "price": 300.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Seven_Chakras_Intentions_Adjustable_Healing_Crystal_Bracelet_Inner_Bliss_Designs.jpg?v=1740994644&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Creativity_Self-Expression_Intentions_Adjustable_Healing_Crystal_Bracelet_Inner_Bliss_Designs.jpg?v=1740994731&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Fears_Phobias_Intentions_Adjustable_Healing_Crystal_Bracelet_Inner_Bliss_Designs.jpg?v=1740994750&width=720&quality=75"
  ],
  "intentions": [
   "new-beginnings",
   "love",
   "abundance"
  ],
  "blurb": "Tell us your intention and we hand-pick the stones — made for you in Mui Wo.",
  "rating": 4.9,
  "reviews": 131,
  "badge": "bestseller"
 },
 {
  "id": 18,
  "handle": "healing-crystal-zodiac-bracelet",
  "name": "Your Zodiac Crystal Bracelet",
  "subtitle": "Stones matched to your sign",
  "type": "Bracelets",
  "price": 250.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Aries_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1740992049&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Taurus_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1740992049&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Gemini_ZodiacAdjustableHealingCrystalBracelet_InnerBlissDesigns.jpg?v=1740992049&width=720&quality=75"
  ],
  "intentions": [
   "intuition"
  ],
  "blurb": "Crystals chosen for your sign's strengths — a birthday gift that means something.",
  "rating": 4.8,
  "reviews": 118,
  "badge": null
 },
 {
  "id": 19,
  "handle": "rhodochrosite-菱錳礦-healing-crystal-stretchy-cord-bracelet-w-gold-tone-heart-the-stone-of-well-being-trauma",
  "name": "Inner Child Rhodochrosite Bracelet",
  "subtitle": "Rhodochrosite · gold heart",
  "type": "Bracelets",
  "price": 250.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Rhodochrosite_HealingCrystalStretchyCordBraceletw_GoldToneHeart_THESTONEOFWELLBEING_TRAUMA.jpg?v=1725512351&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Rhodochrosite_HealingCrystalStretchyCordBraceletw_GoldToneHeart_THESTONEOFWELLBEING_TRAUMA1.jpg?v=1725512354&width=720&quality=75"
  ],
  "intentions": [
   "love"
  ],
  "blurb": "The stone of self-compassion — for healing the tender places.",
  "rating": 4.7,
  "reviews": 29,
  "badge": "one-of-a-kind"
 },
 {
  "id": 20,
  "handle": "amethyst-紫水晶-generator-point-the-manifestation-stone",
  "name": "Amethyst Manifestation Point",
  "subtitle": "Natural generator point",
  "type": "Loose Stones",
  "price": 135.0,
  "compare": 150.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/IMG_4118copy.jpg?v=1725513955&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/IMG_4117copy.jpg?v=1725513958&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/IMG_4119copy.jpg?v=1725513961&width=720&quality=75"
  ],
  "intentions": [
   "intuition",
   "calm"
  ],
  "blurb": "A focused point for meditation corners and manifestation rituals.",
  "rating": 4.8,
  "reviews": 44,
  "badge": null
 },
 {
  "id": 21,
  "handle": "selenite-natural-healing-thin-tower-master-cleansing-stone",
  "name": "Selenite Cleansing Tower",
  "subtitle": "The master cleansing stone",
  "type": "Loose Stones",
  "price": 190.0,
  "compare": 250.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/ThinTowerSmallcopy.jpg?v=1725514498&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/ThinTowerSmall.4copy.jpg?v=1725514501&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/ThinTowerTall5copy.jpg?v=1725514503&width=720&quality=75"
  ],
  "intentions": [
   "grounding",
   "calm"
  ],
  "blurb": "Recharges your other crystals overnight — every collection's first tool.",
  "rating": 4.9,
  "reviews": 67,
  "badge": null
 },
 {
  "id": 22,
  "handle": "celestite-egg-shape-the-mystical-stone-天青石",
  "name": "Celestite Serenity Egg",
  "subtitle": "The mystical stone",
  "type": "Loose Stones",
  "price": 75.0,
  "compare": 100.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Celestite_Egg_-InnerBlissDesigns_HKCrystals.jpg?v=1725514269&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Celestite_Egg_-InnerBlissDesigns_HKCrystals_18copy.jpg?v=1725514272&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Celestite_Egg_-InnerBlissDesigns_HKCrystals_25.jpg?v=1725514276&width=720&quality=75"
  ],
  "intentions": [
   "calm",
   "intuition"
  ],
  "blurb": "Soft sky-blue calm for desks and bedside tables.",
  "rating": 4.8,
  "reviews": 31,
  "badge": "one-of-a-kind"
 },
 {
  "id": 23,
  "handle": "super-seven-small-points-a-quality-the-stone-of-spiritual-awakening-超級七天然水晶",
  "name": "Super Seven Awakening Point",
  "subtitle": "Seven minerals in one stone",
  "type": "Loose Stones",
  "price": 85.0,
  "compare": 100.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SuperSevenRawPoints_Small_-InnerBlissDesigns_HKCrystals_18copy.jpg?v=1725514212&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SuperSevenRawPoints_Small_-InnerBlissDesigns_HKCrystals_6.jpg?v=1725514215&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/SuperSevenRawPoints_Small_-InnerBlissDesigns_HKCrystals_9.jpg?v=1725514217&width=720&quality=75"
  ],
  "intentions": [
   "intuition"
  ],
  "blurb": "Seven energies in a single crystal — the meditator's companion.",
  "rating": 4.8,
  "reviews": 26,
  "badge": "one-of-a-kind"
 },
 {
  "id": 24,
  "handle": "moss-agate-druzy-hearts-the-stone-of-abundance",
  "name": "Moss Agate Abundance Heart",
  "subtitle": "Druzy heart · the gardener's stone",
  "type": "Loose Stones",
  "price": 40.0,
  "compare": 60.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/MossAgateHeart.3copy.jpg?v=1725514298&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/MossAgateHeart.5copy.jpg?v=1725514301&width=720&quality=75"
  ],
  "intentions": [
   "abundance",
   "grounding"
  ],
  "blurb": "A pocket-sized heart of growth energy — our favourite first crystal.",
  "rating": 4.8,
  "reviews": 53,
  "badge": null
 },
 {
  "id": 25,
  "handle": "labradorite-拉長石-chip-and-cross-dangle-earrings-the-shielding-stone",
  "name": "Northern Lights Shield Earrings",
  "subtitle": "Labradorite · the shielding stone",
  "type": "Earrings",
  "price": 220.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Labradorite_ChipandCross_DangleEarrings_TheShieldingStone.jpg?v=1725513606&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Labradorite_ChipandCross_DangleEarrings_TheShieldingStone2.jpg?v=1725513609&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Labradorite_ChipandCross_DangleEarrings_TheShieldingStone3.jpg?v=1725513612&width=720&quality=75"
  ],
  "intentions": [
   "protection",
   "intuition"
  ],
  "blurb": "Flashes of aurora in a stone said to guard your energy field.",
  "rating": 4.8,
  "reviews": 22,
  "badge": "one-of-a-kind"
 },
 {
  "id": 26,
  "handle": "pearl-珍珠-dangle-earrings-gold-plated-droplets-stone-of-sensuality",
  "name": "Moon Tide Pearl Earrings",
  "subtitle": "Pearl · gold-plated droplets",
  "type": "Earrings",
  "price": 220.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Pearl_DangleEarrings_GoldPlatedDroplets_StoneofSensuality.jpg?v=1725513509&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Pearl_DangleEarrings_GoldPlatedDroplets_StoneofSensuality2.jpg?v=1725513511&width=720&quality=75"
  ],
  "intentions": [
   "love"
  ],
  "blurb": "Quiet elegance — the ocean's own stone of feminine energy.",
  "rating": 4.7,
  "reviews": 19,
  "badge": "one-of-a-kind"
 },
 {
  "id": 27,
  "handle": "flower-cherry-blossom-agate-櫻花瑪瑙-pendant-necklace-the-stone-of-new-birth",
  "name": "Cherry Blossom New Birth Necklace",
  "subtitle": "Flower Agate pendant",
  "type": "Necklaces",
  "price": 360.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/Flower_CherryBlossom_Agate_PendantNecklace_TheStoneofNewBirth.jpg?v=1725513108&width=720&quality=75"
  ],
  "intentions": [
   "new-beginnings",
   "love"
  ],
  "blurb": "Blossoms frozen in stone — for the chapter you're just beginning.",
  "rating": 4.9,
  "reviews": 27,
  "badge": "one-of-a-kind"
 },
 {
  "id": 28,
  "handle": "amber-necklace",
  "name": "Ancient Sun Amber Necklace",
  "subtitle": "Baltic amber · warm honey tones",
  "type": "Necklaces",
  "price": 358.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/AmberNecklace_MixedBalticAmber_Honey_Lemon_Cherry_Cognac_TitaniumPyriteSpacers.jpg?v=1725514757&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/amber5.jpg?v=1725514760&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/AmberNecklace_MixedBalticAmber_Honey_Lemon_Cherry_Cognac_TitaniumPyriteSpacers2.jpg?v=1725514762&width=720&quality=75"
  ],
  "intentions": [
   "energy",
   "grounding"
  ],
  "blurb": "Forty-million-year-old sunlight, warm against the skin.",
  "rating": 4.8,
  "reviews": 33,
  "badge": "one-of-a-kind"
 },
 {
  "id": 29,
  "handle": "essential-oil-crystal-rollers",
  "name": "Crystal Essential Oil Ritual Roller",
  "subtitle": "Choose your blend & stone",
  "type": "Essential Oil Roller",
  "price": 150.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/7ChakraAlignmentRoller-RV2.jpg?v=1725511643&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/7ChakraAlignmentRoller-RV.jpg?v=1725511647&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/Breathe_Well.png?v=1752480745&width=720&quality=75"
  ],
  "intentions": [
   "calm",
   "energy"
  ],
  "blurb": "Aromatherapy plus crystal energy in a roller that lives in your bag.",
  "rating": 4.8,
  "reviews": 71,
  "badge": null
 },
 {
  "id": 30,
  "handle": "hong-kong-artisan-incense-sticks",
  "name": "Hong Kong Artisan Incense",
  "subtitle": "40-minute ritual burn · 8 pack",
  "type": "Incense",
  "price": 55.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/files/StickIncense-BundleBurning-INNERBLISScopy.jpg?v=1762852247&width=720&quality=75"
  ],
  "intentions": [
   "grounding",
   "calm"
  ],
  "blurb": "Hand-rolled in Hong Kong — clears a room and settles the mind.",
  "rating": 4.7,
  "reviews": 45,
  "badge": null
 },
 {
  "id": 31,
  "handle": "fluorite-mini-tower-the-stone-of-positivity-萤石",
  "name": "Fluorite Focus Tower",
  "subtitle": "The stone of positivity",
  "type": "Loose Stones",
  "price": 250.0,
  "compare": 275.0,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/InnerBliss-Fluorite-Tower_S_-TheStoneofPositivity_copy.jpg?v=1725514110&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/InnerBliss-Fluorite-Tower_S_-TheStoneofPositivity_5copy.jpg?v=1725514113&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/InnerBliss-Fluorite-Tower_S_-TheStoneofPositivity_4copy.jpg?v=1725514115&width=720&quality=75"
  ],
  "intentions": [
   "energy",
   "intuition"
  ],
  "blurb": "Rainbow layers for clear thinking — the study-desk crystal.",
  "rating": 4.8,
  "reviews": 36,
  "badge": null
 },
 {
  "id": 32,
  "handle": "lapis-lazuli-青金石-stud-earrings-stone-of-truth-wisdom",
  "name": "Truth & Wisdom Lapis Studs",
  "subtitle": "Lapis Lazuli · everyday studs",
  "type": "Earrings",
  "price": 170.0,
  "compare": null,
  "images": [
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/LapisLazuli_StudEarrings_StoneofTruth_Wisdom.jpg?v=1725513440&width=720&quality=75",
   "https://cdn.shopify.com/s/files/1/0592/2655/4500/products/LapisLazuli_StudEarrings_StoneofTruth_Wisdom2.jpg?v=1725513442&width=720&quality=75"
  ],
  "intentions": [
   "intuition"
  ],
  "blurb": "Deep-sky lapis for speaking your truth — subtle enough for every day.",
  "rating": 4.7,
  "reviews": 24,
  "badge": null
 }
];

const INTENTIONS = {
 "protection": {
  "name": "Protection",
  "tag": "Guard your energy",
  "desc": "Shielding stones for empaths, commuters and anyone who absorbs the room."
 },
 "calm": {
  "name": "Calm & Anxiety Relief",
  "tag": "Quiet the noise",
  "desc": "Soothing stones for racing minds, restless nights and heavy days."
 },
 "love": {
  "name": "Love & Self-Love",
  "tag": "Open the heart",
  "desc": "For deeper connection — with a partner, a friend, or yourself."
 },
 "abundance": {
  "name": "Abundance & Success",
  "tag": "Invite prosperity",
  "desc": "Merchant stones worn for confidence, opportunity and growth."
 },
 "energy": {
  "name": "Energy & Focus",
  "tag": "Spark momentum",
  "desc": "Ignition stones for creatives, founders and slow mornings."
 },
 "grounding": {
  "name": "Grounding",
  "tag": "Come back to earth",
  "desc": "Root-steady stones for scattered days and busy cities."
 },
 "intuition": {
  "name": "Intuition & Clarity",
  "tag": "Trust your knowing",
  "desc": "Third-eye stones for decisions, dreams and inner navigation."
 },
 "new-beginnings": {
  "name": "New Beginnings",
  "tag": "Start the chapter",
  "desc": "Fresh-start stones for new homes, new roles, new selves."
 }
};
