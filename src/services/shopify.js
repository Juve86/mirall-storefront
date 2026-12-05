/**
 * Shopify Storefront API Client & Mock Data Service
 * 
 * Supports two modes:
 * 1. Live Shopify Storefront mode (when environment variables are provided)
 * 2. Premium Balearic Fragrance Mock mode (default fallback with elegant Unsplash imagery)
 */

const RAW_SHOPIFY_DOMAIN = import.meta.env.VITE_SHOPIFY_DOMAIN || 'wtrbm9-c0.myshopify.com';
const CLEANED_SHOPIFY_DOMAIN = RAW_SHOPIFY_DOMAIN
  .trim()
  .replace(/^https?:\/\//i, '')
  .replace(/^www\./i, '')
  .replace(/\/+$/, '');
const SHOPIFY_DOMAIN =
  !CLEANED_SHOPIFY_DOMAIN || CLEANED_SHOPIFY_DOMAIN.toLowerCase() === 'mirallperfums.myshopify.com'
    ? 'wtrbm9-c0.myshopify.com'
    : CLEANED_SHOPIFY_DOMAIN;
const STOREFRONT_TOKEN = (
  import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
  import.meta.env.VITE_STOREFRONT_TOKEN ||
  '1e103130e85a6af72a0597f689c3e80b'
).trim();
const API_VERSION = '2025-01';
export const CART_ID_STORAGE_KEY = 'mirall_shopify_cart_id';
export const COMPLIMENTARY_SAMPLE_ATTR_KEY = 'Complimentary 1ml Sample';
export const SELECT_SAMPLE_LABEL = 'Select a sample';
export const NO_SAMPLE_VALUE = 'No sample';

export const SAMPLE_FRAGRANCE_OPTIONS = [
  'Nº 1 - Dolç Fosc',
  'Nº 2 - Llevant',
  'Nº 3 - Oratge',
  'Nº 4 - Caliu',
  'Nº 5 - Fum Negre',
  'Nº 6 - Núvol Dolç',
  'Nº 7 - Vainilla Ombrívola',
  'Nº 8 - Cirera Fosca',
  'Nº 9 - Caló',
  'Nº 10 - Flor de Nit'
];

export const buildSampleAttributes = (selectedSample) => {
  const cleaned = (selectedSample || '').trim();
  if (
    !cleaned ||
    cleaned.toLowerCase() === SELECT_SAMPLE_LABEL.toLowerCase() ||
    cleaned.toLowerCase() === NO_SAMPLE_VALUE.toLowerCase()
  ) {
    return [];
  }
  return [{ key: COMPLIMENTARY_SAMPLE_ATTR_KEY, value: cleaned }];
};

export const extractSampleFromAttributes = (attributes) => {
  if (!Array.isArray(attributes)) return '';
  const match = attributes.find(
    (attr) => attr?.key === COMPLIMENTARY_SAMPLE_ATTR_KEY && attr?.value
  );
  if (!match) return '';
  return match.value.trim().replace(/^No\s+(\d+)/i, 'Nº $1');
};

const isLiveMode = !!(SHOPIFY_DOMAIN && STOREFRONT_TOKEN);

if (isLiveMode) {
  console.log(`[MIRALL Shopify Service] Live Mode Active for: ${SHOPIFY_DOMAIN} (API ${API_VERSION})`);
} else {
  console.log('[MIRALL Shopify Service] Running in Mock Mode. Configure .env for live Shopify integration.');
}

// -------------------------------------------------------------
// 1. MOCK DATA FOR MIRALL FRAGRANCES (10 Perfumes & 2 Sets)
// -------------------------------------------------------------
export const INITIAL_PRODUCTS = [
  {
    id: 'mirall-prod-1',
    title: 'No 1 - Dolç Fosc',
    handle: 'no-1-dolc-fosc',
    description: 'Dolç Fosc (DOHLSS FAWSK) is warmth turned to shadow. A dark sweetness that opens bright and citrus-lit, then folds inward — spice, smoke, and salt-kissed sugar settling deep into the skin. It feels like dusk falling over sun-baked earth: the last light still golden, but the air already cooling into something richer, quieter, and faintly indulgent. Sweet, but never soft — this is caramel with shadows in it.',
    priceRange: { minVariantPrice: { amount: '118.0', currencyCode: 'USD' } },
    images: [
      { url: '/images/no_1_dolc_fosc.jpg', altText: 'No 1 - Dolç Fosc Eau de Parfum' },
      { url: '/images/no_1_dolc_fosc_hover.jpg', altText: 'Dolç Fosc Botanicals' }
    ],
    notes: {
      top: 'lime · neroli',
      heart: 'cardamom · cinnamon',
      base: 'amberwood · caramel'
    },
    pdpNotes: ['Persian Lime', 'Tunisian Neroli', 'Cardamom', 'Ceylon Cinnamon', 'Amberwood F', 'Salted Caramel'],
    inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, CINNAMAL, EUGENOL, CITRAL, GERANIOL, FARNESOL.',
    volume: '30ml',
    concentration: 'Aigua de Perfum',
    magazineImage: '/images/no_1_dolc_fosc_magazine.jpg',
    variants: [{ id: 'gid://shopify/ProductVariant/67877049860192', title: '30ml', price: { amount: '118.0', currencyCode: 'USD' }, availableForSale: true }]
  },
  {
    id: 'mirall-prod-2',
    title: 'No 2 - Llevant',
    handle: 'no-2-llevant',
    description: "Llevant (leh-VAHNT) is named for the easterly wind that sweeps across Mallorca's coast — and it moves the same way. Bright citrus opens like sun breaking over water, then gives way to something briny and vast: sea spray, wet stone, and moss clinging to shaded rock. Musk and amber settle underneath like warmth held in skin after a swim. It's the feeling of standing at the shoreline at the exact moment morning turns to midday — clean, expansive, alive.",
    priceRange: { minVariantPrice: { amount: '118.0', currencyCode: 'USD' } },
    images: [
      { url: '/images/no_2_llevant.jpg', altText: 'No 2 - Llevant Eau de Parfum' },
      { url: '/images/no_2_llevant_hover.jpg', altText: 'Llevant Botanicals' },
      { url: '/images/no_2_llevant_2.jpg', altText: 'No 2 - Llevant by the Shore' }
    ],
    notes: {
      top: 'bergamot · mandarin',
      heart: 'ocean waves · musk',
      base: 'amber · moss'
    },
    pdpNotes: ['Ionian Bergamot', 'Red Mandarin', 'Ocean Waves', 'Musk', 'Amber', 'Moss'],
    inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, CITRAL, GERANIOL, CITRONELLOL, FARNESOL.',
    volume: '30ml',
    concentration: 'Aigua de Perfum',
    variants: [{ id: 'gid://shopify/ProductVariant/67877110022240', title: '30ml', price: { amount: '118.0', currencyCode: 'USD' }, availableForSale: true }]
  },
  {
    id: 'mirall-prod-3',
    title: 'No 3 - Oratge',
    handle: 'no-3-oratge',
    description: "Oratge (oh-RAH-juh) means the weather itself — the charged, shifting air before a storm breaks over the island. This is that pressure made scent: a metallic, electric brightness crackling at the top, then saffron bleeding in like a strange gold light through storm clouds. Dry woods and Moroccan orris root ground it, amber and musk holding the calm at the center of the disturbance. It doesn't feel stormy so much as it feels like standing outside during one — alert, charged, and strangely still.",
    priceRange: { minVariantPrice: { amount: '123.0', currencyCode: 'USD' } },
    images: [
      { url: '/images/no_3_oratge.jpg', altText: 'No 3 - Oratge Eau de Parfum' },
      { url: '/images/no_3_oratge_hover.jpg', altText: 'Oratge Botanicals' },
      { url: '/images/no_3_oratge_2.jpg', altText: 'No 3 - Oratge Sunlit Marble' }
    ],
    notes: {
      top: 'saffron · aldehydes',
      heart: 'orris · dry woods',
      base: 'amber · musk'
    },
    pdpNotes: ['Saffron', 'Aldehydes', 'Moroccan Orris Root', 'Dry Woods', 'Amber', 'Musk'],
    inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, EUGENOL, CITRAL, GERANIOL, CITRONELLOL, ISOEUGENOL, BENZYL BENZOATE..',
    volume: '30ml',
    concentration: 'Aigua de Perfum',
    variants: [{ id: 'gid://shopify/ProductVariant/67877135614048', title: '30ml', price: { amount: '123.0', currencyCode: 'USD' }, availableForSale: true }]
  },
  {
    id: 'mirall-prod-4',
    title: 'No 4 - Caliu',
    handle: 'no-4-caliu',
    description: "Caliu (kah-LEE-oo) captures raw Balearic heat — the charge in the air where sea breeze meets sun-scorched earth. It arrives cold: bitter grapefruit and crushed spearmint sparking against the skin. Then it deepens — aromatic lavender and fractured patchouli settling into a smoldering field of smoked cashmeran, mineral amber, and dark vanilla absolute. Bracing first, then radiant. It doesn't fade — it lingers as presence.",
    priceRange: { minVariantPrice: { amount: '118.0', currencyCode: 'USD' } },
    images: [
      { url: '/images/no_4_caliu.jpg', altText: 'No 4 - Caliu Eau de Parfum' },
      { url: '/images/no_4_caliu_hover.jpg', altText: 'Patchouli and Lavender texture' }
    ],
    notes: {
      top: 'spearmint · grapefruit',
      heart: 'patchouli · lavender',
      base: 'white musk · ambrofix'
    },
    pdpNotes: ['Bulgarian Spearmint', 'Italian Grapefruit', 'Patchouli SFE', 'Spanish Lavender', 'White Musk Accord', 'Ambrofix', 'Vanilla Absolute'],
    inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, CITRONELLOL, GERANIOL, COUMARIN, CITRAL, BENZYL ALCOHOL, FARNESOL, EUGENOL.',
    volume: '30ml',
    concentration: 'Aigua de Perfum',
    variants: [{ id: 'gid://shopify/ProductVariant/67877148328032', title: '30ml', price: { amount: '118.0', currencyCode: 'USD' }, availableForSale: true }]
  },
  {
    id: 'mirall-prod-5',
    title: 'No 5 - Fum Negre',
    handle: 'no-5-fum-negre',
    description: "Fum Negre (FOOM NEH-greh) means black smoke — and it opens like something just extinguished, still warm at the edges. Green notes flicker first, sharp and alive, before the fire settles into a deep, resinous hush: oud, palo santo, and sandalwood layering into something dark, sacred, and smoldering. This isn't smoke as destruction — it's smoke as ritual, the scent left behind after something has burned slow and been let go. Heavy, quiet, and strangely peaceful.",
    priceRange: { minVariantPrice: { amount: '123.0', currencyCode: 'USD' } },
    images: [
      { url: '/images/no_5_fum_negre.jpg', altText: 'No 5 - Fum Negre Eau de Parfum' },
      { url: '/images/no_5_fum_negre_hover.jpg', altText: 'Fum Negre Botanicals' },
      { url: '/images/no_5_fum_negre_2.jpg', altText: 'No 5 - Fum Negre Weathered Wood' }
    ],
    notes: {
      top: 'green notes · ambrofix',
      heart: 'oud · sandalwood',
      base: 'palo santo · amyris'
    },
    pdpNotes: ['Green Notes', 'Ambrofix™', 'Vietnamese Oud', 'Sandalwood', 'Palo Santo', 'Amyris'],
    inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, COUMARIN, ALPHA-ISOMETHYL IONONE, AMYL CINNAMAL, BENZYL ALCOHOL, EUGENOL, FARNESOL, GERANIOL, CITRAL, ISOEUGENOL..',
    volume: '30ml',
    concentration: 'Aigua de Perfum',
    variants: [{ id: 'gid://shopify/ProductVariant/67877152653408', title: '30ml', price: { amount: '123.0', currencyCode: 'USD' }, availableForSale: true }]
  },
  {
    id: 'mirall-prod-6',
    title: 'No 6 - Núvol Dolç',
    handle: 'no-6-nuvol-dolc',
    description: "Núvol Dolç (NOO-vohl DOHLSS) means sweet cloud — soft, weightless, and lit from within. It opens bright and juicy, lemon and pear catching the light like fruit still warm from the sun, before peony and raspberry drift in, delicate and faintly blushed. Underneath, a creamy hush settles — lactones and vanillin folding everything into something soft-focus and gently sweet. Musk lingers last, close and quiet. It doesn't smell like dessert so much as it feels like one: pillowy, sunlit, and impossible not to smile at.",
    priceRange: { minVariantPrice: { amount: '118.0', currencyCode: 'USD' } },
    images: [
      { url: '/images/no_6_nuvol_dolc_1.jpg', altText: 'No 6 - Núvol Dolç Eau de Parfum' },
      { url: '/images/no_6_nuvol_dolc_3.jpg', altText: 'Núvol Dolç Botanicals' },
      { url: '/images/no_6_nuvol_dolc_2.jpg', altText: 'No 6 - Núvol Dolç in the Clouds' }
    ],
    notes: {
      top: 'lemon · pear',
      heart: 'peony · raspberry',
      base: 'creme · musk'
    },
    pdpNotes: ['Amalfi Lemon', 'Pear', 'Peony', 'Raspberry', 'Crème', 'Musk'],
    inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, BENZYL SALICYLATE, HYDROXYCITRONELLAL, ALPHA-ISOMETHYL IONONE, CITRAL, GERANIOL, CITRONELLOL, COUMARIN, FARNESOL, BENZYL ALCOHOL, BENZYL BENZOATE.',
    volume: '30ml',
    concentration: 'Aigua de Perfum',
    variants: [{ id: 'gid://shopify/ProductVariant/67877153570912', title: '30ml', price: { amount: '118.0', currencyCode: 'USD' }, availableForSale: true }]
  },
  {
    id: 'mirall-prod-7',
    title: 'No 7 - Vainilla Ombrívola',
    handle: 'no-7-vainilla-ombrivola',
    description: "Vainilla Ombrívola (vy-NEE-lyuh ohm-BREE-voh-luh) means shadowed vanilla — sweetness with something darker moving underneath it. Dry cedarwood and dark vanilla open first, casting a warm, structured shade before Comoros ylang ylang and magnolia bloom through the heart — soft, heady, and luminous against the dim wood. White chocolate and musk settle deep and rich at the base, never sugary, more like dessert eaten in low light than in daytime sun. It's vanilla reimagined as something moody and grown-up: creamy, dim, and faintly seductive.",
    priceRange: { minVariantPrice: { amount: '123.0', currencyCode: 'USD' } },
    images: [
      { url: '/images/no_7_vainilla_ombrivola.jpg', altText: 'No 7 - Vainilla Ombrívola Eau de Parfum' },
      { url: '/images/no_7_vainilla_ombrivola_hover.jpg', altText: 'Vainilla Ombrívola Botanicals' }
    ],
    notes: {
      top: 'cedarwood · vanilla',
      heart: 'ylang ylang · magnolia',
      base: 'white chocolate · musk'
    },
    pdpNotes: ['Cedarwood', 'Vanilla', 'Comoros Ylang Ylang', 'Magnolia', 'White Chocolate', 'Musk (Muscone Laevo & Globalide)'],
    inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, COUMARIN, LINALOOL, LIMONENE, BENZYL BENZOATE, GERANIOL, CITRONELLOL, BENZYL SALICYLATE, FARNESOL, CITRAL, EUGENOL, BENZYL ALCOHOL, ISOEUGENOL.',
    volume: '30ml',
    concentration: 'Aigua de Perfum',
    variants: [{ id: 'gid://shopify/ProductVariant/67877153636448', title: '30ml', price: { amount: '123.0', currencyCode: 'USD' }, availableForSale: true }]
  },
  {
    id: 'mirall-prod-8',
    title: 'No 8 - Cirera Fosca',
    handle: 'no-8-cirera-fosca',
    description: "Cirera Fosca (see-REH-ruh FAWS-kuh) — the dark cherry — sweet, boozy, and edged with something a little wild. Candied sugar opens first, playful and nostalgic, before cherry liqueur deepens it into something richer and more intoxicating, like fruit steeped too long. Mochi and jasmine soften the edges, chewy-sweet and delicately floral, while sandalwood and moss pull everything back down to earth. It's dessert with an undertow — sweet at first glance, but darker and more layered the longer it lingers.",
    priceRange: { minVariantPrice: { amount: '123.0', currencyCode: 'USD' } },
    images: [
      { url: '/images/no_8_cirera_fosca.jpg', altText: 'No 8 - Cirera Fosca Eau de Parfum' },
      { url: '/images/no_8_cirera_fosca_hover.jpg', altText: 'Cirera Fosca Botanicals' }
    ],
    notes: {
      top: 'candy · cherry liqueur',
      heart: 'mochi · jasmine',
      base: 'sandalwood · moss'
    },
    pdpNotes: ['Candy', 'Cherry Liqueur', 'Mochi', 'Jasmine', 'Sandalwood', 'IFRA-Compliant Moss'],
    inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, VANILLIN, COUMARIN, LIMONENE, LINALOOL, BENZYL BENZOATE, CINNAMAL, EUGENOL, ANISYL ALCOHOL, EVERNIA PRUNASTRI (OAKMOSS) EXTRACT, EVERNIA FURFURACEA (TREEMOSS) EXTRACT, BENZYL CINNAMATE, GERANIOL, CITRAL, FARNESOL, BENZYL ALCOHOL, ISOEUGENOL, CINNAMYL ALCOHOL',
    volume: '30ml',
    concentration: 'Aigua de Perfum',
    variants: [{ id: 'gid://shopify/ProductVariant/67877158551648', title: '30ml', price: { amount: '123.0', currencyCode: 'USD' }, availableForSale: true }]
  },
  {
    id: 'mirall-prod-9',
    title: 'No 9 - Caló',
    handle: 'no-9-calo',
    description: "Caló (kah-LOH) is a hidden cove — a small, secret inlet where the water goes still and the light turns soft. Red mandarin and aldehydes open bright, almost sparkling, like sun hitting water at the entrance of the cove. Orris and orange flower settle it into something powdery and warm, tucked away from the wind. Vetiver and white musk hold the base steady — dry, quiet, and rooted. It feels like slipping somewhere private: bright at the edges, calm at the center.",
    priceRange: { minVariantPrice: { amount: '118.0', currencyCode: 'USD' } },
    images: [
      { url: '/images/no_9_calo.jpg', altText: 'No 9 - Caló Eau de Parfum' },
      { url: '/images/no_9_calo_d_en_real_hover.jpg', altText: 'Caló Botanicals' }
    ],
    notes: {
      top: 'mandarin · aldehydes',
      heart: 'orris · orange flower',
      base: 'musk · vetiver'
    },
    pdpNotes: ['Red Mandarin', 'Aldehydes', 'Orris Butter', 'Tunisian Orange Flower Absolute', 'White Musk Accord', 'Vetiver SFE'],
    inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, ALPHA-ISOMETHYL IONONE, COUMARIN, GERANIOL, CITRONELLOL, CITRAL, ISOEUGENOL, FARNESOL, BENZYL ALCOHOL, BENZYL BENZOATE.',
    volume: '30ml',
    concentration: 'Aigua de Perfum',
    variants: [{ id: 'gid://shopify/ProductVariant/67877160976480', title: '30ml', price: { amount: '118.0', currencyCode: 'USD' }, availableForSale: true }]
  },
  {
    id: 'mirall-prod-10',
    title: 'No 10 - Flor de Nit',
    handle: 'no-10-flor-de-nit',
    description: "Flor de Nit (FLOR duh NEET) — the night flower — the moment a garden opens up after dark, when white petals seem to glow brighter than they did in daylight. It starts with freshly cut green notes and heady, narcotic tuberose — and that tuberose lingers throughout the entire composition, weaving through apricot's soft ripeness and luminous magnolia before settling into crème and skin-close musk until morning. It's a flower that only fully blooms once no one's watching.",
    priceRange: { minVariantPrice: { amount: '123.0', currencyCode: 'USD' } },
    images: [
      { url: '/images/no_10_flor_de_nit.jpg', altText: 'No 10 - Flor De Nit Eau de Parfum' },
      { url: '/images/no_10_flor_de_nit_hover.jpg', altText: 'Flor De Nit Botanicals' },
      { url: '/images/no_10_flor_de_nit_2.jpg', altText: 'No 10 - Flor De Nit in White Blossoms' }
    ],
    notes: {
      top: 'tuberose · green notes',
      heart: 'apricot · magnolia',
      base: 'musk · creme'
    },
    pdpNotes: ['Tuberose Absolute', 'Green Notes', 'Apricot', 'Magnolia Heart', 'Crème', 'Musk'],
    inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, BENZYL SALICYLATE, LINALOOL, LIMONENE, BENZYL BENZOATE, GERANIOL, ANISYL ALCOHOL, FARNESOL, CITRONELLOL, ISOEUGENOL, BENZYL ALCOHOL, CITRAL, EUGENOL.',
    volume: '30ml',
    concentration: 'Aigua de Perfum',
    variants: [{ id: 'gid://shopify/ProductVariant/67877163008096', title: '30ml', price: { amount: '123.0', currencyCode: 'USD' }, availableForSale: true }]
  },
  {
    id: 'mirall-prod-12',
    title: 'Aspre Discovery Set',
    handle: 'aspre-discovery-set',
    description: 'Aspre (AHS-pruh) — the Balearic Catalan term for rugged, dry, and raw. Built around the untamed terrain of rocky coastal cliffs, wild Garrigue scrubland, and sun-baked timber beaten by sea spray. This collection leans deep, structured, and resinous—balancing crisp salinity with bitter citrus, earthy aromatics, and dark mineral depth.',
    priceRange: { minVariantPrice: { amount: '48.0', currencyCode: 'USD' } },
    images: [
      { url: '/images/discovery_set.jpg', altText: 'Aspre Discovery Set' }
    ],
    notes: {
      top: 'SAMPLES OF No 01-05',
      heart: '',
      base: ''
    },
    volume: '5 × 2ml',
    concentration: 'Aigua de Perfum',
    variants: [{ id: 'gid://shopify/ProductVariant/67877165301856', title: '5 × 2ml', price: { amount: '48.0', currencyCode: 'USD' }, availableForSale: true }]
  },
  {
    id: 'mirall-prod-11',
    title: 'Suau Discovery Set',
    handle: 'suau-discovery-set',
    description: 'Suau (soo-OW) — the Balearic Catalan word for soft, tender, and smooth. Inspired by the gentle warmth of Mediterranean dusk, salt-warmed skin, and late-blooming island flora, this curation explores the intimate, luminous side of the collection. A tactile wardrobe of delicate woods, creamy vanillas, and narcotic white petals—composed for effortless wear and quiet confidence.',
    priceRange: { minVariantPrice: { amount: '48.0', currencyCode: 'USD' } },
    images: [
      { url: '/images/discovery_set.jpg', altText: 'Suau Discovery Set' }
    ],
    notes: {
      top: 'SAMPLES OF No 06–10',
      heart: '',
      base: ''
    },
    volume: '5 × 2ml',
    concentration: 'Aigua de Perfum',
    variants: [{ id: 'gid://shopify/ProductVariant/67877166219360', title: '5 × 2ml', price: { amount: '48.0', currencyCode: 'USD' }, availableForSale: true }]
  }
];

const MOCK_PRODUCTS = INITIAL_PRODUCTS;

const MOCK_COLLECTIONS = [
  {
    id: 'mock-coll-1',
    title: 'La Colección',
    handle: 'la-coleccion',
    description: 'Our signature line of fragrances and discovery sets.',
    products: MOCK_PRODUCTS
  }
];

// Helper to double-check if image loads, otherwise use fallback Unsplash URLs
export const getProductImage = (product, index = 0) => {
  const images = product.images;
  if (!images || images.length === 0) return 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800';
  const imgObj = images[index] || images[0];
  return imgObj.url;
};

// -------------------------------------------------------------
// 2. LIVE SHOPIFY API CALLS
// -------------------------------------------------------------
async function shopifyFetch({ query, variables = {} }) {
  try {
    const url = `https://${SHOPIFY_DOMAIN}/api/${API_VERSION}/graphql.json`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
      throw new Error(`Shopify HTTP error status: ${response.status}`);
    }

    const json = await response.json();
    if (json.errors) {
      throw new Error(`Shopify GraphQL Errors: ${JSON.stringify(json.errors)}`);
    }
    return json.data;
  } catch (error) {
    console.error('Failed shopifyFetch:', error);
    throw error;
  }
}

// -------------------------------------------------------------
// 3. EXPORTED SERVICE API
// -------------------------------------------------------------
const HOVER_IMAGES = {
  'mirall-prod-1': '/images/no_1_dolc_fosc_hover.jpg',
  'mirall-prod-2': '/images/no_2_llevant_hover.jpg',
  'mirall-prod-3': '/images/no_3_oratge_hover.jpg',
  'mirall-prod-4': '/images/no_4_caliu_hover.jpg',
  'mirall-prod-5': '/images/no_5_fum_negre_hover.jpg',
  'mirall-prod-6': '/images/no_6_nuvol_dolc_3.jpg',
  'mirall-prod-7': '/images/no_7_vainilla_ombrivola_hover.jpg',
  'mirall-prod-8': '/images/no_8_cirera_fosca_hover.jpg',
  'mirall-prod-9': '/images/no_9_calo_d_en_real_hover.jpg',
  'mirall-prod-10': '/images/no_10_flor_de_nit_hover.jpg',
  'mirall-prod-11': '/images/discovery_set.jpg',
  'mirall-prod-12': '/images/discovery_set.jpg'
};

const findLocalMock = (node) => {
  if (!node) return null;
  if (node.handle) {
    const byHandle = MOCK_PRODUCTS.find(p => p.handle.toLowerCase() === node.handle.toLowerCase());
    if (byHandle) return byHandle;
  }
  if (!node.title) return null;
  const titleLower = node.title.toLowerCase();
  
  if (titleLower.includes('dolç fosc') || titleLower.includes('dolc fosc') || titleLower.includes('no 1') || titleLower.includes('no. 1')) {
    return MOCK_PRODUCTS.find(p => p.id === 'mirall-prod-1');
  }
  if (titleLower.includes('llevant') || titleLower.includes('no 2') || titleLower.includes('no. 2')) {
    return MOCK_PRODUCTS.find(p => p.id === 'mirall-prod-2');
  }
  if (titleLower.includes('oratge') || titleLower.includes('no 3') || titleLower.includes('no. 3')) {
    return MOCK_PRODUCTS.find(p => p.id === 'mirall-prod-3');
  }
  if (titleLower.includes('caliu') || titleLower.includes('no 4') || titleLower.includes('no. 4')) {
    return MOCK_PRODUCTS.find(p => p.id === 'mirall-prod-4');
  }
  if (titleLower.includes('fum negre') || titleLower.includes('no 5') || titleLower.includes('no. 5')) {
    return MOCK_PRODUCTS.find(p => p.id === 'mirall-prod-5');
  }
  if (titleLower.includes('núvol dolç') || titleLower.includes('nuvol dolc') || titleLower.includes('no 6') || titleLower.includes('no. 6')) {
    return MOCK_PRODUCTS.find(p => p.id === 'mirall-prod-6');
  }
  if (titleLower.includes('vainilla ombrívola') || titleLower.includes('vainilla ombrivola') || titleLower.includes('no 7') || titleLower.includes('no. 7')) {
    return MOCK_PRODUCTS.find(p => p.id === 'mirall-prod-7');
  }
  if (titleLower.includes('cirera fosca') || titleLower.includes('no 8') || titleLower.includes('no. 8')) {
    return MOCK_PRODUCTS.find(p => p.id === 'mirall-prod-8');
  }
  if (titleLower.includes('caló') || titleLower.includes('calo') || titleLower.includes('no 9') || titleLower.includes('no. 9')) {
    return MOCK_PRODUCTS.find(p => p.id === 'mirall-prod-9');
  }
  if (titleLower.includes('flor de nit') || titleLower.includes('no 10') || titleLower.includes('no. 10')) {
    return MOCK_PRODUCTS.find(p => p.id === 'mirall-prod-10');
  }
  if (titleLower.includes('aspre') || titleLower.includes('no 12') || titleLower.includes('no. 12')) {
    return MOCK_PRODUCTS.find(p => p.id === 'mirall-prod-12');
  }
  if (titleLower.includes('suau') || titleLower.includes('no 11') || titleLower.includes('no. 11')) {
    return MOCK_PRODUCTS.find(p => p.id === 'mirall-prod-11');
  }
  
  return MOCK_PRODUCTS.find(p => p.id === node.id || p.handle === node.handle);
};

const mergeShopifyNodeWithMock = (node, localMock) => {
  let imagesMapped = node.images?.edges ? node.images.edges.map(e => e.node) : [];
  if (localMock) {
    if (localMock.images && localMock.images.length > 0) {
      imagesMapped = [...localMock.images];
    } else {
      const mainUrl = '/images/no_4_caliu.jpg';
      const hoverUrl = HOVER_IMAGES[localMock.id] || '/images/no_4_caliu_hover.jpg';
      imagesMapped = [
        { url: mainUrl, altText: `${localMock.title} main image` },
        { url: hoverUrl, altText: `${localMock.title} hover image` }
      ];
    }
  }

  const liveVariants = node.variants?.edges ? node.variants.edges.map(e => e.node) : [];

  return {
    ...(localMock || {}),
    ...node,
    id: localMock ? localMock.id : node.id,
    title: localMock ? localMock.title : node.title,
    handle: node.handle || (localMock ? localMock.handle : ''),
    shopifyId: node.id,
    priceRange: node.priceRange || localMock?.priceRange,
    images: imagesMapped,
    variants: liveVariants.length > 0 ? liveVariants : (localMock?.variants || []),
    description: localMock ? localMock.description : node.description,
    notes: localMock ? localMock.notes : (node.notes || {}),
    pdpNotes: localMock ? localMock.pdpNotes : [],
    inciIngredients: localMock ? localMock.inciIngredients : '',
    concentration: localMock ? localMock.concentration : (node.concentration || 'Aigua de Perfum'),
    volume: localMock ? localMock.volume : (node.volume || '30ml')
  };
};

const PRODUCT_FIELDS_FRAGMENT = `
  fragment ProductFields on Product {
    id
    title
    handle
    description
    availableForSale
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    images(first: 5) {
      edges {
        node {
          url
          altText
        }
      }
    }
    variants(first: 10) {
      edges {
        node {
          id
          title
          availableForSale
          price {
            amount
            currencyCode
          }
        }
      }
    }
  }
`;

const CART_FIELDS_FRAGMENT = `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    lines(first: 50) {
      edges {
        node {
          id
          quantity
          attributes {
            key
            value
          }
          merchandise {
            ... on ProductVariant {
              id
              title
              availableForSale
              price {
                amount
                currencyCode
              }
              product {
                id
                handle
                title
              }
            }
          }
        }
      }
    }
  }
`;

const isShopifyGid = (id) => typeof id === 'string' && id.startsWith('gid://shopify/');

export const shopifyService = {
  getStoredCartId() {
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(CART_ID_STORAGE_KEY);
  },

  setStoredCartId(cartId) {
    if (typeof window === 'undefined') return;
    if (cartId) {
      window.localStorage.setItem(CART_ID_STORAGE_KEY, cartId);
    } else {
      window.localStorage.removeItem(CART_ID_STORAGE_KEY);
    }
  },

  async getProductByHandle(handle) {
    if (!isLiveMode) {
      return MOCK_PRODUCTS.find(p => p.handle === handle) || null;
    }

    const query = `
      ${PRODUCT_FIELDS_FRAGMENT}
      query getProductByHandle($handle: String!) {
        product(handle: $handle) {
          ...ProductFields
        }
      }
    `;

    try {
      const data = await shopifyFetch({ query, variables: { handle } });
      if (!data?.product) return null;
      const localMock = findLocalMock(data.product) || MOCK_PRODUCTS.find(p => p.handle === handle);
      return mergeShopifyNodeWithMock(data.product, localMock);
    } catch (e) {
      console.warn(`Failed to fetch product by handle "${handle}":`, e);
      return null;
    }
  },

  async getProducts() {
    if (!isLiveMode) {
      return MOCK_PRODUCTS;
    }

    // Query each known handle explicitly AND fetch the first 30 products so
    // any handle variations in Shopify Admin are also matched seamlessly.
    const handleQueries = MOCK_PRODUCTS.map(
      (p, idx) => `p${idx}: product(handle: "${p.handle}") { ...ProductFields }`
    ).join('\n        ');

    const query = `
      ${PRODUCT_FIELDS_FRAGMENT}
      query getProductsByHandleAndList {
        ${handleQueries}
        allProducts: products(first: 30) {
          edges {
            node {
              ...ProductFields
            }
          }
        }
      }
    `;

    try {
      const data = await shopifyFetch({ query });
      const matchedByMockId = new Map();
      const extraShopifyProducts = [];

      // 1. Direct handle matches (p0..p11)
      MOCK_PRODUCTS.forEach((mockProd, idx) => {
        const node = data?.[`p${idx}`];
        if (node) {
          matchedByMockId.set(mockProd.id, mergeShopifyNodeWithMock(node, mockProd));
        }
      });

      // 2. Fallback title/handle matches from products(first: 30)
      const allEdges = data?.allProducts?.edges || [];
      allEdges.forEach(({ node }) => {
        if (!node) return;
        const localMock = findLocalMock(node);
        if (localMock) {
          if (!matchedByMockId.has(localMock.id)) {
            matchedByMockId.set(localMock.id, mergeShopifyNodeWithMock(node, localMock));
          }
        } else {
          extraShopifyProducts.push(mergeShopifyNodeWithMock(node, null));
        }
      });

      // Merge live Shopify data onto our 12 catalog products so every product
      // published in Shopify uses real Shopify variant GIDs, pricing & inventory.
      const mergedCatalog = MOCK_PRODUCTS.map(mockProd =>
        matchedByMockId.get(mockProd.id) || mockProd
      );

      return [...mergedCatalog, ...extraShopifyProducts];
    } catch (e) {
      console.warn('Shopify fetch failed, falling back to mock products.', e);
      return MOCK_PRODUCTS;
    }
  },

  async getCollections() {
    if (!isLiveMode) {
      return MOCK_COLLECTIONS;
    }

    const query = `
      query getCollections {
        collections(first: 5) {
          edges {
            node {
              id
              title
              handle
              description
              products(first: 20) {
                edges {
                  node {
                    id
                    title
                    handle
                    description
                    priceRange {
                      minVariantPrice {
                        amount
                        currencyCode
                      }
                    }
                    images(first: 5) {
                      edges {
                        node {
                          url: url
                          altText
                        }
                      }
                    }
                    variants(first: 5) {
                      edges {
                        node {
                          id
                          title
                          price {
                            amount
                            currencyCode
                          }
                          availableForSale
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    `;

    try {
      const data = await shopifyFetch({ query });
      return data.collections.edges.map(edge => {
        const node = edge.node;
        return {
          ...node,
          products: node.products.edges.map(e => {
            const prodNode = e.node;
            const localMock = findLocalMock(prodNode);
            const imagesMapped = prodNode.images.edges.map(img => img.node);
            
            if (localMock) {
              const mainUrl = localMock.images?.[0]?.url || '/images/no_4_caliu.jpg';
              const hoverUrl = HOVER_IMAGES[localMock.id] || '/images/no_4_caliu_hover.jpg';
              
              if (imagesMapped.length === 0) {
                imagesMapped.push({ url: mainUrl, altText: `${localMock.title} main image` });
              } else {
                imagesMapped[0] = { url: mainUrl, altText: `${localMock.title} main image` };
              }
              
              if (imagesMapped.length === 1) {
                imagesMapped.push({ url: hoverUrl, altText: `${localMock.title} hover image` });
              } else if (imagesMapped.length > 1) {
                imagesMapped[1] = { url: hoverUrl, altText: `${localMock.title} hover image` };
              }
            }
            
            return {
              ...prodNode,
              id: localMock ? localMock.id : prodNode.id,
              shopifyId: prodNode.id,
              images: imagesMapped,
              variants: prodNode.variants.edges.map(v => v.node),
              description: localMock ? localMock.description : prodNode.description,
              notes: localMock ? localMock.notes : (prodNode.notes || {}),
              pdpNotes: localMock ? localMock.pdpNotes : [],
              inciIngredients: localMock ? localMock.inciIngredients : '',
              concentration: localMock ? localMock.concentration : (prodNode.concentration || 'Eau de Parfum'),
              volume: localMock ? localMock.volume : (prodNode.volume || '30ml')
            };
          })
        };
      });
    } catch (e) {
      console.warn('Shopify fetch failed, falling back to mock collections.', e);
      return MOCK_COLLECTIONS;
    }
  },

  async getCart(cartId = this.getStoredCartId()) {
    if (!isLiveMode || !cartId) return null;

    const query = `
      ${CART_FIELDS_FRAGMENT}
      query getCart($cartId: ID!) {
        cart(id: $cartId) {
          ...CartFields
        }
      }
    `;

    try {
      const data = await shopifyFetch({ query, variables: { cartId } });
      if (!data?.cart) {
        this.setStoredCartId(null);
        return null;
      }
      return data.cart;
    } catch (e) {
      console.warn('Failed to fetch existing Shopify cart:', e);
      return null;
    }
  },

  async createCart(lines = []) {
    const query = `
      ${CART_FIELDS_FRAGMENT}
      mutation cartCreate($input: CartInput!) {
        cartCreate(input: $input) {
          cart {
            ...CartFields
          }
          userErrors {
            code
            field
            message
          }
        }
      }
    `;

    const data = await shopifyFetch({ query, variables: { input: { lines } } });
    const errors = data?.cartCreate?.userErrors;
    if (errors && errors.length > 0) {
      throw new Error(errors.map(err => err.message).join(', '));
    }

    const cart = data?.cartCreate?.cart;
    if (!cart) {
      throw new Error('Shopify cartCreate did not return a cart.');
    }

    this.setStoredCartId(cart.id);
    return cart;
  },

  async addLinesToCart(variantId, quantity = 1, attributes = []) {
    if (!isLiveMode || !isShopifyGid(variantId)) {
      return null;
    }

    const lineInput = {
      merchandiseId: variantId,
      quantity,
      ...(Array.isArray(attributes) && attributes.length > 0 ? { attributes } : {})
    };
    const lines = [lineInput];
    const existingCartId = this.getStoredCartId();

    if (existingCartId) {
      const query = `
        ${CART_FIELDS_FRAGMENT}
        mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
          cartLinesAdd(cartId: $cartId, lines: $lines) {
            cart {
              ...CartFields
            }
            userErrors {
              code
              field
              message
            }
          }
        }
      `;

      try {
        const data = await shopifyFetch({
          query,
          variables: { cartId: existingCartId, lines }
        });
        const errors = data?.cartLinesAdd?.userErrors;
        const updatedCart = data?.cartLinesAdd?.cart;

        if (updatedCart && (!errors || errors.length === 0)) {
          this.setStoredCartId(updatedCart.id);
          return updatedCart;
        }
        // If the stored cart expired or became invalid, fall through to cartCreate
        console.warn('cartLinesAdd userErrors or expired cart, creating new cart:', errors);
      } catch (err) {
        console.warn('cartLinesAdd failed on stored cartId, creating new cart:', err);
      }
    }

    return this.createCart(lines);
  },

  async updateCartLines(lines) {
    const cartId = this.getStoredCartId();
    if (!isLiveMode || !cartId) return null;

    const query = `
      ${CART_FIELDS_FRAGMENT}
      mutation cartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
        cartLinesUpdate(cartId: $cartId, lines: $lines) {
          cart {
            ...CartFields
          }
          userErrors {
            code
            field
            message
          }
        }
      }
    `;

    try {
      const data = await shopifyFetch({ query, variables: { cartId, lines } });
      const errors = data?.cartLinesUpdate?.userErrors;
      if (errors && errors.length > 0) {
        console.warn('cartLinesUpdate userErrors:', errors);
      }
      return data?.cartLinesUpdate?.cart || null;
    } catch (e) {
      console.warn('Failed to update Shopify cart lines:', e);
      return null;
    }
  },

  async removeCartLines(lineIds) {
    const cartId = this.getStoredCartId();
    if (!isLiveMode || !cartId) return null;

    const query = `
      ${CART_FIELDS_FRAGMENT}
      mutation cartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
        cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
          cart {
            ...CartFields
          }
          userErrors {
            code
            field
            message
          }
        }
      }
    `;

    try {
      const data = await shopifyFetch({ query, variables: { cartId, lineIds } });
      return data?.cartLinesRemove?.cart || null;
    } catch (e) {
      console.warn('Failed to remove Shopify cart lines:', e);
      return null;
    }
  },

  async createCheckout(items) {
    if (!isLiveMode) {
      if (import.meta.env.DEV) {
        console.log('Mocking checkout for items:', items);
        return {
          webUrl: '#mock-checkout-success',
          id: 'mock-checkout-id'
        };
      }
      throw new Error('Shopify is not configured (missing VITE_SHOPIFY_DOMAIN / VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN).');
    }

    const lines = items
      .filter(item => isShopifyGid(item.variantId))
      .map(item => ({
        merchandiseId: item.variantId,
        quantity: item.quantity,
        ...(Array.isArray(item.attributes) && item.attributes.length > 0
          ? { attributes: item.attributes }
          : {})
      }));

    if (lines.length === 0) {
      throw new Error('The selected items do not have live Shopify Variant IDs yet. Please make sure the product is published to the Storefront API channel in Shopify Admin.');
    }

    try {
      // Check if we already have an active persisted cart in localStorage with a checkoutUrl
      const existingCartId = this.getStoredCartId();
      if (existingCartId) {
        const existingCart = await this.getCart(existingCartId);
        if (existingCart && existingCart.checkoutUrl && existingCart.lines?.edges?.length > 0) {
          return {
            id: existingCart.id,
            checkoutUrl: existingCart.checkoutUrl,
            webUrl: existingCart.checkoutUrl
          };
        }
      }

      const cart = await this.createCart(lines);
      if (!cart || !cart.checkoutUrl) {
        throw new Error('Shopify did not return a checkout URL.');
      }

      return {
        id: cart.id,
        checkoutUrl: cart.checkoutUrl,
        webUrl: cart.checkoutUrl
      };
    } catch (e) {
      console.error('Failed to create Shopify checkout session:', e);
      throw e;
    }
  }
};
