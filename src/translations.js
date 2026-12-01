/**
 * Complete Multilingual Translation Data & Product Localizations
 * Supported Languages: ENG (English), CAT (Catalan), ESP (Spanish), FRA (French)
 * 
 * Rules:
 * - Fragrance names remain in original Balearic Catalan (DOLÇ FOSC, LLEVANT, ORATGE, CALIU, FUM NEGRE, NÚVOL DOLÇ, VAINILLA OMBRÍVOLA, CIRERA FOSCA, CALÓ, FLOR DE NIT).
 * - "Aigua de Perfum" / "AIGUA DE PERFUM" remains strictly unchanged in all languages.
 * - Everything else translates seamlessly according to the active language.
 */

export const TRANSLATIONS = {
  ENG: {
    heroTagline: "Eau de Parfum",
    heroTitle: "Balearic Slow Living",
    heroSubtitle: "Scents inspired by sun-baked terracotta cliffs, wild coastal pines, and sea salt drying on the skin.",
    heroBtn: "Discover the Collection",
    catalogTitle: "Balearic Memories",
    catalogSubtitle: "Aromatic Collection",
    catalogMotto: "Hand crafted, capturing the essence of the balearic islands",
    loadingLabel: "Loading collection...",
    filterAll: "All",
    filterFragrances: "Fragrances",
    filterSets: "Discovery Sets",
    notesLabel: "Olfactory Pyramid",
    setContentLabel: "Set Contents",
    detailOne: "Detail 1:",
    detailTwo: "Detail 2:",
    detailThree: "Detail 3:",
    topNotes: "Top:",
    heartNotes: "Heart:",
    baseNotes: "Base:",
    addToCart: "Add to cart",
    addedToCart: "Added",
    outOfStock: "Sold Out",
    sizeLabel: "Size",
    bagTitle: "Your Bag",
    bagEmpty: "Your bag is empty",
    subtotal: "Subtotal",
    checkoutShipping: "Shipping & taxes calculated at checkout.",
    checkoutBtn: "Proceed to Checkout",
    newsletterTitle: "The Newsletter",
    newsletterSubtitle: "Subscribe to join the world of MIRALL. Receive editorial updates and exclusive fragrance releases.",
    newsletterPlaceholder: "Your email address",
    newsletterBtn: "Subscribe",
    newsletterSuccess: "Thank you for subscribing.",
    successTitle: "Order Confirmed",
    successText: "Your order has been processed successfully. You will receive a confirmation email shortly. Thank you for bringing the scent of the Balearics to your home.",
    successBtn: "Back to Shop",
    menuFeminine: "FEMININE",
    menuMasculine: "MASCULINE",
    menuStore: "STORE",
    menuContact: "CONTACT",
    menuLang: "LANGUAGE",
    menuCurr: "CURRENCY",
    menuGeneralInfo: "GENERAL INFORMATION",
    menuPrivacy: "PRIVACY POLICY",
    menuAbout: "OUR STORY",
    menuOurStory: "OUR STORY",
    footerOurStory: "OUR STORY",
    ourStoryPageTitle: "OUR STORY",
    ourStoryPageSubtitle: "Balearic Soul. Exceptional Formulation. Modern Restraint.",
    ourStoryBadge: "THE ATELIER PHILOSOPHY",
    ourStoryOriginHeading: "Origin: The Balearic Duality",
    ourStoryOriginP1: "Born under the luminous, ever-shifting light of the Balearic archipelago, MIRALL exists at the intersection of raw nature and refined modern restraint. Our story begins with a profound connection to the islands—not merely as a geographical origin, but as an olfactory muse where stark limestone cliffs meet the vast azure Mediterranean, and serene pine-scented mornings surrender to the magnetic warmth of island nightfall.",
    ourStoryOriginP2: "We capture this elemental duality in every creation: the tension between Mediterranean serenity and nocturnal electricity, ancient botanical heritage and contemporary minimalist aesthetics. Each formulation translates transient memories into enduring emotion, celebrating the unfiltered spirit of Balearic slow living.",
    ourStoryCraftHeading: "The Craft: Uncompromising Materiality",
    ourStoryCraftIntro: "True luxury is defined by what remains hidden within the bottle. We reject the hurried shortcuts of industrial mass fragrance, choosing instead a deliberate, artisanal approach to olfaction where every ingredient is selected for its purity, expressive depth, and sustainable origin.",
    ourStoryCraftPoint1Title: "High-Concentration Formulations",
    ourStoryCraftPoint1Text: "Formulated as rich Aigua de Perfum with elevated essential oil percentages, ensuring remarkable longevity, intimate sillage, and evocative skin chemistry that evolves dynamically throughout the day.",
    ourStoryCraftPoint2Title: "Sustainably Sourced Botanical Absolutes",
    ourStoryCraftPoint2Text: "Solar-distilled citrus, wild coastal juniper, sun-baked resins, and rare botanical absolutes gathered responsibly from ethical growers across the Mediterranean and beyond.",
    ourStoryCraftPoint3Title: "Patient Small-Batch Maceration",
    ourStoryCraftPoint3Text: "Meticulously blended and rested in small artisan batches to allow the complex molecular layers to harmonize into a seamless, enduring composition.",
    ourStoryQuote: "“While we could create an exquisite box, keeping our environment clean is even more beautiful.”",
    ourStoryRestraintHeading: "Mindful Luxury: The Beauty of Restraint",
    ourStoryRestraintIntro: "In an industry driven by ornate secondary packaging destined for landfills within seconds of opening, MIRALL chooses radical intentionality. We have eliminated outer presentation boxes entirely—redirecting every investment toward exceptional formulation quality, ethical sourcing, and low-impact materiality.",
    ourStoryPillar1Title: "Recycled & Recyclable Glass",
    ourStoryPillar1Text: "Substantial, architectural flacons crafted with high percentages of post-consumer recycled glass, designed for timeless permanence and circular recyclability.",
    ourStoryPillar2Title: "Recycled & Ocean-Bound Cap",
    ourStoryPillar2Text: "Bespoke vessel overcaps and closure housings engineered exclusively from certified post-consumer recycled (PCR) and ocean-recovered polymers.",
    ourStoryPillar3Title: "100% Recycled FSC Paper Labels",
    ourStoryPillar3Text: "Tactile, minimalist paper labels composed entirely of certified FSC-recycled wood pulp combined with 100% post-consumer discarded fibers.",
    ourStoryExploreBtn: "EXPLORE THE COLLECTION",
    musicPrompt1: "Do you like music?",
    musicPrompt2: "Press play.",
    breadcrumbHome: "Home",
    breadcrumbFragrances: "Fragrances",
    pdpIntensity: "Intensity",
    pdpNotesHeading: "NOTES",
    pdpIngredientsHeading: "Ingredients",
    pdpCustomerImpressionsHeading: "Customer Impressions",
    pdpImpressionsShareBtn: "Share an Impression",
    pdpImpressionsCloseForm: "Close",
    pdpImpressionsEmpty: "No impressions yet. Be the first to share your experience.",
    pdpImpressionsLoading: "Loading impressions...",
    pdpImpressionsSingular: "impression",
    pdpImpressionsPlural: "impressions",
    pdpImpressionsVerified: "Confirmed Purchase",
    pdpImpressionsLongevity: "Longevity",
    pdpImpressionsSillage: "Sillage",
    pdpImpressionsFormRating: "Rating",
    pdpImpressionsFormName: "Name",
    pdpImpressionsFormEmail: "Email",
    pdpImpressionsFormEmailHint: "Private — never published",
    pdpImpressionsFormLocation: "City / Location (optional)",
    pdpImpressionsFormLocationPlaceholder: "e.g. Los Angeles",
    pdpImpressionsFormTitle: "Title (optional)",
    pdpImpressionsFormLongevity: "Longevity (optional)",
    pdpImpressionsFormSillage: "Sillage (optional)",
    pdpImpressionsFormBody: "Your Impression",
    pdpImpressionsFormBodyPlaceholder: "Share how it opens, settles on skin, or the mood it evokes...",
    pdpImpressionsFormSubmit: "Submit Impression",
    pdpImpressionsFormSubmitting: "Submitting...",
    pdpImpressionsFormSuccess: "Thank you. Your impression has been received and will appear once reviewed.",
    pdpShowMore: "Show more",
    pdpShowLess: "Show less",
    pdpSeeAll: "See all ingredients",
    pdpFormulaNote: "A note on our formulas: these compositions are living things, and as IFRA standards evolve, we adjust our recipes to stay compliant — which means the ingredient list here may shift over time. Always check the packaging itself, as it reflects the exact formula in your bottle.",
    pdpFreeShipping: "Free shipping, continental US*",
    pdpFreeShippingTooltip: "Free standard shipping on all orders over $75 within the continental US.",
    pdpSamplePerk: "Includes 1 complimentary sample",
    setFiveByTwoBadge: "5 x 2ML Set",
    setCardTypeSize: "DISCOVERY SET \u00A0\u00A0\u00A0\u00A0\u00A0 5 × 2ML",
    sampleSelectionLabel: "Sample Selection",
    sampleSelectionSub: "Curated Balearic Scents",
    volumeSingle: "30ml",
    volumeDiscovery: "5 x 2ml",
    concentrationSingle: "Aigua de Perfum",
    concentrationDiscovery: "Sample Selection",
    feminineTitle: "Feminine Collection",
    feminineSubtitle: "Luminous florals, sun-warmed fruit, and delicate Balearic breezes.",
    masculineTitle: "Masculine Collection",
    masculineSubtitle: "Deep woods, mineral sea spray, and smoldering coastal resins.",
    collectionBadge: "ATELIER CURATION",
    discoverySetBadge: "Discovery Set",
    viewAllBtn: "View All Fragrances",
    tabBestSellers: "BEST SELLERS",
    tabFeminine: "FEMININE",
    tabMasculine: "MASCULINE",
    tabDiscoverySets: "DISCOVERY SETS",
    originLabel: "The Origin",
    philosophyTitle: "Reflecting the Balearic light",
    philosophyText: "Born under the luminous, ever-shifting light of the Balearic islands, MIRALL exists to take the fragile architecture of memory and translate it into raw emotion.",
    philosophyBody: "Inspired by the sun-bleached coves of Mallorca, the wild stone of the Serra de Tramuntana, and the unique rhythm of the Mediterranean nightlife, every fragrance is meticulously hand-crafted from the highest quality materials. All of our scents translate transient moments into enduring emotion, capturing moments lost in time.",
    viewCollectionBtn: "View the collection",
    storeEditorialBadge: "ATELIER & RETAIL",
    storeMainHeading: "en Estilo",
    storeAnnouncement: "New retail location coming in Fall 2026.",
    storeLocation: "Oceanside, California",
    storeReturnBtn: "RETURN TO COLLECTION",
    generalClientServicesBadge: "CLIENT SERVICES & POLICIES",
    generalShippingTitle: "SHIPPING AND DELIVERY",
    generalShippingSubtitle1: "Delivery Zones & Physical Addresses",
    generalShippingZoneIntro: "Products will be shipped exclusively to the delivery address(es) provided during checkout, provided such address is located within our approved Delivery Zone:",
    generalShippingZones: [
      "The Continental United States (the 48 contiguous states and the District of Columbia)"
    ],
    generalShippingZoneNote: "Due to carrier safety guidelines and regulations governing the ground transit of alcohol-based fragrances (hazardous materials/consumer commodities), orders may only be delivered to physical street addresses within the continental United States. We do not ship to Alaska, Hawaii, Puerto Rico, U.S. territories, international destinations, P.O. Boxes, APO/FPO military addresses, or freight forwarders. Any address outside our approved Delivery Zone will be declined during checkout.",
    generalShippingSubtitle2: "Shipping Costs & Processing",
    generalShippingCostLabel: "Complimentary Shipping:",
    generalShippingCostText: "We currently provide complimentary standard tracked ground shipping on all orders delivered within the continental United States.",
    generalShippingProcessingLabel: "Processing & Transit Times:",
    generalShippingProcessingText: "Orders typically process within 1 to 2 business days. Standard ground delivery transit is expected to take 2 to 7 business days depending on the destination region within the continental United States. We do not currently offer expedited, overnight, or Saturday delivery.",
    generalShippingSignatureLabel: "Signature & Delivery:",
    generalShippingSignatureText: "A direct or adult signature may be required upon delivery depending on order value and destination.",
    generalShippingTrackingLabel: "Tracking:",
    generalShippingTrackingText: "Once your order has been dispatched, you will receive an automated confirmation email containing your tracking details.",
    generalShippingSubtitle3: "Delivery Discrepancies & Transit Issues",
    generalShippingDiscrepanciesP1: "Any failure to deliver or missing parcel claim must be reported to Customer Service within fifteen (15) business days from the original order confirmation date.",
    generalShippingDiscrepanciesP2: "Please inspect your package immediately upon delivery. If your parcel arrives damaged or tampered with, note the damage with the carrier if possible and contact us within forty-eight (48) hours with photographic documentation showing both the external packaging and the hermetically sealed bottle.",
    generalReturnsTitle: "RETURNS, EXCHANGES & REFUNDS",
    generalReturnsSubtitle1: "Conditions Applicable to Fragrance Products",
    generalReturnsConditionsIntro: "Due to hygiene, consumer safety, and the delicate chemical stability of fine fragrance formulations:",
    generalReturnsConditions: [
      "Fragrance bottles and outer packaging must be completely unused, unaltered, and in their pristine, original saleable condition.",
      "If you are unsure about committing to a full bottle, we encourage selecting an individual sample or discovery vial at checkout to test the scent on your skin before opening and spraying the full-size bottle.",
      "Any bottle showing signs of atomization, spraying, missing cellophane/tamper seals, or handling will be strictly refused and returned to the sender.",
      "Discovery sample sets, individual sample vials, bespoke formulations, archive releases, and personalized bottles are strictly final sale and non-returnable."
    ],
    generalReturnsSubtitle2: "Return Process (Domestic US Orders Only)",
    generalReturnsProcessIntro: "Eligible, un-sprayed, and sealed bottles may be returned for a refund or exact replacement within fourteen (14) calendar days from the confirmed carrier delivery date:",
    generalReturnsSteps: [
      {
        label: "Request Authorization:",
        text: "Contact Customer Service within 14 days of delivery to request a Return Merchandise Authorization (RMA). Unsolicited returns sent without prior authorization will not be processed."
      },
      {
        label: "Return Shipping Costs:",
        text: "Return shipping is the responsibility of the customer. Because fine fragrances contain alcohol and are classified as hazardous materials (consumer commodities) subject to postal transport regulations, Customer Service will issue an authorized ground return shipping label, and the flat return shipping fee will be deducted directly from your final refund amount."
      },
      {
        label: "Third-Party Carriers:",
        text: "If you elect to return products independently outside of our approved ground service label, we assume no liability for parcels delayed, confiscated, damaged, or lost in transit, and proof of delivered ground tracking will be required."
      },
      {
        label: "Processing Limits:",
        text: "Only one (1) return or replacement may be processed per item per order."
      }
    ],
    generalReturnsSubtitle3: "Refunds",
    generalRefundsText: "Once the returned bottle is received, inspected, and verified to be un-sprayed and in pristine condition, your refund will be processed within seven (7) to ten (10) business days back to your original payment method, less any applicable return shipping fees.",
    generalOrderPoliciesTitle: "ORDER POLICIES & LEGAL",
    generalOrderSubtitle1: "Order & Quantity Limitations",
    generalOrderLimitText: "To ensure fair availability and uphold the integrity of our small-batch releases, we reserve the right, at our sole discretion, to limit the quantity of items purchased per customer, household, IP address, or payment method. We reserve the right to cancel or refuse any order suspected of commercial arbitrage, unauthorized resale, or fraudulent activity.",
    generalOrderSubtitle2: "Intellectual Property",
    generalIPText: "All trademarks, logos, brand assets, packaging designs, proprietary scent names, photography, and text appearing on this website are the exclusive property of the brand and are protected under United States and international copyright and trademark laws. Any unauthorized reproduction, modification, distribution, or commercial exploitation is strictly prohibited.",
    generalProp65Title: "CALIFORNIA PROPOSITION 65",
    generalProp65Subtitle1: "Natural Botanicals & Regulatory Disclosure",
    generalProp65P1: "California Proposition 65 (formally the Safe Drinking Water and Toxic Enforcement Act of 1986) requires businesses offering products for sale in California to provide disclosures regarding potential exposure to certain naturally occurring or synthetic substances listed by the State of California.",
    generalProp65P2: "MIRALL formulations are crafted in compliance with International Fragrance Association (IFRA) safety standards using natural botanical absolutes, cold-pressed citrus oils, and aromatic plant extracts. Certain pure essential oils and botanical distillates naturally contain trace constituents (such as beta-myrcene in citrus, herbs, and bay leaves, or naturally occurring plant compounds in spices and woods) that appear on California's Proposition 65 list, even when no such chemicals are artificially added.",
    generalProp65Subtitle2: "California Consumer Warning",
    generalProp65WarningLabel: "WARNING:",
    generalProp65WarningText: "Some products offered on this site may expose you to trace, naturally occurring botanical constituents (including beta-myrcene found in natural essential oils), which are known to the State of California to cause cancer, birth defects, or other reproductive harm. For more information, visit www.P65Warnings.ca.gov.",
    generalCard1Title: "SHIPPING & DISPATCH",
    generalCard1Body: "Complimentary express courier shipping across the Balearic Islands (Mallorca, Ibiza, Menorca, Formentera) and mainland Spain. European and global orders are dispatched in custom protective temperature-controlled parcels via DHL Express.",
    generalCard2Title: "ATELIER CRAFTSMANSHIP",
    generalCard2Body: "Every MIRALL formulation is meticulously hand-crafted in Mallorca using rare Balearic botanicals, Mediterranean sun-bleached woods, and pure natural absolutes to capture transient moments in time.",
    generalCard3Title: "AUTHENTICITY & BATCH CERTIFICATION",
    generalCard3Body: "All bottles are hand-numbered and certified at our studio in Palma de Mallorca. Each fragrance arrives sealed in our signature tactile presentation box.",
    generalCard4Title: "CARE & PRESERVATION",
    generalCard4Body: "To preserve the fragile architecture of the natural fragrance concentrates, store bottles away from direct sunlight and sudden temperature variations.",
    contactHeading: "CONTACT",
    contactCard1Title: "CLIENT INQUIRIES & ADVISORY",
    contactCard1Body: "For private olfactory consultations, stockist inquiries, bespoke orders, or any questions, we are here to help.",
    contactCard2Title: "ATELIER & RETAIL STORE",
    contactCard2Body: "MIRALL\nOceanside, CA\nLocation TBD",
    contactCard2Opening: "Retail store opening Autumn 2026 — more details to come.",
    contactCard2Appt: "Appointments will be available once the atelier is open.",
    privacyBadge: "LEGAL & CONFIDENTIALITY",
    privacyLastUpdated: "Last Updated: September 2026",
    privacyIntro1: "This Privacy Policy describes how MIRALL LLC (\"we,\" \"us,\" or \"our\") collects, uses, and discloses your personal information when you visit, use our services, or make a purchase from mirallperfums.com (the \"Site\").",
    privacyIntro2: "For the purposes of applicable data protection laws, including the European General Data Protection Regulation (GDPR) and the UK Data Protection Act, we are the data controller of your personal information.",
    privacySec1Title: "1. INFORMATION WE COLLECT",
    privacySec1Intro: "We collect information necessary to fulfill your orders, provide customer care, maintain site functionality, and communicate with you.",
    privacySec1Items: [
      {
        label: "Order & Contact Details:",
        text: "When you place an order or contact us, we collect your name, shipping address, billing address, email address, phone number, and order history."
      },
      {
        label: "Payment Information:",
        text: "Payments are processed securely through our third-party payment gateways (e.g., Shopify Payments, Stripe, PayPal, Apple Pay). We do not store or have direct access to your full credit or debit card numbers."
      },
      {
        label: "Communications:",
        text: "Records and content of correspondence when you email customer support or submit an inquiry via our contact form."
      },
      {
        label: "Device & Usage Data:",
        text: "When you browse our Site, we automatically collect details about your device and interaction with the Site, including IP address, browser type, time zone, referring pages, pages viewed, and clickstream activity via standard cookies and server logs."
      }
    ],
    privacySec2Title: "2. HOW WE USE YOUR INFORMATION",
    privacySec2Intro: "We process your data strictly under recognized legal bases:",
    privacySec2Items: [
      {
        label: "Performance of a Contract:",
        text: "To process payments, arrange ground transit and parcel delivery for alcohol-based fragrance products, issue order confirmations, and provide order fulfillment updates."
      },
      {
        label: "Legitimate Business Interests:",
        text: "To maintain site security, detect and prevent fraud, understand site usage through aggregated analytics, and improve our fragrance formulations, packaging, and digital experience."
      },
      {
        label: "Consent:",
        text: "When you opt in to receive our journal entries, fragrance launch announcements, or marketing newsletters. You may withdraw consent at any time via the \"unsubscribe\" link in any promotional email."
      },
      {
        label: "Legal Compliance:",
        text: "To maintain records for tax authorities, comply with state/federal consumer reporting, and adhere to transport and trade regulations."
      }
    ],
    privacySec3Title: "3. SHARING OF PERSONAL INFORMATION",
    privacySec3Intro: "We do not sell, rent, or trade your personal information. We share personal data only with trusted service providers who enable our business operations under strict data-protection agreements:",
    privacySec3Items: [
      {
        label: "E-Commerce & Hosting Platforms:",
        text: "Providers that power our online storefront and databases."
      },
      {
        label: "Payment Processors:",
        text: "Compliant financial processors handling secure checkout transactions."
      },
      {
        label: "Fulfillment & Logistics Carriers:",
        text: "Postal and ground courier services (e.g., USPS, UPS, FedEx, DHL) requiring delivery names and physical street addresses to deliver packages."
      },
      {
        label: "Analytics Providers:",
        text: "Analytics services (such as Google Analytics) utilizing aggregated cookies to help us evaluate site performance."
      },
      {
        label: "Legal Authorities:",
        text: "Where required by lawful subpoena, court order, or regulatory mandate to protect our legal rights or prevent fraud."
      }
    ],
    privacySec4Title: "4. COOKIES & TRACKING TECHNOLOGIES",
    privacySec4Intro: "Our Site uses standard HTTP cookies, pixels, and local storage to keep items in your shopping cart, remember your regional preferences, and collect anonymous traffic analytics.",
    privacySec4Items: [
      {
        label: "Managing Cookies:",
        text: "Most web browsers allow you to control or block cookies through their settings. Note that disabling essential cookies may impact your ability to checkout or access specific features of the Site."
      },
      {
        label: "Do Not Track Signals:",
        text: "Because industry standards for browser-transmitted \"Do Not Track\" (DNT) signals vary, our Site does not alter its data-collection behavior upon receiving DNT headers, except where required by recognized global privacy controls."
      }
    ],
    privacySec5Title: "5. INTERNATIONAL TRANSFERS",
    privacySec5P1: "We operate from the United States. If you access our Site or place an order from Canada, Mexico, the United Kingdom, or the European Economic Area (EEA), your information will be transferred to, stored, and processed in the United States.",
    privacySec5P2: "Where we transfer personal data originating from the EEA, UK, or Switzerland, we ensure adequate protection through recognized transfer mechanisms, including standard contractual clauses approved by the European Commission or equivalent regulatory bodies.",
    privacySec6Title: "6. DATA RETENTION",
    privacySec6P: "We retain personal information only for as long as necessary to fulfill the purposes outlined in this policy—including completing your orders, satisfying statutory accounting and tax retention periods (typically up to 7 years for financial records), and resolving potential disputes. Unopened return requests and customer service tickets are purged according to standard operational schedules once resolved.",
    privacySec7Title: "7. YOUR PRIVACY RIGHTS",
    privacySec7Intro: "Depending on your geographic jurisdiction, you hold specific statutory rights regarding your personal data:",
    privacySec7SubATitle: "A. European Economic Area (EEA) & UK Residents",
    privacySec7SubAIntro: "Under the GDPR, you have the right to:",
    privacySec7SubABullets: [
      "Access the personal data we hold about you.",
      "Rectify inaccurate or incomplete personal records.",
      "Erase (\"Right to be Forgotten\") your personal data, subject to legal record-retention requirements.",
      "Restrict or Object to our processing of your personal information.",
      "Data Portability: Request an export of your personal information in a machine-readable format.",
      "Lodge a Complaint: You maintain the right to lodge a formal complaint with your local supervisory authority."
    ],
    privacySec7SubBTitle: "B. California Residents (CCPA / CPRA)",
    privacySec7SubBIntro: "Under the California Consumer Privacy Act as amended by the CPRA:",
    privacySec7SubBItems: [
      {
        label: "Right to Know & Access:",
        text: "You may request disclosure of the specific categories and pieces of personal information collected, sources, and commercial purposes."
      },
      {
        label: "Right to Delete:",
        text: "You may request the deletion of personal information we have collected from you."
      },
      {
        label: "Right to Correct:",
        text: "You may request correction of inaccurate personal data."
      },
      {
        label: "Non-Discrimination:",
        text: "We will not deny services, charge different prices, or provide a lower quality of service for exercising your privacy rights."
      },
      {
        label: "Notice of \"Sale\" or \"Sharing\":",
        text: "We do not sell your personal information for monetary consideration, nor do we share your personal information for cross-context behavioral advertising."
      }
    ],
    privacySec8Title: "8. CHILDREN'S PRIVACY",
    privacySec8P: "Our Site is not directed to individuals under the age of 16. We do not knowingly collect or solicit personal information from children. If we become aware that an individual under 16 has submitted personal information to us without verified parental consent, we will promptly delete that data.",
    privacySec9Title: "9. CONTACT US",
    privacySec9Intro: "If you have questions regarding this Privacy Policy, wish to exercise your legal privacy rights, or need assistance, please contact us:",
    privacyContactBrand: "MIRALL LLC",
    privacyContactEmail: "hola@mirallperfums.com",
    footerGeneral: "GENERAL",
    footerContact: "CONTACT",
    footerPrivacy: "PRIVACY",
    footerAbout: "OUR STORY",
    footerCopyrightRights: "ALL RIGHTS RESERVED.",
    footerCopyright: "2026 MIRALL LLC. ALL RIGHTS RESERVED."
  },

  CAT: {
    heroTagline: "Aigua de Perfum",
    heroTitle: "Vida Lenta Balear",
    heroSubtitle: "Aromes inspirats en penya-segats de terracota cuits pel sol, pins costaners salvatges i sal marina assecant-se a la pell.",
    heroBtn: "Descobrir la Col·lecció",
    catalogTitle: "Memòries Balears",
    catalogSubtitle: "Col·lecció Aromàtica",
    catalogMotto: "Elaborat a mà, capturant l'essència de les illes balears",
    loadingLabel: "Carregant col·lecció...",
    filterAll: "Tot",
    filterFragrances: "Fragàncies",
    filterSets: "Sets de Descobriment",
    notesLabel: "Piràmide Olfactiva",
    setContentLabel: "Contingut del Set",
    detailOne: "Detall 1:",
    detailTwo: "Detall 2:",
    detailThree: "Detall 3:",
    topNotes: "Sortida:",
    heartNotes: "Cor:",
    baseNotes: "Fons:",
    addToCart: "Afegir a la bossa",
    addedToCart: "Afegit",
    outOfStock: "Esgotat",
    sizeLabel: "Mida",
    bagTitle: "Bossa de compra",
    bagEmpty: "La seva bossa de compra és buida",
    subtotal: "Subtotal",
    checkoutShipping: "Enviament i taxes calculats en el procés de pagament.",
    checkoutBtn: "Processar la Compra",
    newsletterTitle: "Subscripció Editorial",
    newsletterSubtitle: "Subscrigui's per unir-se al món de MIRALL. Rebi novetats editorials i llançaments exclusius de fragàncies.",
    newsletterPlaceholder: "La seva adreça de correu electrònic",
    newsletterBtn: "Unir-se",
    newsletterSuccess: "Gràcies per unir-se a la nostra comunitat.",
    successTitle: "Comanda Confirmada",
    successText: "La seva compra s'ha processat amb èxit. Aviat rebrà un correu electrònic de confirmació amb els detalls de l'enviament. Gràcies per portar l'aroma de les Balears a casa seva.",
    successBtn: "Tornar a la botiga",
    menuFeminine: "FEMENINA",
    menuMasculine: "MASCULINA",
    menuStore: "BOTIGA",
    menuContact: "CONTACTE",
    menuLang: "LLENGUA",
    menuCurr: "DIVISA",
    menuGeneralInfo: "INFORMACIÓ GENERAL",
    menuPrivacy: "POLÍTICA DE PRIVACITAT",
    menuAbout: "LA NOSTRA HISTÒRIA",
    menuOurStory: "LA NOSTRA HISTÒRIA",
    footerOurStory: "LA NOSTRA HISTÒRIA",
    ourStoryPageTitle: "LA NOSTRA HISTÒRIA",
    ourStoryPageSubtitle: "Ànima Balear. Formulació Excepcional. Sobrietat Moderna.",
    ourStoryBadge: "LA FILOSOFIA DE L'ATELIER",
    ourStoryOriginHeading: "Origen: La Dualitat Balear",
    ourStoryOriginP1: "Nascut sota la llum lluminosa i canviant de l'arxipèlag balear, MIRALL viu en la cruïlla entre la natura pura i una refinada sobrietat moderna. La nostra història neix d'un lligam profund amb les illes: una musa olfactiva on els penya-segats de roca calcària abracen la mar Mediterrània i la serenor dels matins de pi s'entrega a la càlida energia nocturna.",
    ourStoryOriginP2: "Capturam aquesta dualitat elemental en cada creació: la tensió entre la calma mediterrània i el pols nocturn, el llegat botànic ancestral i l'estètica contemporània. Cada fórmula tradueix records fugaços en emocions duradores.",
    ourStoryCraftHeading: "L'Artesania: Materialitat Sense Compromisos",
    ourStoryCraftIntro: "El luxe autèntic es defineix pel que s'amaga dins el flascó. Rebutjam les presses de la perfumeria industrial, apostant per un enfocament artesanal on cada ingredient és triat per la seva puresa, profunditat expressiva i origen sostenible.",
    ourStoryCraftPoint1Title: "Formulacions d'Alta Concentració",
    ourStoryCraftPoint1Text: "Formulat com a rica Aigua de Perfum amb un percentatge elevat d'olis essencials, garantint una durabilitat remarcable i un deix íntim i evocador.",
    ourStoryCraftPoint2Title: "Absoluts Botànics Sostenibles",
    ourStoryCraftPoint2Text: "Cítrics destil·lats al sol, ginebre costaner salvatge, resines càlides i absoluts botànics excepcionals recollits amb respecte per la terra.",
    ourStoryCraftPoint3Title: "Maceració Artesanal en Petits Lots",
    ourStoryCraftPoint3Text: "Mesclat meticulosament i reposat en petits lots per permetre que les notes harmonitzin en un equilibri perfecte.",
    ourStoryQuote: "«Tot i que podríem crear una caixa exquisida, mantenir el nostre entorn net és encara més bell.»",
    ourStoryRestraintHeading: "Luxe Conscient: La Bellesa de la Contenció",
    ourStoryRestraintIntro: "En una indústria basada en envasos secundaris destinats a ser rebutjats, MIRALL tria la intencionalitat radical: hem suprimit totalment les capses exteriors per destinar tots els recursos a la qualitat de la fórmula i a la preservació mediambiental.",
    ourStoryPillar1Title: "Vidre Reciclat i Reciclable",
    ourStoryPillar1Text: "Flascons arquitectònics i de gran pes fets amb vidre reciclat postconsum, dissenyats per a una presència atemporal.",
    ourStoryPillar2Title: "Tapó Reciclat i del Fons Marí",
    ourStoryPillar2Text: "Taps i carcasses de tancament a mida fabricats exclusivament amb polímers certificats reciclats postconsum (PCR) i recuperats del mar.",
    ourStoryPillar3Title: "Etiquetes de Paper 100% Reciclat FSC",
    ourStoryPillar3Text: "Etiquetes de paper tàctils i minimalistes compostes íntegrament de polpa de fusta reciclada certificada FSC combinada amb fibres 100% rebutjades postconsum.",
    ourStoryExploreBtn: "DESCOBRIR LA COL·LECCIÓ",
    musicPrompt1: "T'agrada la música?",
    musicPrompt2: "Prem play.",
    breadcrumbHome: "Inici",
    breadcrumbFragrances: "Fragàncies",
    pdpIntensity: "Intensitat",
    pdpNotesHeading: "NOTES",
    pdpIngredientsHeading: "Ingredients",
    pdpCustomerImpressionsHeading: "Impressions dels Clients",
    pdpImpressionsShareBtn: "Compartir una impressió",
    pdpImpressionsCloseForm: "Tancar",
    pdpImpressionsEmpty: "Encara no hi ha impressions. Sigues el primer a compartir la teva experiència.",
    pdpImpressionsLoading: "Carregant impressions...",
    pdpImpressionsSingular: "impressió",
    pdpImpressionsPlural: "impressions",
    pdpImpressionsVerified: "Compra confirmada",
    pdpImpressionsLongevity: "Durada",
    pdpImpressionsSillage: "Estela",
    pdpImpressionsFormRating: "Valoració",
    pdpImpressionsFormName: "Nom",
    pdpImpressionsFormEmail: "Correu electrònic",
    pdpImpressionsFormEmailHint: "Privat — mai es publica",
    pdpImpressionsFormLocation: "Ciutat / Ubicació (opcional)",
    pdpImpressionsFormLocationPlaceholder: "p. ex. Palma",
    pdpImpressionsFormTitle: "Títol (opcional)",
    pdpImpressionsFormLongevity: "Durada (opcional)",
    pdpImpressionsFormSillage: "Estela (opcional)",
    pdpImpressionsFormBody: "La teva impressió",
    pdpImpressionsFormBodyPlaceholder: "Explica com evoluciona a la pell o la sensació que t'evoca...",
    pdpImpressionsFormSubmit: "Enviar impressió",
    pdpImpressionsFormSubmitting: "Enviant...",
    pdpImpressionsFormSuccess: "Gràcies. La teva impressió s'ha rebut i apareixerà un cop revisada.",
    pdpShowMore: "Mostra'n més",
    pdpShowLess: "Mostra'n menys",
    pdpSeeAll: "Veure tots els ingredients",
    pdpFormulaNote: "Una nota sobre les nostres fórmules: aquestes composicions són éssers vius i, a mesura que les normes IFRA evolucionen, ajustem les nostres receptes per seguir sent fidels a la normativa, cosa que significa que la llista d'ingredients pot canviar amb el temps. Comproveu sempre l'envàs mateix, ja que reflecteix la fórmula exacta de la vostra ampolla.",
    pdpFreeShipping: "Enviament gratuït, península i Balears*",
    pdpFreeShippingTooltip: "Enviament estàndard gratuït per a totes les comandes superiors a 75 €.",
    pdpSamplePerk: "Inclou 1 mostra gratuïta",
    setFiveByTwoBadge: "5 x 2ML Set",
    setCardTypeSize: "SET DE DESCOBRIMENT \u00A0\u00A0\u00A0\u00A0\u00A0 5 × 2ML",
    sampleSelectionLabel: "Selecció de mostres",
    sampleSelectionSub: "Aromes balears seleccionats",
    volumeSingle: "30ml",
    volumeDiscovery: "5 x 2ml",
    concentrationSingle: "Aigua de Perfum",
    concentrationDiscovery: "Selecció de mostres",
    feminineTitle: "Col·lecció Femenina",
    feminineSubtitle: "Flors lluminoses, fruita càlida pel sol i delicades brises balears.",
    masculineTitle: "Col·lecció Masculina",
    masculineSubtitle: "Fustes profundes, brisa marina mineral i resines costaneres fumades.",
    collectionBadge: "CURACIÓ DE L'ATELIER",
    discoverySetBadge: "Set de Descobriment",
    viewAllBtn: "Veure Totes les Fragàncies",
    tabBestSellers: "MÉS VENUTS",
    tabFeminine: "FEMENINA",
    tabMasculine: "MASCULINA",
    tabDiscoverySets: "SETS DE DESCOBRIMENT",
    originLabel: "L'Origen",
    philosophyTitle: "Reflectint la llum de les Balears",
    philosophyText: "Nascut sota la llum lluminosa i canviant de les illes Balears, MIRALL existeix per prendre la fràgil arquitectura de la memòria i traduir-la en pura emoció.",
    philosophyBody: "Inspirats per les cales banyades pel sol de Mallorca, la pedra salvatge de la Serra de Tramuntana i el ritme únic de la nit mediterrània, cada fragància és meticulosament elaborada a mà amb els ingredients de màxima qualitat. Tots els nostres aromes tradueixen moments fugaços en emocions duradores, capturant instants perduts en el temps.",
    viewCollectionBtn: "Veure la col·lecció",
    storeEditorialBadge: "ATELIER I BOTIGA",
    storeMainHeading: "en Estilo",
    storeAnnouncement: "Nova botiga física a la tardor de 2026.",
    storeLocation: "Oceanside, Califòrnia",
    storeReturnBtn: "TORNAR A LA COL·LECCIÓ",
    generalClientServicesBadge: "SERVEIS AL CLIENT I POLÍTIQUES",
    generalShippingTitle: "ENVIAMENT I LLIURAMENT",
    generalShippingSubtitle1: "Zones de Lliurament i Adreces Físiques",
    generalShippingZoneIntro: "Els productes s'enviaran exclusivament a l'adreça o adreces de lliurament facilitades durant el pagament, sempre que estiguin situades dins de la nostra Zona de Lliurament autoritzada:",
    generalShippingZones: [
      "Els Estats Units Continentals (els 48 estats contigus i el Districte de Colúmbia)"
    ],
    generalShippingZoneNote: "A causa de les directrius de seguretat del transportista i de les normatives que regulen el trànsit terrestre de fragàncies amb base d'alcohol (mercaderies perilloses / béns de consum), les comandes només es poden lliurar a adreces físiques dins dels Estats Units continentals. No enviem a Alaska, Hawaii, Puerto Rico, territoris dels EUA, destinacions internacionals, apartats de correus (P.O. Boxes), adreces militars APO/FPO o intermediaris de transport. Qualsevol adreça fora de la nostra Zona de Lliurament aprovada serà rebutjada en el moment del pagament.",
    generalShippingSubtitle2: "Costos d'Enviament i Processament",
    generalShippingCostLabel: "Enviament Gratuït:",
    generalShippingCostText: "Actualment oferim enviament terrestre estàndard amb seguiment gratuït a totes les comandes amb lliurament dins dels Estats Units continentals.",
    generalShippingProcessingLabel: "Terminis de Processament i Trànsit:",
    generalShippingProcessingText: "Les comandes es processen habitualment en un termini d'1 a 2 dies hàbils. El trànsit de lliurament terrestre estàndard s'estima entre 2 i 7 dies hàbils segons la regió dels Estats Units continentals. Actualment no oferim enviament urgent, d'un dia per l'altre ni lliurament en dissabte.",
    generalShippingSignatureLabel: "Signatura i Lliurament:",
    generalShippingSignatureText: "Es pot requerir una signatura directa o d'adult en el moment del lliurament en funció del valor de la comanda i de la destinació.",
    generalShippingTrackingLabel: "Seguiment:",
    generalShippingTrackingText: "Un cop enviada la vostra comanda, rebreu un correu electrònic de confirmació automatitzat amb les dades de seguiment.",
    generalShippingSubtitle3: "Incidències en el Lliurament i Trànsit",
    generalShippingDiscrepanciesP1: "Qualsevol reclamació per lliurament fallit o paquet perdut s'ha de comunicar al Servei d'Atenció al Client en un termini màxim de quinze (15) dies hàbils a partir de la data de confirmació original de la comanda.",
    generalShippingDiscrepanciesP2: "Us preguem que inspeccioneu el paquet immediatament en rebre'l. Si el paquet arriba danyat o manipulat, feu constar els danys amb el transportista si és possible i poseu-vos en contacte amb nosaltres en un termini de quaranta-vuit (48) hores amb documentació fotogràfica de l'embalatge exterior i de l'ampolla hermèticament segellada.",
    generalReturnsTitle: "DEVOLUCIONS, CANVIS I REEMBORSAMENTS",
    generalReturnsSubtitle1: "Condicions Aplicables als Productes de Fragància",
    generalReturnsConditionsIntro: "Per motius d'higiene, seguretat del consumidor i la delicada estabilitat química de les formulacions d'alta perfumeria:",
    generalReturnsConditions: [
      "Les ampolles de perfum i el seu embalatge exterior han d'estar completament nous, inalterats i en el seu estat original perfecte per a la venda.",
      "Si teniu dubtes abans d'adquirir una ampolla completa, us recomanem seleccionar una mostra individual o vial de descobriment en pagar per provar l'aroma a la vostra pell abans d'obrir i polvoritzar l'ampolla de mida gran.",
      "Qualsevol ampolla que mostri indicis d'atomització, polvorització, absència de cel·lofana o precintes de seguretat, o manipulació serà estrictament rebutjada i retornada al remitent.",
      "Els sets de descoberta, vials de mostra individuals, formulacions a mida, edicions d'arxiu i ampolles personalitzades són estrictament de venda definitiva i no admeten devolució."
    ],
    generalReturnsSubtitle2: "Procés de Devolució (Només Comandes Nacionals dels EUA)",
    generalReturnsProcessIntro: "Les ampolles aptes, no polvoritzades i segellades es poden retornar per a reemborsament o substitució exacta en un termini de catorze (14) dies naturals a partir de la data de lliurament confirmada pel transportista:",
    generalReturnsSteps: [
      {
        label: "Sol·licitud d'Autorització:",
        text: "Poseu-vos en contacte amb Atenció al Client dins dels 14 dies posteriors al lliurament per sol·licitar una Autorització de Devolució de Mercaderia (RMA). No es processaran devolucions no sol·licitades enviades sense autorització prèvia."
      },
      {
        label: "Costos d'Enviament de la Devolució:",
        text: "L'enviament de devolució és a càrrec del client. Com que les fragàncies contenen alcohol i estan classificades com a mercaderies perilloses (béns de consum) subjectes a normatives postals, Atenció al Client emetrà una etiqueta autoritzada d'enviament terrestre, i la tarifa fixa de devolució es descomptarà directament del reemborsament final."
      },
      {
        label: "Transportistes de Tercers:",
        text: "Si opteu per retornar productes de manera independent fora de la nostra etiqueta de servei terrestre autoritzada, no assumim cap responsabilitat per paquets endarrerits, confiscats, danyats o perduts en trànsit, i es requerirà un comprovant de seguiment terrestre lliurat."
      },
      {
        label: "Límits de Processament:",
        text: "Només es pot processar una (1) devolució o substitució per article i comanda."
      }
    ],
    generalReturnsSubtitle3: "Reemborsaments",
    generalRefundsText: "Un cop rebuda, inspeccionada i comprovada la condició intacta i no polvoritzada de l'ampolla, el vostre reemborsament es processarà en un termini de set (7) a deu (10) dies hàbils al vostre mètode de pagament original, menys les despeses d'enviament de devolució aplicables.",
    generalOrderPoliciesTitle: "POLÍTIQUES DE COMANDA I LEGAL",
    generalOrderSubtitle1: "Límits de Comanda i Quantitat",
    generalOrderLimitText: "Per garantir una disponibilitat justa i mantenir la integritat dels nostres lots artesanals limitats, ens reservem el dret, a la nostra discreció exclusiva, de limitar la quantitat d'articles adquirits per client, domicili, adreça IP o mètode de pagament. Ens reservem el dret de cancel·lar o rebutjar qualsevol comanda sospitosa d'arbitratge comercial, revenda no autoritzada o activitat fraudulenta.",
    generalOrderSubtitle2: "Propietat Intel·lectual",
    generalIPText: "Totes les marques registrades, logotips, recursos de marca, dissenys d'embalatge, noms de perfums registrats, fotografies i textos d'aquest lloc web són propietat exclusiva de la marca i estan protegits per les lleis de propietat intel·lectual i marques dels Estats Units i internacionals. Qualsevol reproducció, modificació, distribució o explotació comercial no autoritzada està estrictament prohibida.",
    generalProp65Title: "PROPOSICIÓ 65 DE CALIFÒRNIA",
    generalProp65Subtitle1: "Botànics Naturals i Divulgació Normativa",
    generalProp65P1: "La Proposició 65 de Califòrnia (Llei d'Aplicació de l'Aigua Potable Segura i Tòxics de 1986) exigeix a les empreses que ofereixen productes a Califòrnia proporcionar avisos sobre la possible exposició a determinades substàncies d'origen natural o sintètic llistades per l'Estat de Califòrnia.",
    generalProp65P2: "Les formulacions de MIRALL s'elaboren d'acord amb els estàndards de seguretat de l'Associació Internacional de Fragàncies (IFRA) utilitzant absoluts botànics naturals, olis cítrics premsats en fred i extractes de plantes aromàtiques. Alguns olis essencials purs contenen de manera natural traces de compostos botànics (com el beta-mircè present als cítrics i herbes) inclosos a la llista de la Proposició 65 de Califòrnia, tot i que no s'hi afegeixen artificialment.",
    generalProp65Subtitle2: "Avís per als Consumidors de Califòrnia",
    generalProp65WarningLabel: "ADVERTÈNCIA:",
    generalProp65WarningText: "Alguns productes oferts en aquest lloc poden exposar-vos a traces de constituents botànics d'origen natural (inclòs el beta-mircè present en olis essencials naturals), reconeguts per l'Estat de Califòrnia com a causants de càncer, defectes congènits o altres danys reproductius. Per a més informació, visiteu www.P65Warnings.ca.gov.",
    generalCard1Title: "ENVIAMENT I LLIURAMENT",
    generalCard1Body: "Enviament exprés gratuït per missatgeria a totes les Illes Balears (Mallorca, Eivissa, Menorca, Formentera) i a la península Ibèrica. Les comandes europees i internacionals s'envien en paquets protectors amb control de temperatura mitjançant DHL Express.",
    generalCard2Title: "ARTESANIA DE L'ATELIER",
    generalCard2Body: "Cada formulació de MIRALL és meticulosament elaborada a mà a Mallorca utilitzant botànics balears singulars, fustes banyades pel sol mediterrani i absoluts naturals purs per capturar moments fugaços en el temps.",
    generalCard3Title: "AUTENTICITAT I CERTIFICACIÓ DE LOT",
    generalCard3Body: "Totes les ampolles estan numerades a mà i certificades al nostre estudi de Palma de Mallorca. Cada fragància arriba segellada a la nostra exclusiva caixa tàctil de presentació.",
    generalCard4Title: "CURA I CONSERVACIÓ",
    generalCard4Body: "Per preservar la fràgil arquitectura dels concentrats de fragància natural, conserveu les ampolles allunyades de la llum solar directa i de canvis sobtats de temperatura.",
    contactHeading: "CONTACTE",
    contactCard1Title: "CONSULTES I ASSESSORAMENT",
    contactCard1Body: "Per a consultes olfactives privades, informació per a distribuïdors, comandes a mida o qualsevol dubte, estem a la vostra disposició.",
    contactCard2Title: "ATELIER I BOTIGA FÍSICA",
    contactCard2Body: "MIRALL\nOceanside, CA\nUbicació per confirmar",
    contactCard2Opening: "Obertura de la botiga física a la tardor de 2026: properament més detalls.",
    contactCard2Appt: "Les cites estaran disponibles quan l'atelier estigui obert.",
    privacyBadge: "LEGAL I CONFIDENCIALITAT",
    privacyLastUpdated: "Última actualització: Setembre 2026",
    privacyIntro1: "Aquesta Política de Privacitat descriu com MIRALL LLC («nosaltres», «ens» o «nostre») recopila, utilitza i divulga la vostra informació personal quan visiteu, feu servir els nostres serveis o feu una compra a mirallperfums.com (el «Lloc»).",
    privacyIntro2: "Als efectes de la legislació aplicable en matèria de protecció de dades, inclòs el Reglament General de Protecció de Dades de la UE (RGPD) i la Llei de Protecció de Dades del Regne Unit, som el responsable del tractament de les vostres dades personals.",
    privacySec1Title: "1. INFORMACIÓ QUE RECOPILAM",
    privacySec1Intro: "Recopilam la informació necessària per gestionar les vostres comandes, oferir atenció al client, mantenir la funcionalitat del lloc web i comunicar-nos amb vosaltres.",
    privacySec1Items: [
      {
        label: "Dades de comanda i contacte:",
        text: "Quan feis una comanda o us posau en contacte amb nosaltres, recopilam el vostre nom, adreça d'enviament, adreça de facturació, adreça de correu electrònic, número de telèfon i historial de comandes."
      },
      {
        label: "Informació de pagament:",
        text: "Els pagaments es processen de manera segura mitjançant les nostres passarel·les de pagament de tercers (p. ex., Shopify Payments, Stripe, PayPal, Apple Pay). No emmagatzemam ni tenim accés directe als números complets de la vostra targeta de crèdit o dèbit."
      },
      {
        label: "Comunicacions:",
        text: "Registres i contingut de la correspondència quan enviau un correu electrònic al servei d'atenció al client o enviau una consulta a través del nostre formulari de contacte."
      },
      {
        label: "Dades del dispositiu i d'ús:",
        text: "Quan navegau pel nostre Lloc, recopilam automàticament detalls sobre el vostre dispositiu i la vostra interacció amb el Lloc, incloses l'adreça IP, el tipus de navegador, la zona horària, les pàgines de referència, les pàgines visitades i l'activitat de navegació mitjançant galetes (cookies) estàndard i registres del servidor."
      }
    ],
    privacySec2Title: "2. COM UTILITZAM LA VOSTRA INFORMACIÓ",
    privacySec2Intro: "Tractam les vostres dades estrictament sota bases jurídiques reconegudes:",
    privacySec2Items: [
      {
        label: "Execució d'un contracte:",
        text: "Per processar pagaments, coordinar el transport terrestre i el lliurament de fragàncies amb base d'alcohol, emetre confirmacions de comanda i proporcionar actualitzacions sobre l'estat de l'enviament."
      },
      {
        label: "Interessos legítims del negoci:",
        text: "Per mantenir la seguretat del lloc web, detectar i prevenir el frau, analitzar l'ús de la pàgina mitjançant mètriques agregades i millorar les nostres formulacions de perfums, envasos i experiència digital."
      },
      {
        label: "Consentiment:",
        text: "Quan acceptau rebre les nostres publicacions editorials, anuncis de llançament de fragàncies o butlletins informatius. Podeu retirar el consentiment en qualsevol moment mitjançant l'enllaç per donar-se de baixa present a qualsevol correu promocional."
      },
      {
        label: "Compliment legal:",
        text: "Per mantenir registres per a les autoritats fiscals, complir amb les normatives de protecció dels consumidors estatals/federals i complir amb les lleis de comerç i transport."
      }
    ],
    privacySec3Title: "3. COMUNICACIÓ D'INFORMACIÓ PERSONAL",
    privacySec3Intro: "No venem, no lloguem ni comercialitzam la vostra informació personal. Només compartim dades personals amb proveïdors de serveis de confiança que faciliten les nostres operacions sota estrictes acords de protecció de dades:",
    privacySec3Items: [
      {
        label: "Plataformes de comerç electrònic i allotjament:",
        text: "Proveïdors que donen suport a la nostra botiga en línia i bases de dades."
      },
      {
        label: "Processadors de pagament:",
        text: "Processadors financers certificats que gestionen transaccions de compra segures."
      },
      {
        label: "Empreses de transport i logística:",
        text: "Serveis postals i missatgeria terrestre (p. ex., USPS, UPS, FedEx, DHL) que requereixen noms de lliurament i adreces físiques per lliurar els paquets."
      },
      {
        label: "Proveïdors d'analítica:",
        text: "Serveis d'anàlisi (com Google Analytics) que utilitzen galetes agregades per ajudar-nos a avaluar el rendiment del lloc."
      },
      {
        label: "Autoritats legals:",
        text: "Quan ho exigeixi una citació legal, ordre judicial o mandat regulador per protegir els nostres drets legals o prevenir el frau."
      }
    ],
    privacySec4Title: "4. GALETES I TECNOLOGIES DE SEGUIMENT",
    privacySec4Intro: "El nostre Lloc utilitza galetes HTTP estàndard, píxels i emmagatzematge local per conservar els articles a la vostra bossa de compra, recordar les vostres preferències regionals i recopilar analítiques anònimes de trànsit.",
    privacySec4Items: [
      {
        label: "Gestió de galetes:",
        text: "La majoria dels navegadors web us permeten controlar o bloquejar les galetes a través de la seva configuració. Tingueu en compte que desactivar galetes essencials pot afectar la vostra capacitat per completar compres o accedir a certes funcions del Lloc."
      },
      {
        label: "Senyals «Do Not Track»:",
        text: "Com que els estàndards del sector per als senyals «Do Not Track» (DNT) transmesos pel navegador varien, el nostre Lloc no altera el seu comportament de recopilació de dades en rebre capçaleres DNT, tret que ho exigeixin controls globals de privacitat reconeguts."
      }
    ],
    privacySec5Title: "5. TRANSFERÈNCIES INTERNACIONALS",
    privacySec5P1: "Operam des dels Estats Units. Si accediu al nostre Lloc o feis una comanda des del Canadà, Mèxic, el Regne Unit o l'Espai Econòmic Europeu (EEE), la vostra informació es transferirà, s'emmagatzemarà i es processarà als Estats Units.",
    privacySec5P2: "En transferir dades personals originàries de l'EEE, el Regne Unit o Suïssa, garantim una protecció adequada mitjançant mecanismes de transferència reconeguts, incloses clàusules contractuals tipus aprovades per la Comissió Europea o organismes reguladors equivalents.",
    privacySec6Title: "6. CONSERVACIÓ DE LES DADES",
    privacySec6P: "Conservem la informació personal només durant el temps necessari per complir els propòsits descrits en aquesta política, inclosa la finalització de comandes, el compliment dels terminis legals de conservació fiscal i comptable (habitualment fins a 7 anys per a registres financers) i la resolució de possibles disputes. Les sol·licituds de devolució no obertes i els tiquets d'atenció al client s'eliminen seguint protocols ordinaris un cop resolts.",
    privacySec7Title: "7. ELS VOSTRES DRETS DE PRIVACITAT",
    privacySec7Intro: "Segons la vostra jurisdicció geogràfica, teniu drets legals específics sobre les vostres dades personals:",
    privacySec7SubATitle: "A. Residents a l'Espai Econòmic Europeu (EEE) i al Regne Unit",
    privacySec7SubAIntro: "En virtut del RGPD, teniu dret a:",
    privacySec7SubABullets: [
      "Accedir a les dades personals que tenim sobre vós.",
      "Rectificar registres personals inexactes o incomplets.",
      "Suprimir («Dret a l'oblit») les vostres dades personals, subjecte als requisits legals de conservació.",
      "Limitar o Oposar-vos al tractament de la vostra informació personal.",
      "Portabilitat de les dades: Sol·licitar l'exportació de les vostres dades en un format estructurat i de lectura mecànica.",
      "Presentar una reclamació: Teniu dret a presentar una reclamació formal davant l'autoritat de control local competent."
    ],
    privacySec7SubBTitle: "B. Residents a Califòrnia (CCPA / CPRA)",
    privacySec7SubBIntro: "En virtut de la Llei de Privacitat del Consumidor de Califòrnia modificada per la CPRA:",
    privacySec7SubBItems: [
      {
        label: "Dret a conèixer i accedir:",
        text: "Podeu sol·licitar que revelem les categories i dades personals específiques recopilades, les fonts i els fins comercials."
      },
      {
        label: "Dret de supressió:",
        text: "Podeu sol·licitar la supressió de la informació personal que hàgim recopilat sobre vós."
      },
      {
        label: "Dret de rectificació:",
        text: "Podeu sol·licitar la correcció de dades personals inexactes."
      },
      {
        label: "No discriminació:",
        text: "No us denegarem serveis, no us cobrarem preus diferents ni oferirem una qualitat de servei inferior per exercir els vostres drets de privacitat."
      },
      {
        label: "Avís de «venda» o «compartició»:",
        text: "No venem la vostra informació personal a canvi d'una contraprestació econòmica ni la compartim per a publicitat conductual de context creuat."
      }
    ],
    privacySec8Title: "8. PRIVACITAT DELS MENORS",
    privacySec8P: "El nostre Lloc no està adreçat a menors de 16 anys. No recopilam ni sol·licitam de manera conscient informació personal de menors. Si tenim constància que un menor de 16 anys ens ha facilitat dades personals sense el consentiment patern verificat, procedirem a eliminar aquestes dades immediatament.",
    privacySec9Title: "9. CONTACTEU AMB NOSALTRES",
    privacySec9Intro: "Si teniu preguntes sobre aquesta Política de Privacitat, voleu exercir els vostres drets o necessitau assistència, poseu-vos en contacte amb nosaltres:",
    privacyContactBrand: "MIRALL LLC",
    privacyContactEmail: "hola@mirallperfums.com",
    footerGeneral: "GENERAL",
    footerContact: "CONTACTE",
    footerPrivacy: "PRIVACITAT",
    footerAbout: "LA NOSTRA HISTÒRIA",
    footerCopyrightRights: "TOTS ELS DRETS RESERVATS.",
    footerCopyright: "2026 MIRALL LLC. TOTS ELS DRETS RESERVATS."
  },

  ESP: {
    heroTagline: "Aigua de Perfum",
    heroTitle: "Vida Lenta Balear",
    heroSubtitle: "Aromas inspirados en acantilados de terracota horneados por el sol, pinos costeros salvajes y sal marina secándose en la piel.",
    heroBtn: "Descubrir la Colección",
    catalogTitle: "Memorias Baleares",
    catalogSubtitle: "Colección Aromática",
    catalogMotto: "Elaborado a mano, capturando la esencia de las islas baleares",
    loadingLabel: "Cargando colección...",
    filterAll: "Todo",
    filterFragrances: "Fragancias",
    filterSets: "Sets de Descubrimiento",
    notesLabel: "Pirámide Olfativa",
    setContentLabel: "Contenido del Set",
    detailOne: "Detalle 1:",
    detailTwo: "Detalle 2:",
    detailThree: "Detalle 3:",
    topNotes: "Salida:",
    heartNotes: "Corazón:",
    baseNotes: "Fondo:",
    addToCart: "Añadir a la bolsa",
    addedToCart: "Añadido",
    outOfStock: "Agotado",
    sizeLabel: "Tamaño",
    bagTitle: "Bolsa de compra",
    bagEmpty: "Su bolsa de compra está vacía",
    subtotal: "Subtotal",
    checkoutShipping: "Envío y tasas calculados en el proceso de pago.",
    checkoutBtn: "Tramitar Pedido",
    newsletterTitle: "Suscripción Editorial",
    newsletterSubtitle: "Suscríbase para unirse al mundo de MIRALL. Reciba novedades editoriales y lanzamientos exclusivos de fragancias.",
    newsletterPlaceholder: "Dirección de correo electrónico",
    newsletterBtn: "Unirse",
    newsletterSuccess: "Gracias por unirse a nuestra comunidad.",
    successTitle: "Pedido Confirmado",
    successText: "Su compra se ha procesado con éxito. Pronto recibirá un correo electrónico de confirmación con los detalles del envío. Gracias por traer el aroma de Baleares a su hogar.",
    successBtn: "Volver a la tienda",
    menuFeminine: "FEMENINA",
    menuMasculine: "MASCULINA",
    menuStore: "TIENDA",
    menuContact: "CONTACTO",
    menuLang: "IDIOMA",
    menuCurr: "MONEDA",
    menuGeneralInfo: "INFORMACIÓN GENERAL",
    menuPrivacy: "POLÍTICA DE PRIVACIDAD",
    menuAbout: "NUESTRA HISTORIA",
    menuOurStory: "NUESTRA HISTORIA",
    footerOurStory: "NUESTRA HISTORIA",
    ourStoryPageTitle: "NUESTRA HISTORIA",
    ourStoryPageSubtitle: "Alma Balear. Formulación Excepcional. Sobriedad Moderna.",
    ourStoryBadge: "LA FILOSOFÍA DEL ATELIER",
    ourStoryOriginHeading: "Origen: La Dualidad Balear",
    ourStoryOriginP1: "Nacido bajo la luz luminosa y cambiante del archipiélago balear, MIRALL existe en la intersección entre la naturaleza cruda y una refinada contención moderna. Nuestra historia comienza con una profunda conexión con las islas: una musa olfativa donde los acantilados de piedra caliza se encuentran con el mar Mediterráneo y las mañanas de pino dan paso a la calidez magnética de la noche isleña.",
    ourStoryOriginP2: "Capturamos esta dualidad elemental en cada creación: la tensión entre la serenidad mediterránea y el pulso nocturno, el legado botánico ancestral y la estética contemporánea.",
    ourStoryCraftHeading: "La Artesanía: Materialidad Sin Concesiones",
    ourStoryCraftIntro: "El verdadero lujo se define por lo que permanece dentro del frasco. Rechazamos las prisas de la perfumería industrial, eligiendo un enfoque artesanal donde cada ingrediente se selecciona por su pureza, profundidad expresiva y origen sostenible.",
    ourStoryCraftPoint1Title: "Formulaciones de Alta Concentración",
    ourStoryCraftPoint1Text: "Formulado como rica Aigua de Perfum con un elevado porcentaje de aceites esenciales, garantizando una fijación duradera y una estela íntima y evocadora.",
    ourStoryCraftPoint2Title: "Absolutos Botánicos Sostenibles",
    ourStoryCraftPoint2Text: "Cítricos destilados al sol, enebro costero salvaje, resinas cálidas y absolutos botánicos excepcionales recolectados éticamente.",
    ourStoryCraftPoint3Title: "Maceración Artesanal en Pequeños Lotes",
    ourStoryCraftPoint3Text: "Mezclado meticulosamente y reposado en pequeños lotes para permitir que los acordes aromaticos alcancen un equilibrio perfecto.",
    ourStoryQuote: "«Aunque podríamos crear una caja exquisita, mantener limpio nuestro entorno es aún más bello.»",
    ourStoryRestraintHeading: "Lujo Consciente: La Belleza de la Contención",
    ourStoryRestraintIntro: "En una industria dominada por embalajes secundarios destinados al desecho inmediato, MIRALL opta por una intencionalidad radical: hemos eliminado por completo las cajas exteriores para destinar todos los recursos a la calidad de la fórmula y la sostenibilidad ambiental.",
    ourStoryPillar1Title: "Vidrio Reciclado y Reciclable",
    ourStoryPillar1Text: "Frascos arquitectónicos de alto gramaje elaborados con vidrio reciclado postconsumo, concebidos para una permanencia atemporal.",
    ourStoryPillar2Title: "Tapón Reciclado y del Océano",
    ourStoryPillar2Text: "Tapones y carcasas de cierre a medida fabricados exclusivamente a partir de polímeros certificados reciclados postconsumo (PCR) y recuperados del mar.",
    ourStoryPillar3Title: "Etiquetas de Papel 100% Reciclado FSC",
    ourStoryPillar3Text: "Etiquetas de papel táctiles y minimalistas compuestas íntegramente por pulpa de madera reciclada certificada FSC combinada con fibras 100% desechadas postconsumo.",
    ourStoryExploreBtn: "EXPLORAR LA COLECCIÓN",
    musicPrompt1: "¿Te gusta la música?",
    musicPrompt2: "Pulsa play.",
    breadcrumbHome: "Inicio",
    breadcrumbFragrances: "Fragancias",
    pdpIntensity: "Intensidad",
    pdpNotesHeading: "NOTAS",
    pdpIngredientsHeading: "Ingredientes",
    pdpCustomerImpressionsHeading: "Impresiones de los Clientes",
    pdpImpressionsShareBtn: "Compartir una impresión",
    pdpImpressionsCloseForm: "Cerrar",
    pdpImpressionsEmpty: "Aún no hay impresiones. Sé el primero en compartir tu experiencia.",
    pdpImpressionsLoading: "Cargando impresiones...",
    pdpImpressionsSingular: "impresión",
    pdpImpressionsPlural: "impresiones",
    pdpImpressionsVerified: "Compra confirmada",
    pdpImpressionsLongevity: "Duración",
    pdpImpressionsSillage: "Estela",
    pdpImpressionsFormRating: "Valoración",
    pdpImpressionsFormName: "Nombre",
    pdpImpressionsFormEmail: "Correo electrónico",
    pdpImpressionsFormEmailHint: "Privado — nunca se publica",
    pdpImpressionsFormLocation: "Ciudad / Ubicación (opcional)",
    pdpImpressionsFormLocationPlaceholder: "p. ej. Madrid",
    pdpImpressionsFormTitle: "Título (opcional)",
    pdpImpressionsFormLongevity: "Duración (opcional)",
    pdpImpressionsFormSillage: "Estela (opcional)",
    pdpImpressionsFormBody: "Tu impresión",
    pdpImpressionsFormBodyPlaceholder: "Comparte cómo evoluciona en la piel o la atmósfera que evoca...",
    pdpImpressionsFormSubmit: "Enviar impresión",
    pdpImpressionsFormSubmitting: "Enviando...",
    pdpImpressionsFormSuccess: "Gracias. Tu impresión ha sido recibida y aparecerá una vez revisada.",
    pdpShowMore: "Mostrar más",
    pdpShowLess: "Mostrar menos",
    pdpSeeAll: "Ver todos los ingredientes",
    pdpFormulaNote: "Una nota sobre nuestras fórmulas: estas composiciones son seres vivos y, a medida que las normas IFRA evolucionan, ajustamos nuestras recetas para seguir cumpliendo con la normativa, lo que significa que la lista de ingredientes aquí puede variar con el tiempo. Compruebe siempre el envase en sí, ya que refleja la fórmula exacta de su botella.",
    pdpFreeShipping: "Envío gratuito, península y Baleares*",
    pdpFreeShippingTooltip: "Envío estándar gratuito para todos los pedidos superiores a 75 €.",
    pdpSamplePerk: "Incluye 1 muestra gratuita",
    setFiveByTwoBadge: "5 x 2ML Set",
    setCardTypeSize: "SET DE DESCUBRIMIENTO \u00A0\u00A0\u00A0\u00A0\u00A0 5 × 2ML",
    sampleSelectionLabel: "Selección de muestras",
    sampleSelectionSub: "Aromas baleares seleccionados",
    volumeSingle: "30ml",
    volumeDiscovery: "5 x 2ml",
    concentrationSingle: "Aigua de Perfum",
    concentrationDiscovery: "Selección de muestras",
    feminineTitle: "Colección Femenina",
    feminineSubtitle: "Flores luminosas, frutas cálidas por el sol y delicadas brisas baleares.",
    masculineTitle: "Colección Masculina",
    masculineSubtitle: "Maderas profundas, brisa marina mineral y resinas costeras ahumadas.",
    collectionBadge: "CURACIÓN DEL ATELIER",
    discoverySetBadge: "Set de Descubrimiento",
    viewAllBtn: "Ver Todas las Fragancias",
    tabBestSellers: "MÁS VENDIDOS",
    tabFeminine: "FEMENINA",
    tabMasculine: "MASCULINA",
    tabDiscoverySets: "SETS DE DESCUBRIMIENTO",
    originLabel: "El Origen",
    philosophyTitle: "Reflejando la luz de Baleares",
    philosophyText: "Nacido bajo la luz luminosa y cambiante de las islas Baleares, MIRALL existe para tomar la frágil arquitectura de la memoria y traducirla en pura emoción.",
    philosophyBody: "Inspirados por las calas bañadas por el sol de Mallorca, la piedra salvaje de la Serra de Tramuntana y el ritmo único de la noche mediterránea, cada fragancia es meticulosamente elaborada a mano con materiales de la más alta calidad. Todos nuestros aromas traducen momentos fugaces en emociones duraderas, capturando instantes perdidos en el tiempo.",
    viewCollectionBtn: "Ver la colección",
    storeEditorialBadge: "ATELIER Y TIENDA",
    storeMainHeading: "en Estilo",
    storeAnnouncement: "Nueva tienda física en otoño de 2026.",
    storeLocation: "Oceanside, California",
    storeReturnBtn: "VOLVER A LA COLECCIÓN",
    generalClientServicesBadge: "ATENCIÓN AL CLIENTE Y POLÍTICAS",
    generalShippingTitle: "ENVÍO Y ENTREGA",
    generalShippingSubtitle1: "Zonas de Entrega y Direcciones Físicas",
    generalShippingZoneIntro: "Los productos se enviarán exclusivamente a la dirección o direcciones de entrega facilitadas durante el pago, siempre que se encuentren dentro de nuestra Zona de Entrega aprobada:",
    generalShippingZones: [
      "Estados Unidos Continentales (los 48 estados contiguos y el Distrito de Columbia)"
    ],
    generalShippingZoneNote: "Debido a las directrices de seguridad de los transportistas y a las normativas que regulan el transporte terrestre de fragancias con base de alcohol (mercancías peligrosas / bienes de consumo), los pedidos solo pueden entregarse en direcciones físicas dentro de los Estados Unidos continentales. No realizamos envíos a Alaska, Hawái, Puerto Rico, territorios de EE. UU., destinos internacionales, apartados de correos (P.O. Boxes), direcciones militares APO/FPO o intermediarios de transporte. Cualquier dirección fuera de nuestra Zona de Entrega aprobada será rechazada en el proceso de pago.",
    generalShippingSubtitle2: "Costes de Envío y Procesamiento",
    generalShippingCostLabel: "Envío Gratuito:",
    generalShippingCostText: "Actualmente ofrecemos envío terrestre estándar con seguimiento gratuito en todos los pedidos entregados dentro de los Estados Unidos continentales.",
    generalShippingProcessingLabel: "Plazos de Procesamiento y Tránsito:",
    generalShippingProcessingText: "Los pedidos se procesan normalmente en un plazo de 1 a 2 días hábiles. El tiempo de tránsito terrestre estándar estimado es de 2 a 7 días hábiles según la región dentro de los Estados Unidos continentales. Actualmente no ofrecemos envíos urgentes, nocturnos ni entregas en sábado.",
    generalShippingSignatureLabel: "Firma y Entrega:",
    generalShippingSignatureText: "Puede requerirse una firma directa o de adulto en el momento de la entrega en función del valor del pedido y del destino.",
    generalShippingTrackingLabel: "Seguimiento:",
    generalShippingTrackingText: "Una vez enviado su pedido, recibirá un correo electrónico de confirmación automatizado con los detalles de seguimiento.",
    generalShippingSubtitle3: "Incidencias de Entrega y Tránsito",
    generalShippingDiscrepanciesP1: "Cualquier reclamación por falta de entrega o paquete extraviado debe comunicarse a Atención al Cliente en un plazo máximo de quince (15) días hábiles a partir de la fecha de confirmación original del pedido.",
    generalShippingDiscrepanciesP2: "Le rogamos que inspeccione su paquete inmediatamente tras la entrega. Si su paquete llega dañado o manipulado, anote los daños con el transportista si es posible y contáctenos en un plazo de cuarenta y ocho (48) horas con documentación fotográfica que muestre el embalaje exterior y la botella herméticamente sellada.",
    generalReturnsTitle: "DEVOLUCIONES, CAMBIOS Y REEMBOLSOS",
    generalReturnsSubtitle1: "Condiciones Aplicables a Productos de Fragancia",
    generalReturnsConditionsIntro: "Por motivos de higiene, seguridad del consumidor y la delicada estabilidad química de las formulaciones de alta perfumería:",
    generalReturnsConditions: [
      "Los frascos de fragancia y el embalaje exterior deben estar completamente sin usar, inalterados y en su estado original e impecable de venta.",
      "Si tiene dudas antes de adquirir un frasco completo, le recomendamos seleccionar una muestra individual o vial de descubrimiento en el pago para probar el aroma en su piel antes de abrir y pulverizar el frasco de tamaño estándar.",
      "Cualquier frasco que presente indicios de atomización, pulverización, falta de celofán/precintos de seguridad o manipulación será estrictamente rechazado y devuelto al remitente.",
      "Los sets de descubrimiento, viales de muestra individuales, formulaciones personalizadas, lanzamientos de archivo y frascos grabados son estrictamente de venta final y no admiten devolución."
    ],
    generalReturnsSubtitle2: "Proceso de Devolución (Solo Pedidos Nacionales de EE. UU.)",
    generalReturnsProcessIntro: "Los frascos aptos, no pulverizados y sellados pueden devolverse para reembolso o sustitución exacta dentro de los catorce (14) días naturales posteriores a la fecha de entrega confirmada por el transportista:",
    generalReturnsSteps: [
      {
        label: "Solicitud de Autorización:",
        text: "Póngase en contacto con Atención al Cliente dentro de los 14 días posteriores a la entrega para solicitar una Autorización de Devolución de Mercancía (RMA). No se procesarán devoluciones no solicitadas enviadas sin autorización previa."
      },
      {
        label: "Costes de Envío de Devolución:",
        text: "El envío de devolución corre a cargo del cliente. Dado que las fragancias finas contienen alcohol y están clasificadas como materiales peligrosos (bienes de consumo) sujetos a normativas de transporte postal, Atención al Cliente emitirá una etiqueta autorizada de transporte terrestre, y la tarifa plana de devolución se deducirá directamente del importe de su reembolso final."
      },
      {
        label: "Transportistas Externos:",
        text: "Si decide devolver productos de forma independiente fuera de nuestra etiqueta autorizada de servicio terrestre, no asumimos ninguna responsabilidad por paquetes retrasados, confiscados, dañados o perdidos en tránsito, y se requerirá el comprobante de seguimiento terrestre de entrega."
      },
      {
        label: "Límites de Procesamiento:",
        text: "Solo se puede procesar una (1) devolución o sustitución por artículo y pedido."
      }
    ],
    generalReturnsSubtitle3: "Reembolsos",
    generalRefundsText: "Una vez recibido, inspeccionado y verificado el estado intacto y sin pulverizar del frasco devuelto, su reembolso se procesará en un plazo de siete (7) a diez (10) días hábiles a su método de pago original, menos las tarifas de envío de devolución aplicables.",
    generalOrderPoliciesTitle: "POLÍTICAS DE PEDIDOS Y LEGAL",
    generalOrderSubtitle1: "Límites de Pedido y Cantidad",
    generalOrderLimitText: "Para garantizar una disponibilidad equitativa y preservar la integridad de nuestras ediciones limitadas de pequeños lotes, nos reservamos el derecho, a nuestra entera discreción, de limitar la cantidad de artículos comprados por cliente, hogar, dirección IP o método de pago. Nos reservamos el derecho de cancelar o rechazar cualquier pedido sospechoso de arbitraje comercial, reventa no autorizada o actividad fraudulenta.",
    generalOrderSubtitle2: "Propiedad Intelectual",
    generalIPText: "Todas las marcas comerciales, logotipos, activos de marca, diseños de embalaje, nombres de fragancias patentados, fotografías y textos que aparecen en este sitio web son propiedad exclusiva de la marca y están protegidos por las leyes de derechos de autor y marcas registradas de los Estados Unidos e internacionales. Queda estrictamente prohibida cualquier reproducción, modificación, distribución o explotación comercial no autorizada.",
    generalProp65Title: "PROPOSICIÓN 65 DE CALIFORNIA",
    generalProp65Subtitle1: "Botánicos Naturales y Divulgación Normativa",
    generalProp65P1: "La Proposición 65 de California (Ley de Agua Potable Segura y Aplicación de Tóxicos de 1986) exige a las empresas que ofrecen productos en California proporcionar avisos sobre la posible exposición a determinadas sustancias de origen natural o sintético listadas por el Estado de California.",
    generalProp65P2: "Las formulaciones de MIRALL se elaboran en cumplimiento con los estándares de seguridad de la Asociación Internacional de Fragancias (IFRA) utilizando absolutos botánicos naturales, aceites cítricos prensados en frío y extractos de plantas aromáticas. Ciertos aceites esenciales puros contienen de forma natural trazas de compuestos botánicos (como el beta-mirceno presente en cítricos y hierbas) incluidos en la lista de la Proposición 65 de California, aun cuando no se añaden artificialmente.",
    generalProp65Subtitle2: "Advertencia para Consumidores de California",
    generalProp65WarningLabel: "ADVERTENCIA:",
    generalProp65WarningText: "Algunos productos ofrecidos en este sitio pueden exponerle a trazas de constituyentes botánicos de origen natural (incluido el beta-mirceno presente en aceites esenciales naturales), que el Estado de California reconoce como causantes de cáncer, defectos de nacimiento u otros daños reproductivos. Para obtener más información, visite www.P65Warnings.ca.gov.",
    generalCard1Title: "ENVÍO Y ENTREGA",
    generalCard1Body: "Envío exprés gratuito por mensajería en todas las Islas Baleares (Mallorca, Ibiza, Menorca, Formentera) y la península Ibérica. Los pedidos europeos e internacionales se envían en paquetes protectores con temperatura controlada a través de DHL Express.",
    generalCard2Title: "ARTESANÍA DEL ATELIER",
    generalCard2Body: "Cada formulación de MIRALL es meticulosamente elaborada a mano en Mallorca utilizando botánicos baleares singulares, maderas bañadas por el sol mediterráneo y absolutos naturales puros para capturar momentos fugaces en el tiempo.",
    generalCard3Title: "AUTENTICIDAD Y CERTIFICACIÓN DE LOTE",
    generalCard3Body: "Todas las botellas están numeradas a mano y certificadas en nuestro estudio de Palma de Mallorca. Cada fragancia llega sellada en nuestra exclusiva caja táctil de presentación.",
    generalCard4Title: "CUIDADO Y CONSERVACIÓN",
    generalCard4Body: "Para preservar la frágil arquitectura de los concentrados de fragancia natural, conserve las botellas protegidas de la luz solar directa y de variaciones bruscas de temperatura.",
    contactHeading: "CONTACTO",
    contactCard1Title: "CONSULTAS Y ASESORAMIENTO",
    contactCard1Body: "Para consultas olfativas privadas, información para distribuidores, pedidos a medida o cualquier duda, estamos a su entera disposición.",
    contactCard2Title: "ATELIER Y TIENDA FÍSICA",
    contactCard2Body: "MIRALL\nOceanside, CA\nUbicación por confirmar",
    contactCard2Opening: "Apertura de la tienda física en otoño de 2026: próximamente más detalles.",
    contactCard2Appt: "Las citas estarán disponibles una vez que el atelier esté abierto.",
    privacyBadge: "LEGAL Y CONFIDENCIALIDAD",
    privacyLastUpdated: "Última actualización: Septiembre 2026",
    privacyIntro1: "Esta Política de Privacidad describe cómo MIRALL LLC («nosotros», «nos» o «nuestro») recopila, utiliza y divulga su información personal cuando visita, utiliza nuestros servicios o realiza una compra en mirallperfums.com (el «Sitio»).",
    privacyIntro2: "A los efectos de las leyes de protección de datos aplicables, incluido el Reglamento General de Protección de Datos de la UE (RGPD) y la Ley de Protección de Datos del Reino Unido, somos el responsable del tratamiento de su información personal.",
    privacySec1Title: "1. INFORMACIÓN QUE RECOPILAMOS",
    privacySec1Intro: "Recopilamos la información necesaria para procesar sus pedidos, brindar atención al cliente, mantener la funcionalidad del sitio web y comunicarnos con usted.",
    privacySec1Items: [
      {
        label: "Detalles de pedido y contacto:",
        text: "Cuando realiza un pedido o se pone en contacto con nosotros, recopilamos su nombre, dirección de envío, dirección de facturación, correo electrónico, número de teléfono e historial de pedidos."
      },
      {
        label: "Información de pago:",
        text: "Los pagos se procesan de forma segura a través de nuestras pasarelas de pago de terceros (p. ej., Shopify Payments, Stripe, PayPal, Apple Pay). No almacenamos ni tenemos acceso directo a los números completos de su tarjeta de crédito o débito."
      },
      {
        label: "Comunicaciones:",
        text: "Registros y contenido de la correspondencia cuando envía un correo electrónico al servicio de atención al cliente o remite una consulta a través de nuestro formulario de contacto."
      },
      {
        label: "Datos de dispositivo y de uso:",
        text: "Al navegar por nuestro Sitio, recopilamos automáticamente detalles sobre su dispositivo y su interacción con el Sitio, incluidos dirección IP, tipo de navegador, zona horaria, páginas de referencia, páginas vistas y actividad de clics mediante cookies estándar y registros del servidor."
      }
    ],
    privacySec2Title: "2. CÓMO UTILIZAMOS SU INFORMACIÓN",
    privacySec2Intro: "Procesamos sus datos estrictamente conforme a bases legales reconocidas:",
    privacySec2Items: [
      {
        label: "Ejecución de un contrato:",
        text: "Para procesar pagos, gestionar el transporte terrestre y la entrega de fragancias con base de alcohol, emitir confirmaciones de pedidos y proporcionar actualizaciones del estado de envío."
      },
      {
        label: "Intereses comerciales legítimos:",
        text: "Para mantener la seguridad del sitio web, detectar y prevenir el fraude, comprender el uso del sitio mediante análisis agregados y mejorar nuestras formulaciones de fragancias, envases y experiencia digital."
      },
      {
        label: "Consentimiento:",
        text: "Cuando acepta recibir nuestras publicaciones editoriales, anuncios de lanzamiento de fragancias o boletines informativos. Puede revocar su consentimiento en cualquier momento mediante el enlace para darse de baja incluido en cualquier correo promocional."
      },
      {
        label: "Cumplimiento legal:",
        text: "Para conservar registros para las autoridades fiscales, cumplir con las normativas estatales/federales de protección al consumidor y acatar las leyes de transporte y comercio."
      }
    ],
    privacySec3Title: "3. DESTINATARIOS DE SU INFORMACIÓN PERSONAL",
    privacySec3Intro: "No vendemos, alquilamos ni comercializamos su información personal. Compartimos datos personales únicamente con proveedores de servicios de confianza que hacen posibles nuestras operaciones bajo estrictos acuerdos de protección de datos:",
    privacySec3Items: [
      {
        label: "Plataformas de comercio electrónico y alojamiento:",
        text: "Proveedores que dan soporte a nuestra tienda en línea y bases de datos."
      },
      {
        label: "Procesadores de pago:",
        text: "Entidades financieras certificadas que gestionan transacciones seguras de compra."
      },
      {
        label: "Empresas de transporte y logística:",
        text: "Servicios postales y de mensajería terrestre (p. ej., USPS, UPS, FedEx, DHL) que requieren nombres de entrega y direcciones físicas para entregar paquetes."
      },
      {
        label: "Proveedores de analítica:",
        text: "Servicios analíticos (como Google Analytics) que utilizan cookies agregadas para ayudarnos a evaluar el rendimiento del sitio."
      },
      {
        label: "Autoridades legales:",
        text: "Cuando sea requerido por orden judicial, citación legal o mandato normativo para salvaguardar nuestros derechos legales o prevenir fraudes."
      }
    ],
    privacySec4Title: "4. COOKIES Y TECNOLOGÍAS DE SEGUIMIENTO",
    privacySec4Intro: "Nuestro Sitio utiliza cookies HTTP estándar, píxeles y almacenamiento local para mantener los artículos en su bolsa de compra, recordar sus preferencias regionales y recopilar métricas anónimas de tráfico.",
    privacySec4Items: [
      {
        label: "Gestión de cookies:",
        text: "La mayoría de navegadores web permiten controlar o bloquear cookies mediante sus ajustes. Tenga en cuenta que desactivar cookies esenciales puede afectar su capacidad para tramitar pedidos o acceder a funciones específicas del Sitio."
      },
      {
        label: "Señales «Do Not Track»:",
        text: "Debido a que los estándares de la industria para las señales «Do Not Track» (DNT) transmitidas por el navegador varían, nuestro Sitio no altera su recopilación de datos al recibir cabeceras DNT, salvo que lo exijan controles globales de privacidad reconocidos."
      }
    ],
    privacySec5Title: "5. TRANSFERENCIAS INTERNACIONALES",
    privacySec5P1: "Operamos desde los Estados Unidos. Si accede a nuestro Sitio o realiza un pedido desde Canadá, México, el Reino Unido o el Espacio Económico Europeo (EEE), su información será transferida, almacenada y procesada en los Estados Unidos.",
    privacySec5P2: "Al transferir datos personales originarios del EEE, el Reino Unido o Suiza, garantizamos una protección adecuada mediante mecanismos reconocidos de transferencia, incluidas cláusulas contractuales tipo aprobadas por la Comisión Europea u organismos reguladores equivalentes.",
    privacySec6Title: "6. CONSERVACIÓN DE DATOS",
    privacySec6P: "Conservamos la información personal únicamente durante el tiempo necesario para cumplir los fines descritos en esta política, incluyendo la gestión de sus pedidos, el cumplimiento de los plazos legales de retención contable y fiscal (generalmente hasta 7 años para registros financieros) y la resolución de posibles disputas. Las solicitudes de devolución no abiertas y los tickets de atención al cliente se eliminan según calendarios operativos estándar una vez resueltos.",
    privacySec7Title: "7. SUS DERECHOS DE PRIVACIDAD",
    privacySec7Intro: "En función de su ubicación geográfica, dispone de derechos legales específicos sobre sus datos personales:",
    privacySec7SubATitle: "A. Residentes en el Espacio Económico Europeo (EEE) y Reino Unido",
    privacySec7SubAIntro: "En virtud del RGPD, tiene derecho a:",
    privacySec7SubABullets: [
      "Acceder a los datos personales que conservamos sobre usted.",
      "Rectificar registros personales inexactos o incompletos.",
      "Suprimir («Derecho al olvido») sus datos personales, sujeto a requisitos legales de conservación.",
      "Limitar u Oponerse al tratamiento de su información personal.",
      "Portabilidad de datos: Solicitar una copia de sus datos personales en un formato estructurado y de lectura mecánica.",
      "Presentar una reclamación: Mantiene el derecho a presentar una reclamación formal ante su autoridad de control local."
    ],
    privacySec7SubBTitle: "B. Residentes en California (CCPA / CPRA)",
    privacySec7SubBIntro: "En virtud de la Ley de Privacidad del Consumidor de California modificada por la CPRA:",
    privacySec7SubBItems: [
      {
        label: "Derecho a conocer y acceder:",
        text: "Puede solicitar que divulguemos las categorías y piezas específicas de datos recopilados, fuentes y fines comerciales."
      },
      {
        label: "Derecho de supresión:",
        text: "Puede solicitar la eliminación de la información personal recopilada sobre usted."
      },
      {
        label: "Derecho de rectificación:",
        text: "Puede solicitar la corrección de datos personales inexactos."
      },
      {
        label: "No discriminación:",
        text: "No denegaremos servicios, no cobraremos tarifas diferentes ni ofreceremos menor calidad de servicio por ejercer sus derechos de privacidad."
      },
      {
        label: "Aviso de «venta» o «compartición»:",
        text: "No vendemos su información personal a cambio de una retribución económica ni la compartimos para publicidad contextual cruzada."
      }
    ],
    privacySec8Title: "8. PRIVACIDAD DE LOS MENORES",
    privacySec8P: "Nuestro Sitio no está dirigido a menores de 16 años. No recopilamos conscientemente información personal de menores. Si descubrimos que un menor de 16 años nos ha proporcionado información personal sin consentimiento paterno verificado, eliminaremos dichos datos con prontitud.",
    privacySec9Title: "9. CONTACTO",
    privacySec9Intro: "Si tiene preguntas sobre esta Política de Privacidad, desea ejercer sus derechos legales o necesita asistencia, póngase en contacto con nosotros:",
    privacyContactBrand: "MIRALL LLC",
    privacyContactEmail: "hola@mirallperfums.com",
    footerGeneral: "GENERAL",
    footerContact: "CONTACTO",
    footerPrivacy: "PRIVACIDAD",
    footerAbout: "NUESTRA HISTORIA",
    footerCopyrightRights: "TODOS LOS DERECHOS RESERVADOS.",
    footerCopyright: "2026 MIRALL LLC. TODOS LOS DERECHOS RESERVADOS."
  },

  FRA: {
    heroTagline: "Aigua de Perfum",
    heroTitle: "Douceur de Vivre Baléare",
    heroSubtitle: "Senteurs inspirées par les falaises de terre cuite ensoleillées, les pins maritimes sauvages et le sel de mer séchant sur la peau.",
    heroBtn: "Découvrir la Collection",
    catalogTitle: "Souvenirs des Baléares",
    catalogSubtitle: "Collection Aromatique",
    catalogMotto: "Fabriqué à la main, capturant l'essence des îles baléares",
    loadingLabel: "Chargement de la collection...",
    filterAll: "Tout",
    filterFragrances: "Fragrances",
    filterSets: "Coffrets Découverte",
    notesLabel: "Pyramide Olfactive",
    setContentLabel: "Contenu du Coffret",
    detailOne: "Détail 1 :",
    detailTwo: "Détail 2 :",
    detailThree: "Détail 3 :",
    topNotes: "Tête :",
    heartNotes: "Cœur :",
    baseNotes: "Fond :",
    addToCart: "Ajouter au panier",
    addedToCart: "Ajouté",
    outOfStock: "Épuisé",
    sizeLabel: "Taille",
    bagTitle: "Votre Panier",
    bagEmpty: "Votre panier est vide",
    subtotal: "Sous-total",
    checkoutShipping: "Frais de livraison et taxes calculés au paiement.",
    checkoutBtn: "Passer la commande",
    newsletterTitle: "Lettre d'information",
    newsletterSubtitle: "Abonnez-vous pour rejoindre l'univers de MIRALL. Recevez nos actualités éditoriales et lancements exclusifs.",
    newsletterPlaceholder: "Adresse e-mail",
    newsletterBtn: "S'abonner",
    newsletterSuccess: "Merci de rejoindre notre communauté.",
    successTitle: "Commande Confirmée",
    successText: "Votre achat a été traité avec succès. Vous recevrez bientôt un e-mail de confirmation avec les détails de la livraison. Merci d'apporter le parfum des Baléares dans votre maison.",
    successBtn: "Retour à la boutique",
    menuFeminine: "FÉMININE",
    menuMasculine: "MASCULINE",
    menuStore: "BOUTIQUE",
    menuContact: "CONTACT",
    menuLang: "LANGUE",
    menuCurr: "DEVISE",
    menuGeneralInfo: "INFORMATIONS GÉNÉRALES",
    menuPrivacy: "POLITIQUE DE CONFIDENTIALITÉ",
    menuAbout: "NOTRE HISTOIRE",
    menuOurStory: "NOTRE HISTOIRE",
    footerOurStory: "NOTRE HISTOIRE",
    ourStoryPageTitle: "NOTRE HISTOIRE",
    ourStoryPageSubtitle: "Âme Baléare. Formulation d'Exception. Épure Moderne.",
    ourStoryBadge: "LA PHILOSOPHIE DE L'ATELIER",
    ourStoryOriginHeading: "Origine : La Dualité Baléare",
    ourStoryOriginP1: "Né sous la lumière éclatante et changeante de l'archipel des Baléares, MIRALL célèbre la rencontre entre nature brute et épure moderne. Notre histoire prend racine dans un lien intime avec les îles : une muse olfactive où les falaises calcaires plongent dans la Méditerranée azurée et la quiétude des pinèdes côtières se fond dans la chaleur des nuits insulaires.",
    ourStoryOriginP2: "Nous capturons cette dualité dans chaque création : la tension entre sérénité méditerranéenne et énergie nocturne, héritage botanique et esthétique contemporaine.",
    ourStoryCraftHeading: "L'Artisanat : Une Exigence de Matières",
    ourStoryCraftIntro: "Le véritable luxe réside dans le flacon. Nous refusons les compromis de la parfumerie industrielle pour privilégier une démarche artisanale où chaque ingrédient est sélectionné pour sa pureté et sa noblesse.",
    ourStoryCraftPoint1Title: "Formulations Haute Concentration",
    ourStoryCraftPoint1Text: "Formulé en Aigua de Perfum concentrée pour un sillage raffiné et une tenue remarquable tout au long de la journée.",
    ourStoryCraftPoint2Title: "Absolus Botaniques Durables",
    ourStoryCraftPoint2Text: "Agrumes distillés au soleil, genièvre côtier sauvage, résines précieuses et absolus rares récoltés dans le respect des écosystèmes.",
    ourStoryCraftPoint3Title: "Maturation Patiente en Petits Lots",
    ourStoryCraftPoint3Text: "Assemblé avec minutie et reposé en petits lots pour révéler l'harmonie des notes olfactives.",
    ourStoryQuote: "« Bien que nous puissions créer un coffret somptueux, préserver notre environnement est infiniment plus beau. »",
    ourStoryRestraintHeading: "Luxe Conscient : La Beauté de l'Épure",
    ourStoryRestraintIntro: "Dans une industrie où les sur-emballages sont jetés en quelques secondes, MIRALL fait le choix d'une radicale simplicité : supprimer totalement les boîtes secondaires pour concentrer tous nos efforts sur la formule et la durabilité.",
    ourStoryPillar1Title: "Verre Recyclé & Recyclable",
    ourStoryPillar1Text: "Flacons architecturaux réalisés avec une part élevée de verre recyclé post-consommation, pensés pour durer.",
    ourStoryPillar2Title: "Bouchon Recyclé et Marin",
    ourStoryPillar2Text: "Capots et boîtiers de fermeture sur mesure conçus exclusivement à partir de polymères certifiés recyclés post-consommation (PCR) et marins.",
    ourStoryPillar3Title: "Étiquettes Papier 100% Recyclé FSC",
    ourStoryPillar3Text: "Étiquettes en papier tactiles et minimalistes entièrement composées de pâte de bois recyclée certifiée FSC combinée à 100% de fibres post-consommation.",
    ourStoryExploreBtn: "DÉCOUVRIR LA COLLECTION",
    musicPrompt1: "Vous aimez la musique ?",
    musicPrompt2: "Appuyez sur play.",
    breadcrumbHome: "Accueil",
    breadcrumbFragrances: "Fragrances",
    pdpIntensity: "Intensité",
    pdpNotesHeading: "NOTES",
    pdpIngredientsHeading: "Ingrédients",
    pdpCustomerImpressionsHeading: "Impressions des Clients",
    pdpImpressionsShareBtn: "Partager une impression",
    pdpImpressionsCloseForm: "Fermer",
    pdpImpressionsEmpty: "Aucune impression pour le moment. Soyez le premier à partager votre ressenti.",
    pdpImpressionsLoading: "Chargement des impressions...",
    pdpImpressionsSingular: "impression",
    pdpImpressionsPlural: "impressions",
    pdpImpressionsVerified: "Achat confirmé",
    pdpImpressionsLongevity: "Tenue",
    pdpImpressionsSillage: "Sillage",
    pdpImpressionsFormRating: "Note",
    pdpImpressionsFormName: "Nom",
    pdpImpressionsFormEmail: "E-mail",
    pdpImpressionsFormEmailHint: "Privé — jamais publié",
    pdpImpressionsFormLocation: "Ville / Lieu (facultatif)",
    pdpImpressionsFormLocationPlaceholder: "ex. Paris",
    pdpImpressionsFormTitle: "Titre (facultatif)",
    pdpImpressionsFormLongevity: "Tenue (facultatif)",
    pdpImpressionsFormSillage: "Sillage (facultatif)",
    pdpImpressionsFormBody: "Votre impression",
    pdpImpressionsFormBodyPlaceholder: "Partagez son évolution sur la peau ou l'atmosphère qu'il évoque...",
    pdpImpressionsFormSubmit: "Envoyer l'impression",
    pdpImpressionsFormSubmitting: "Envoi...",
    pdpImpressionsFormSuccess: "Merci. Votre impression a bien été reçue et apparaîtra après modération.",
    pdpShowMore: "En savoir plus",
    pdpShowLess: "Réduire",
    pdpSeeAll: "Voir tous les ingrédients",
    pdpFormulaNote: "Une note sur nos formules : ces compositions sont vivantes et, à mesure que les normes de l'IFRA évoluent, nous adaptons nos recettes pour respecter la réglementation — ce qui signifie que la liste des ingrédients peut évoluer. Fiez-vous toujours à l'emballage, qui reflète la formule exacte contenue dans votre flacon.",
    pdpFreeShipping: "Livraison offerte dès 75 €*",
    pdpFreeShippingTooltip: "Livraison standard offerte pour toute commande supérieure à 75 €.",
    pdpSamplePerk: "Comprend 1 échantillon offert",
    setFiveByTwoBadge: "5 x 2ML Set",
    setCardTypeSize: "COFFRET DÉCOUVERTE \u00A0\u00A0\u00A0\u00A0\u00A0 5 × 2ML",
    sampleSelectionLabel: "Sélection d'échantillons",
    sampleSelectionSub: "Senteurs baléares sélectionnées",
    volumeSingle: "30ml",
    volumeDiscovery: "5 x 2ml",
    concentrationSingle: "Aigua de Perfum",
    concentrationDiscovery: "Sélection d'échantillons",
    feminineTitle: "Collection Féminine",
    feminineSubtitle: "Fleurs lumineuses, fruits réchauffés par le soleil et délicates brises baléares.",
    masculineTitle: "Collection Masculine",
    masculineSubtitle: "Bois profonds, embruns marins minéraux et résines côtières fumées.",
    collectionBadge: "CURATION D'ATELIER",
    discoverySetBadge: "Coffret Découverte",
    viewAllBtn: "Voir Toutes les Fragrances",
    tabBestSellers: "MEILLEURES VENTES",
    tabFeminine: "FÉMININE",
    tabMasculine: "MASCULINE",
    tabDiscoverySets: "COFFRETS DÉCOUVERTE",
    originLabel: "L'Origine",
    philosophyTitle: "Reflétant la lumière des Baléares",
    philosophyText: "Né sous la lumière lumineuse et changeante des îles Baléares, MIRALL existe pour saisir la fragile architecture de la mémoire et la traduire en émotion brute.",
    philosophyBody: "Inspiré par les criques ensoleillées de Majorque, la pierre sauvage de la Serra de Tramuntana et le rythme unique de la vie nocturne méditerranéenne, chaque parfum est méticuleusement façonné à la main à partir des matières les plus nobles. Toutes nos fragrances traduisent des instants éphémères en émotions durables, capturant des moments suspendus dans le temps.",
    viewCollectionBtn: "Découvrir la collection",
    storeEditorialBadge: "ATELIER & BOUTIQUE",
    storeMainHeading: "en Estilo",
    storeAnnouncement: "Nouvel espace boutique à l'automne 2026.",
    storeLocation: "Oceanside, Californie",
    storeReturnBtn: "RETOUR À LA COLLECTION",
    generalClientServicesBadge: "SERVICE CLIENT ET POLITIQUES",
    generalShippingTitle: "EXPÉDITION ET LIVRAISON",
    generalShippingSubtitle1: "Zones de Livraison et Adresses Physiques",
    generalShippingZoneIntro: "Les produits seront expédiés exclusivement à l'adresse (ou aux adresses) de livraison indiquée(s) lors du paiement, sous réserve que cette adresse soit située dans notre Zone de Livraison autorisée :",
    generalShippingZones: [
      "Les États-Unis Continentaux (les 48 États contigus et le District de Columbia)"
    ],
    generalShippingZoneNote: "En raison des consignes de sécurité des transporteurs et des réglementations régissant le transport terrestre de parfums à base d'alcool (matières dangereuses / biens de consommation), les commandes ne peuvent être livrées qu'à des adresses postales physiques situées aux États-Unis continentaux. Nous n'expédions pas vers l'Alaska, Hawaï, Porto Rico, les territoires américains, les destinations internationales, les boîtes postales (P.O. Boxes), les adresses militaires APO/FPO ou les transitaires. Toute adresse située hors de notre Zone de Livraison approuvée sera refusée lors du paiement.",
    generalShippingSubtitle2: "Frais de Livraison et Délais de Traitement",
    generalShippingCostLabel: "Livraison Offerte :",
    generalShippingCostText: "Nous proposons actuellement la livraison terrestre standard avec suivi offerte pour toutes les commandes livrées aux États-Unis continentaux.",
    generalShippingProcessingLabel: "Délais de Traitement et de Transit :",
    generalShippingProcessingText: "Les commandes sont généralement traitées sous 1 à 2 jours ouvrables. Le délai d'acheminement terrestre standard est estimé entre 2 et 7 jours ouvrables selon la région aux États-Unis continentaux. Nous ne proposons pas d'expédition express le jour même, de nuit ou de livraison le samedi.",
    generalShippingSignatureLabel: "Signature et Réception :",
    generalShippingSignatureText: "Une signature directe ou d'un adulte peut être requise lors de la livraison en fonction de la valeur de la commande et de la destination.",
    generalShippingTrackingLabel: "Suivi de Commande :",
    generalShippingTrackingText: "Dès l'expédition de votre commande, vous recevrez un e-mail de confirmation automatique contenant les détails de votre numéro de suivi.",
    generalShippingSubtitle3: "Anomalies de Livraison et Problèmes de Transit",
    generalShippingDiscrepanciesP1: "Toute réclamation pour défaut de livraison ou colis manquant doit être signalée au Service Client dans un délai de quinze (15) jours ouvrables à compter de la date de confirmation initiale de la commande.",
    generalShippingDiscrepanciesP2: "Veuillez inspecter votre colis dès réception. Si votre colis arrive endommagé ou détérioré, faites inscrire des réserves auprès du transporteur si possible et contactez-nous dans un délai de quarante-huit (48) heures avec des photos justifiant de l'état de l'emballage extérieur et du flacon hermétiquement scellé.",
    generalReturnsTitle: "RETOURS, ÉCHANGES ET REMBOURSEMENTS",
    generalReturnsSubtitle1: "Conditions Applicables aux Parfums",
    generalReturnsConditionsIntro: "Pour des raisons d'hygiène, de sécurité des consommateurs et de préservation de la délicate stabilité chimique des formules de haute parfumerie :",
    generalReturnsConditions: [
      "Les flacons de parfum et leurs emballages extérieurs doivent être rigoureusement intacts, non utilisés, non altérés et dans leur état d'origine parfait pour la revente.",
      "Si vous hésitez avant d'ouvrir un flacon grand format, nous vous encourageons à sélectionner un échantillon individuel ou un coffret découverte lors de votre commande afin d'essayer la fragrance sur votre peau avant de déballer et vaporiser le flacon.",
      "Tout flacon présentant des traces d'atomisation, de vaporisation, d'absence de blister ou de sceau d'inviolabilité, ou de manipulation sera formellement refusé et réexpédié à l'expéditeur.",
      "Les coffrets découverte d'échantillons, les fioles d'échantillons individuelles, les formulations sur mesure, les éditions d'archives et les flacons personnalisés sont des ventes fermes et non retournables."
    ],
    generalReturnsSubtitle2: "Procédure de Retour (Commandes Nationales US Uniquement)",
    generalReturnsProcessIntro: "Les flacons éligibles, non vaporisés et scellés peuvent être retournés pour remboursement ou échange standard sous quatorze (14) jours calendaires à compter de la date de livraison confirmée par le transporteur :",
    generalReturnsSteps: [
      {
        label: "Demande d'Autorisation :",
        text: "Contactez le Service Client dans les 14 jours suivant la livraison pour demander une Autorisation de Retour de Marchandise (RMA). Les retours spontanés envoyés sans accord préalable ne pourront être traités."
      },
      {
        label: "Frais d'Expédition de Retour :",
        text: "Les frais de retour incombent au client. Les parfums fins contenant de l'alcool et étant classés comme matières réglementées (biens de consommation) soumises aux normes de transport postal, le Service Client vous fournira une étiquette d'expédition terrestre autorisée, et le tarif forfaitaire de retour sera directement déduit du montant de votre remboursement."
      },
      {
        label: "Transporteurs Tiers :",
        text: "Si vous choisissez de réexpédier vos articles indépendamment sans utiliser notre étiquette terrestre homologuée, nous déclinons toute responsabilité pour les colis retardés, confisqués, endommagés ou perdus en transit, et une preuve de livraison par suivi terrestre sera exigée."
      },
      {
        label: "Limites de Traitement :",
        text: "Un seul (1) retour ou remplacement peut être effectué par article et par commande."
      }
    ],
    generalReturnsSubtitle3: "Remboursements",
    generalRefundsText: "Dès réception, inspection et vérification de l'état neuf et non vaporisé du flacon retourné, votre remboursement sera effectué sous sept (7) à dix (10) jours ouvrables sur votre moyen de paiement initial, déduction faite des frais de retour applicables.",
    generalOrderPoliciesTitle: "POLITIQUES DE COMMANDE ET MENTIONS LÉGALES",
    generalOrderSubtitle1: "Limites de Commande et de Quantité",
    generalOrderLimitText: "Afin de garantir un accès équitable et de préserver l'intégrité de nos éditions limitées produites en petites séries, nous nous réservons le droit, à notre seule discrétion, de limiter la quantité d'articles achetés par client, par foyer, par adresse IP ou par mode de paiement. Nous nous réservons le droit d'annuler ou de refuser toute commande soupçonnée d'arbitrage commercial, de revente non autorisée ou d'activité frauduleuse.",
    generalOrderSubtitle2: "Propriété Intellectuelle",
    generalIPText: "L'ensemble des marques, logos, éléments de marque, designs d'emballage, noms de fragrances exclusifs, photographies et textes figurant sur ce site sont la propriété exclusive de la marque et sont protégés par les lois américaines et internationales sur le droit d'auteur et les marques déposées. Toute reproduction, modification, diffusion ou exploitation commerciale non autorisée est strictement interdite.",
    generalProp65Title: "PROPOSITION 65 DE CALIFORNIE",
    generalProp65Subtitle1: "Extraits Botaniques Naturels & Information Réglementaire",
    generalProp65P1: "La Proposition 65 de Californie (Safe Drinking Water and Toxic Enforcement Act de 1986) impose aux entreprises proposant des produits en Californie d'informer les consommateurs d'une exposition potentielle à certaines substances d'origine naturelle ou synthétique répertoriées par l'État de Californie.",
    generalProp65P2: "Les formulations MIRALL sont élaborées conformément aux normes de sécurité de l'Association Internationale des Matières Premières pour la Parfumerie (IFRA) à partir d'absolus botaniques naturels, d'huiles d'agrumes pressées à froid et d'extraits de plantes aromatiques. Certaines huiles essentielles pures contiennent naturellement des traces de constituants végétaux (tels que le bêta-myrcène présent dans les agrumes et les herbes) figurant sur la liste de la Proposition 65 de Californie, bien qu'aucune substance de ce type ne soit ajoutée artificiellement.",
    generalProp65Subtitle2: "Avertissement à l'Attention des Résidents de Californie",
    generalProp65WarningLabel: "AVERTISSEMENT :",
    generalProp65WarningText: "Certains produits proposés sur ce site peuvent vous exposer à des traces de constituants botaniques d'origine naturelle (notamment le bêta-myrcène présent dans les huiles essentielles naturelles), reconnus par l'État de Californie comme pouvant causer le cancer, des anomalies congénitales ou d'autres troubles de la reproduction. Pour plus d'informations, consultez www.P65Warnings.ca.gov.",
    generalCard1Title: "EXPÉDITION & LIVRAISON",
    generalCard1Body: "Livraison express offerte par coursier dans toutes les îles Baléares (Majorque, Ibiza, Minorque, Formentera) et en Espagne continentale. Les commandes européennes et internationales sont expédiées dans des colis isothermes protecteurs sur mesure via DHL Express.",
    generalCard2Title: "SAVOIR-FAIRE D'ATELIER",
    generalCard2Body: "Chaque formulation MIRALL est méticuleusement conçue à la main à Majorque à partir d'essences végétales rares des Baléares, de bois caressés par le soleil méditerranéen et d'absolus naturels purs pour capturer des instants suspendus.",
    generalCard3Title: "AUTHENTICITÉ & CERTIFICATION DE LOT",
    generalCard3Body: "Tous les flacons sont numérotés à la main et certifiés dans notre atelier de Palma de Majorque. Chaque parfum est présenté scellé dans notre coffret tactile signature.",
    generalCard4Title: "SOIN & CONSERVATION",
    generalCard4Body: "Pour préserver la délicate structure des concentrés de parfum naturel, conservez les flacons à l'abri de la lumière directe du soleil et des écarts brusques de température.",
    contactHeading: "CONTACT",
    contactCard1Title: "CONSEIL & QUESTIONS CLIENTS",
    contactCard1Body: "Pour des consultations olfactives privées, demandes de distributeurs, commandes sur mesure ou toute question, nous sommes à votre disposition.",
    contactCard2Title: "ATELIER & BOUTIQUE PHYSIQUE",
    contactCard2Body: "MIRALL\nOceanside, CA\nEmplacement à confirmer",
    contactCard2Opening: "Ouverture de la boutique à l'automne 2026 — plus de détails à venir.",
    contactCard2Appt: "Les rendez-vous seront disponibles dès l'ouverture de l'atelier.",
    privacyBadge: "MENTIONS LÉGALES ET CONFIDENTIALITÉ",
    privacyLastUpdated: "Dernière mise à jour : Septembre 2026",
    privacyIntro1: "La présente Politique de Confidentialité décrit la manière dont MIRALL LLC (« nous », « notre » ou « nos ») collecte, utilise et divulgue vos informations personnelles lorsque vous visitez, utilisez nos services ou effectuez un achat sur mirallperfums.com (le « Site »).",
    privacyIntro2: "Aux fins des lois applicables sur la protection des données, notamment le Règlement Général sur la Protection des Données de l'UE (RGPD) et la loi britannique sur la protection des données, nous sommes le responsable du traitement de vos données personnelles.",
    privacySec1Title: "1. INFORMATIONS COLLECTÉES",
    privacySec1Intro: "Nous collectons les données nécessaires pour honorer vos commandes, assurer le service client, maintenir le bon fonctionnement du site et communiquer avec vous.",
    privacySec1Items: [
      {
        label: "Coordonnées & détails de commande :",
        text: "Lorsque vous passez commande ou nous contactez, nous recueillons vos nom, adresse de livraison, adresse de facturation, adresse e-mail, numéro de téléphone et historique des commandes."
      },
      {
        label: "Informations de paiement :",
        text: "Les paiements sont traités de manière sécurisée via nos passerelles partenaires (ex. : Shopify Payments, Stripe, PayPal, Apple Pay). Nous ne conservons ni n'avons accès à vos numéros complets de carte bancaire."
      },
      {
        label: "Communications :",
        text: "Enregistrements et contenu des échanges lorsque vous écrivez au service client ou transmettez une demande via notre formulaire."
      },
      {
        label: "Données techniques & d'utilisation :",
        text: "Lorsque vous naviguez sur notre Site, nous collectons automatiquement des données relatives à votre appareil et à vos interactions (adresse IP, type de navigateur, fuseau horaire, pages de référence, pages consultées et parcours de navigation via des cookies et journaux de serveur)."
      }
    ],
    privacySec2Title: "2. UTILISATION DE VOS INFORMATIONS",
    privacySec2Intro: "Nous traitons vos données personnelles dans le respect strict des bases légales établies :",
    privacySec2Items: [
      {
        label: "Exécution d'un contrat :",
        text: "Pour traiter les règlements, organiser l'expédition terrestre sécurisée des parfums contenant de l'alcool, émettre les confirmations de commande et fournir le suivi d'acheminement."
      },
      {
        label: "Intérêts légitimes :",
        text: "Pour assurer la sécurité du site, prévenir et détecter la fraude, analyser la fréquentation via des métriques globales et perfectionner nos créations olfactives, emballages et expérience numérique."
      },
      {
        label: "Consentement :",
        text: "Lorsque vous choisissez de recevoir nos lettres d'information, notes éditoriales ou annonces de lancements. Vous pouvez révoquer votre consentement à tout moment via le lien de désabonnement présent dans chaque e-mail."
      },
      {
        label: "Obligations légales :",
        text: "Pour la tenue de nos registres comptables et fiscaux, le respect des réglementations de protection des consommateurs et des normes de transport."
      }
    ],
    privacySec3Title: "3. PARTAGE DE VOS DONNÉES",
    privacySec3Intro: "Nous ne vendons, ne louons et ne commercialisons aucune donnée personnelle. Nous ne transmettons vos données qu'à des prestataires de confiance nécessaires à notre activité, soumis à des engagements stricts de confidentialité :",
    privacySec3Items: [
      {
        label: "Plateformes d'hébergement & e-commerce :",
        text: "Partenaires techniques assurant le fonctionnement de notre boutique en ligne et de nos bases de données."
      },
      {
        label: "Prestataires de paiement :",
        text: "Organismes financiers agréés garantissant des transactions bancaires chiffrées et sécurisées."
      },
      {
        label: "Transporteurs & logisticiens :",
        text: "Services postaux et coursiers terrestres (ex. : USPS, UPS, FedEx, DHL) nécessitant nom et adresse physique pour la livraison."
      },
      {
        label: "Outils d'analyse :",
        text: "Services d'analyse d'audience (tels que Google Analytics) utilisant des cookies agrégés pour mesurer la fréquentation."
      },
      {
        label: "Autorités judiciaires :",
        text: "En cas de réquisition légale, décision de justice ou obligation réglementaire visant à protéger nos droits ou lutter contre la fraude."
      }
    ],
    privacySec4Title: "4. COOKIES ET TECHNOLOGIES DE SUIVI",
    privacySec4Intro: "Notre Site a recours aux cookies HTTP, pixels et au stockage local pour conserver les articles dans votre panier, mémoriser vos préférences régionales et recueillir des statistiques anonymes de navigation.",
    privacySec4Items: [
      {
        label: "Gestion des cookies :",
        text: "La plupart des navigateurs vous permettent de paramétrer ou bloquer les cookies. Veuillez noter que le refus de cookies essentiels peut restreindre l'accès à certaines fonctionnalités ou au paiement."
      },
      {
        label: "Signaux « Do Not Track » :",
        text: "En l'absence de norme industrielle harmonisée pour les signaux « Do Not Track » (DNT), notre Site ne modifie pas sa collecte lors de la réception d'en-têtes DNT, sauf disposition contraire imposée par des contrôles globaux de confidentialité."
      }
    ],
    privacySec5Title: "5. TRANSFERTS INTERNATIONAUX",
    privacySec5P1: "Nos activités sont basées aux États-Unis. Si vous accédez à notre Site ou commandez depuis le Canada, le Mexique, le Royaume-Uni ou l'Espace Économique Européen (EEE), vos données sont transférées, stockées et traitées aux États-Unis.",
    privacySec5P2: "Pour tout transfert de données issues de l'EEE, du Royaume-Uni ou de Suisse, nous assurons un niveau de protection adéquat par des mécanismes homologués, notamment les clauses contractuelles types approuvées par la Commission européenne.",
    privacySec6Title: "6. CONSERVATION DES DONNÉES",
    privacySec6P: "Nous conservons vos données uniquement pendant la durée nécessaire aux finalités énoncées, notamment le traitement des commandes, le respect des obligations légales fiscales et comptables (généralement jusqu'à 7 ans pour les pièces financières) et le règlement d'éventuels litiges. Les demandes de retour et tickets de support sont purgés selon des calendriers opérationnels réguliers une fois clôturés.",
    privacySec7Title: "7. VOS DROITS EN MATIÈRE DE VIE PRIVÉE",
    privacySec7Intro: "Selon votre situation géographique, vous disposez de droits reconnus par la loi concernant vos données personnelles :",
    privacySec7SubATitle: "A. Résidents de l'Espace Économique Européen (EEE) et du Royaume-Uni",
    privacySec7SubAIntro: "En vertu du RGPD, vous disposez des droits suivants :",
    privacySec7SubABullets: [
      "Droit d'accès aux données personnelles que nous détenons à votre sujet.",
      "Droit de rectification des informations inexactes ou incomplètes.",
      "Droit à l'effacement (« Droit à l'oubli »), sous réserve des obligations légales de conservation.",
      "Droit à la limitation ou d'opposition au traitement de vos données.",
      "Droit à la portabilité : Obtenir une copie de vos données dans un format structuré et lisible par machine.",
      "Droit de réclamation : Vous avez le droit d'introduire une réclamation auprès de votre autorité de contrôle locale."
    ],
    privacySec7SubBTitle: "B. Résidents de Californie (CCPA / CPRA)",
    privacySec7SubBIntro: "En vertu du California Consumer Privacy Act modifié par le CPRA :",
    privacySec7SubBItems: [
      {
        label: "Droit d'accès et d'information :",
        text: "Vous pouvez demander la communication des catégories de données recueillies, des sources et des finalités commerciales."
      },
      {
        label: "Droit de suppression :",
        text: "Vous pouvez demander l'effacement de vos informations personnelles."
      },
      {
        label: "Droit de rectification :",
        text: "Vous pouvez demander la correction de données inexactes."
      },
      {
        label: "Non-discrimination :",
        text: "Nous ne refuserons aucun service, n'appliquerons pas de tarifs différents et n'altérerons pas la qualité de nos services pour avoir exercé vos droits."
      },
      {
        label: "Absence de vente ou partage :",
        text: "Nous ne vendons pas vos données contre rémunération financière et ne les partageons pas à des fins de publicité comportementale ciblée."
      }
    ],
    privacySec8Title: "8. CONFIDENTIALITÉ DES MINEURS",
    privacySec8P: "Notre Site ne s'adresse pas aux mineurs de moins de 16 ans. Nous ne collectons pas sciemment de données auprès d'enfants. Si nous constatons qu'un mineur de moins de 16 ans nous a transmis des informations sans accord parental vérifié, nous supprimerons immédiatement ces données.",
    privacySec9Title: "9. NOUS CONTACTER",
    privacySec9Intro: "Pour toute question relative à cette Politique de Confidentialité ou pour exercer vos droits, veuillez nous contacter :",
    privacyContactBrand: "MIRALL LLC",
    privacyContactEmail: "hola@mirallperfums.com",
    footerGeneral: "GÉNÉRAL",
    footerContact: "CONTACT",
    footerPrivacy: "CONFIDENTIALITÉ",
    footerAbout: "NOTRE HISTOIRE",
    footerCopyrightRights: "TOUS DROITS RÉSERVÉS.",
    footerCopyright: "2026 MIRALL LLC. TOUS DROITS RÉSERVÉS."
  }
};

export const PRODUCT_DESCRIPTIONS = {
  'mirall-prod-1': {
    ENG: "Dolç Fosc (DOHLSS FAWSK) is warmth turned to shadow. A dark sweetness that opens bright and citrus-lit, then folds inward — spice, smoke, and salt-kissed sugar settling deep into the skin. It feels like dusk falling over sun-baked earth: the last light still golden, but the air already cooling into something richer, quieter, and faintly indulgent. Sweet, but never soft — this is caramel with shadows in it.",
    CAT: "Dolç Fosc (DOHLSS FAWSK) és calidesa convertida en ombra. Una dolçor fosca que s'obre lluminosa i cítrica, i després es plega cap a l'interior: espècies, fum i sucre amb un toc salí que s'assenten a la pell. És com el capvespre caient sobre la terra banyada pel sol: l'última llum encara daurada, però l'aire refrescant en una essència més rica, silenciosa i indulgent. Dolç, però mai suau: caramel amb ombres.",
    ESP: "Dolç Fosc (DOHLSS FAWSK) es calidez convertida en sombra. Un dulzor oscuro que abre luminoso y cítrico, y luego se pliega hacia el interior: especias, humo y azúcar con un toque de sal que se asientan en la piel. Se siente como el atardecer cayendo sobre tierra horneada por el sol: la última luz aún dorada, pero el aire enfriándose en algo más rico, sereno e indulgente. Dulce, pero nunca suave: caramelo con sombras.",
    FRA: "Dolç Fosc (DOHLSS FAWSK) est une chaleur devenue ombre. Une douceur sombre qui s'ouvre lumineuse et hespéridée, puis se replie vers l'intérieur : épices, fumée et sucre caressé par le sel se déposant sur la peau. Une sensation de crépuscule sur une terre ensoleillée : la dernière lueur encore dorée, mais l'air se rafraîchissant en une essence plus riche, paisible et voluptueuse. Doux, mais jamais mièvre : un caramel aux reflets d'ombre."
  },
  'mirall-prod-2': {
    ENG: "Llevant (leh-VAHNT) is named for the easterly wind that sweeps across Mallorca's coast — and it moves the same way. Bright citrus opens like sun breaking over water, then gives way to something briny and vast: sea spray, wet stone, and moss clinging to shaded rock. Musk and amber settle underneath like warmth held in skin after a swim. It's the feeling of standing at the shoreline at the exact moment morning turns to midday — clean, expansive, alive.",
    CAT: "Llevant (leh-VAHNT) rep el nom del vent de l'est que recorre la costa de Mallorca, i es mou amb la mateixa força. Els cítrics lluminosos s'obren com el sol sobre l'aigua, donant pas a una immensitat salina: brisa marina, pedra humida i molsa arrelada a la roca ombrívola. El mesc i l'ambre s'assenten a sota com l'escalfor a la pell després d'un bany. La sensació de ser a la vora del mar en el moment exacte en què el matí es converteix en migdia: pur, expansiu, viu.",
    ESP: "Llevant (leh-VAHNT) lleva el nombre del viento del este que recorre la costa de Mallorca, y se mueve del mismo modo. Los cítricos luminosos abren como el sol sobre el agua, dando paso a una inmensidad salina: brisa marina, piedra húmeda y musgo aferrado a la roca en sombra. El almizcle y el ámbar reposan debajo como el calor en la piel tras nadar. La sensación de estar en la orilla en el momento exacto en que la mañana se hace mediodía: limpio, expansivo, vivo.",
    FRA: "Llevant (leh-VAHNT) porte le nom du vent d'est qui balaie la côte de Majorque, et se déploie avec la même grâce. Des agrumes éclatants s'ouvrent comme le soleil sur l'eau, cédant la place à une immensité iodée : embruns marins, pierre mouillée et mousse accrochée à la roche ombragée. Le musc et l'ambre se déposent comme la chaleur retenue sur la peau après la baignade. L'émotion d'être sur le rivage au moment précis où le matin devient midi : pur, vaste, vibrant."
  },
  'mirall-prod-3': {
    ENG: "Oratge (oh-RAH-juh) means the weather itself — the charged, shifting air before a storm breaks over the island. This is that pressure made scent: a metallic, electric brightness crackling at the top, then saffron bleeding in like a strange gold light through storm clouds. Dry woods and Moroccan orris root ground it, amber and musk holding the calm at the center of the disturbance. It doesn't feel stormy so much as it feels like standing outside during one — alert, charged, and strangely still.",
    CAT: "Oratge (oh-RAH-juh) és el temps mateix: l'aire carregat i canviant abans que la tempesta esclati sobre l'illa. És aquesta pressió transformada en aroma: una llum metàl·lica i elèctrica que espurneja al principi, amb un safrà que s'expandeix com una llum daurada entre núvols de tempesta. Les fustes seques i l'arrel d'orris del Marroc l'arrelen, mentre l'ambre i el mesc mantenen la calma al centre del fenomen. Una atmosfera alerta, elèctrica i serena.",
    ESP: "Oratge (oh-RAH-juh) es el clima mismo: el aire cargado y cambiante antes de que la tormenta estalle sobre la isla. Es esa tensión convertida en perfume: un brillo metálico y eléctrico que vibra en la salida, con azafrán desplegándose como una extraña luz dorada entre nubes de tormenta. Maderas secas y raíz de lirio de Marruecos lo asientan, mientras el ámbar y el almizcle guardan la calma en el centro. Alerta, cargado y serenamente inmóvil.",
    FRA: "Oratge (oh-RAH-juh) incarne le temps lui-même : l'air chargé et changeant avant que l'orage n'éclate sur l'île. Une tension devenue parfum : un éclat métallique et électrique pétillant en tête, puis le safran infusant comme une lumière dorée à travers les nuages sombres. Les bois secs et la racine d'iris du Maroc l'ancrent, l'ambre et le musc maintenant le calme au cœur de la tourmente. Une présence intense, vibrante et suspendue."
  },
  'mirall-prod-4': {
    ENG: "Caliu (kah-LEE-oo) captures raw Balearic heat — the charge in the air where sea breeze meets sun-scorched earth. It arrives cold: bitter grapefruit and crushed spearmint sparking against the skin. Then it deepens — aromatic lavender and fractured patchouli settling into a smoldering field of smoked cashmeran, mineral amber, and dark vanilla absolute. Bracing first, then radiant. It doesn't fade — it lingers as presence.",
    CAT: "Caliu (kah-LEE-oo) és calor balear pura: l'energia a l'aire on la brisa marina es troba amb la terra socarrada pel sol. Arriba fresca: aranja amarga i menta verda que bateguen a la pell. Després es fa profunda: espígol aromàtic i patxulí refinat que s'assenten en un mantell de caixmir fumat, ambre mineral i absolut de vainilla fosca. Vivificant al principi, després radiant. No s'esvaeix: perdura com una presència.",
    ESP: "Caliu (kah-LEE-oo) es calor balear puro: la energía en el aire donde la brisa marina se encuentra con la tierra abrasada por el sol. Abre fresco: pomelo amargo y hierbabuena vibrando en la piel. Luego se profundiza: lavanda aromática y pachulí refinado asentándose en un fondo de cachemira ahumada, ámbar mineral y absoluto de vainilla oscura. Vigorizante primero, luego radiante. Permanece como una presencia inolvidable.",
    FRA: "Caliu (kah-LEE-oo) incarne la chaleur baléare à l'état brut : l'intensité de l'air où la brise marine rencontre la terre brûlée par le soleil. Une fraîcheur saisissante en tête : pamplemousse amer et menthe verte crépitant sur la peau. Puis la profondeur s'installe : lavande aromatique et patchouli épuré reposant sur un lit de cachemire fumé, d'ambre minéral et d'absolu de vanille sombre. Vif d'abord, puis rayonnant. Une présence durable et magnétique."
  },
  'mirall-prod-5': {
    ENG: "Fum Negre (FOOM NEH-greh) means black smoke — and it opens like something just extinguished, still warm at the edges. Green notes flicker first, sharp and alive, before the fire settles into a deep, resinous hush: oud, palo santo, and sandalwood layering into something dark, sacred, and smoldering. This isn't smoke as destruction — it's smoke as ritual, the scent left behind after something has burned slow and been let go. Heavy, quiet, and strangely peaceful.",
    CAT: "Fum Negre (FOOM NEH-greh) s'obre com un caliu acabat d'apagar, encara tebi a les vores. Les notes verdes espurnegen primer, vives i nítides, abans que el foc s'endinsi en un silenci resinós i profund: oud, pal sant i sàndal entrellaçats en una essència fosca, sagrada i incandescent. No és fum com a destrucció, sinó com a ritual: l'aroma que resta quan alguna cosa ha cremat lentament i s'ha alliberat. Intens, serè i profundament pacífic.",
    ESP: "Fum Negre (FOOM NEH-greh) abre como algo recién apagado, aún tibio en los bordes. Las notas verdes parpadean primero, vivas y nítidas, antes de que el fuego se asiente en una calma resinosa y profunda: oud, palo santo y sándalo superponiéndose en una atmósfera oscura, sagrada y ardiente. No es humo como destrucción, sino como ritual: el aroma que queda tras una combustión lenta y liberadora. Denso, silencioso y pacífico.",
    FRA: "Fum Negre (FOOM NEH-greh) s'ouvre comme une braise tout juste éteinte, encore tiède. Des notes vertes vibrent d'abord, vives et nettes, avant que le feu ne s'apaise dans un silence résineux et profond : oud, palo santo et bois de santal composant une aura sombre, sacrée et incandescente. Une fumée rituelle, celle qui persiste après une combustion lente et apaisée. Intense, recueilli et profondément serein."
  },
  'mirall-prod-6': {
    ENG: "Núvol Dolç (NOO-vohl DOHLSS) means sweet cloud — soft, weightless, and lit from within. It opens bright and juicy, lemon and pear catching the light like fruit still warm from the sun, before peony and raspberry drift in, delicate and faintly blushed. Underneath, a creamy hush settles — lactones and vanillin folding everything into something soft-focus and gently sweet. Musk lingers last, close and quiet. It doesn't smell like dessert so much as it feels like one: pillowy, sunlit, and impossible not to smile at.",
    CAT: "Núvol Dolç (NOO-vohl DOHLSS) és un núvol vellutat, sense pes i il·luminat des de dins. S'obre brillant i sucosa, amb llimona i pera captant la llum com fruita tèbia collida del sol, abans que la peònia i el gerd s'hi incorporin, delicats i subtilment rosats. A sota, s'assenta una carícia cremosa de lactones i vainil·lina. El mesc perdura al final, íntim i assossegat. Més que una aroma dolça, és una sensació: etèria, assolellada i reconfortant.",
    ESP: "Núvol Dolç (NOO-vohl DOHLSS) es una nube dulce, ingrávida y luminosa. Abre brillante y jugosa, con limón y pera captando la luz como fruta tibia bajo el sol, antes de que la peonía y la frambuesa se unan, delicadas y sonrosadas. Por debajo, reposa una calma cremosa de lactonas y vainillina. El almizcle perdura al final, íntimo y sereno. Esponjosa, bañada de sol e irresistiblemente reconfortante.",
    FRA: "Núvol Dolç (NOO-vohl DOHLSS) est un nuage doux, aérien et lumineux de l'intérieur. Une ouverture vive et juteuse, où le citron et la poire captent la lumière comme des fruits gorgés de soleil, avant que la pivoine et la framboise ne s'épanouissent, délicates et rosées. En fond, une douceur crémeuse de lactones et de vanilline enveloppe l'ensemble. Le musc s'attarde, intime et paisible. Un voile velouté, solaire et radieux."
  },
  'mirall-prod-7': {
    ENG: "Vainilla Ombrívola (vy-NEE-lyuh ohm-BREE-voh-luh) means shadowed vanilla — sweetness with something darker moving underneath it. Dry cedarwood and dark vanilla open first, casting a warm, structured shade before Comoros ylang ylang and magnolia bloom through the heart — soft, heady, and luminous against the dim wood. White chocolate and musk settle deep and rich at the base, never sugary, more like dessert eaten in low light than in daytime sun. It's vanilla reimagined as something moody and grown-up: creamy, dim, and faintly seductive.",
    CAT: "Vainilla Ombrívola (vy-NEE-lyuh ohm-BREE-voh-luh) és una vainilla en penombra: dolçor amb un misteri més fosc que s'amaga a sota. El cedre sec i la vainilla fosca s'obren primer, projectant una ombra càlida i estructurada abans que l'ilang-ilang i la magnòlia floreixin al cor, suaus i embriagadors. La xocolata blanca i el mesc s'assenten profunds i sumptuosos a la base, mai ensucrats, com un dolç tastat a la penombra: una vainilla madura, vellutada i seductora.",
    ESP: "Vainilla Ombrívola (vy-NEE-lyuh ohm-BREE-voh-luh) es una vainilla en penumbra: dulzor con un matiz más oscuro y misterioso debajo. El cedro seco y la vainilla oscura abren primero, proyectando una sombra cálida y estructurada antes de que el ylang y la magnolia florezcan en el corazón, suaves y embriagadores. El chocolate blanco y el almizcle se asientan profundos y suntuosos en el fondo, nunca empalagosos, como un postre saboreado en la penumbra: una vainilla madura, cremosa y sutilmente seductora.",
    FRA: "Vainilla Ombrívola (vy-NEE-lyuh ohm-BREE-voh-luh) est une vanille ombragée : une douceur traversée d'un mystère plus sombre. Le cèdre sec et la vanille noire s'ouvrent d'abord, projetant une ombre chaude et structurée avant que l'ylang-ylang et le magnolia ne s'épanouissent au cœur, suaves et capiteux. Le chocolat blanc et le musc s'installent en fond, riches et profonds sans excès sucré, comme une douceur dégustée dans la pénombre : une vanille texturée, nocturne et sensuelle."
  },
  'mirall-prod-8': {
    ENG: "Cirera Fosca (see-REH-ruh FAWS-kuh) — the dark cherry — sweet, boozy, and edged with something a little wild. Candied sugar opens first, playful and nostalgic, before cherry liqueur deepens it into something richer and more intoxicating, like fruit steeped too long. Mochi and jasmine soften the edges, chewy-sweet and delicately floral, while sandalwood and moss pull everything back down to earth. It's dessert with an undertow — sweet at first glance, but darker and more layered the longer it lingers.",
    CAT: "Cirera Fosca (see-REH-ruh FAWS-kuh) — la cirera fosca: dolça, licorosa i amb un toc salvatge. El sucre gebrat s'obre primer, juganer i nostàlgic, abans que el licor de cirera ho transformi en una essència més rica i embriagadora. El mochi i el gessamí suavitzen els contorns amb una textura floral i delicada, mentre el sàndal i la molsa arrelen la composició. Dolç a primer cop d'ull, però amb capes més fosques i fascinants a mesura que perdura.",
    ESP: "Cirera Fosca (see-REH-ruh FAWS-kuh) — la cereza oscura: dulce, licorosa y con un matiz salvaje. El azúcar escarchado abre primero, nostálgico y audaz, antes de que el licor de cereza lo transforme en algo más denso e embriagador. El mochi y el jazmín suavizan los bordes con un encanto floral, mientras el sándalo y el musgo asientan la composición en la tierra. Dulce al primer instante, pero profundo y complejo con el paso de las horas.",
    FRA: "Cirera Fosca (see-REH-ruh FAWS-kuh) — la cerise noire : suave, liquoreuse et teintée d'une touche sauvage. Le sucre cristallisé s'ouvre d'abord, espiègle et nostalgique, avant que la liqueur de cerise ne s'épaississe en un accord enivrant. Le mochi et le jasmin adoucissent les contours d'une caresse florale, tandis que le santal et la mousse ramènent l'ensemble à la terre. Doux au premier abord, mais envoûtant et ténébreux au fil du temps."
  },
  'mirall-prod-9': {
    ENG: "Caló (kah-LOH) is a hidden cove — a small, secret inlet where the water goes still and the light turns soft. Red mandarin and aldehydes open bright, almost sparkling, like sun hitting water at the entrance of the cove. Orris and orange flower settle it into something powdery and warm, tucked away from the wind. Vetiver and white musk hold the base steady — dry, quiet, and rooted. It feels like slipping somewhere private: bright at the edges, calm at the center.",
    CAT: "Caló (kah-LOH) és una cala amagada: un racó secret on l'aigua s'atura i la llum es torna serena. La mandarina vermella i els aldehids s'obren lluminosos, com el sol sobre l'aigua a l'entrada de la cala. L'orris i la flor de taronger la condueixen cap a una textura empolvorada i càlida, protegida del vent. El vetiver i el mesc blanc mantenen la base ferma: seca, silenciosa i autèntica. Lluminosa a les vores, assossegada al centre.",
    ESP: "Caló (kah-LOH) es una cala escondida: un rincón secreto donde el agua se calma y la luz se suaviza. La mandarina roja y los aldehídos abren chispeantes, como el sol incidiendo en el agua a la entrada de la cala. El lirio y el azahar la envuelven en una calidez empolvada al abrigo del viento. El vetiver y el almizcle blanco sostienen la base: seca, silenciosa y arraigada. Luminosa en los bordes, en calma en el centro.",
    FRA: "Caló (kah-LOH) est une crique secrète : un havre intime où l'eau s'apaise et la lumière s'adoucit. La mandarine rouge et les aldéhydes s'ouvrent éclatants, comme le soleil frappant l'eau à l'entrée de la crique. L'iris et la fleur d'oranger l'enveloppent d'une douceur poudrée et chaude, à l'abri du vent. Le vétiver et le musc blanc ancrent le fond : sec, paisible et racé. Lumineux aux contours, serein au centre."
  },
  'mirall-prod-10': {
    ENG: "Flor de Nit (FLOR duh NEET) — the night flower — the moment a garden opens up after dark, when white petals seem to glow brighter than they did in daylight. It starts with freshly cut green notes and heady, narcotic tuberose — and that tuberose lingers throughout the entire composition, weaving through apricot's soft ripeness and luminous magnolia before settling into crème and skin-close musk until morning. It's a flower that only fully blooms once no one's watching.",
    CAT: "Flor de Nit (FLOR duh NEET) — la flor de nit: el moment en què el jardí desperta en la foscor, quan els pètals blancs semblen brillar més que a plena llum del dia. Comença amb notes verdes de tiges fresques i un nard intens i narcòtic que perdura al llarg de tota la composició, entrellaçant-se amb la maduresa suau de l'albercoc i la magnòlia abans de fondre's en crema i mesc a flor de pell fins a l'alba.",
    ESP: "Flor de Nit (FLOR duh NEET) — la flor de noche: el instante en que el jardín despierta en la oscuridad, cuando los pétalos blancos parecen brillar con más fuerza que a la luz del día. Comienza con notas verdes de tallos frescos y un nardo suntuoso y narcótico que perdura a lo largo de toda la composición, entrelazándose con la suavidad del albaricoque y la magnolia antes de fundirse en crema y almizcle sobre la piel hasta el amanecer.",
    FRA: "Flor de Nit (FLOR duh NEET) — la fleur de nuit : cet instant où le jardin s'éveille dans l'obscurité, quand les pétales blancs semblent irradier plus qu'en plein jour. Elle s'ouvre sur des notes vertes de tiges fraîchement coupées et une tubéreuse capiteuse qui persiste tout au long de la composition, s'entrelacant à la douceur de l'abricot et du magnolia avant de se fondre dans la crème et le musc jusqu'à l'aube."
  },
  'mirall-prod-11': {
    ENG: "Suau (soo-OW) — the Balearic Catalan word for soft, tender, and smooth. Inspired by the gentle warmth of Mediterranean dusk, salt-warmed skin, and late-blooming island flora, this curation explores the intimate, luminous side of the collection. A tactile wardrobe of delicate woods, creamy vanillas, and narcotic white petals—composed for effortless wear and quiet confidence.",
    CAT: "Suau (soo-OW) — la paraula balear per a allò suau, tendre i vellutat. Inspirada en la càlida carícia del capvespre mediterrani, la pell besada pel sol i la sal, i la flora tardana de l'illa, aquesta curació explora la faceta íntima i lluminosa de la col·lecció. Un guardaroba tàctil de fustes delicades, vainilles cremoses i pètals blancs narcòtics, creat per portar sense esforç i amb serenor.",
    ESP: "Suau (soo-OW) — la palabra balear para lo suave, tierno y terso. Inspirada en la suave calidez del atardecer mediterráneo, la piel salada y tibia, y la flora tardía de la isla, esta curaduría explora la faceta íntima y luminosa de la colección. Un guardarropa táctil de maderas delicadas, vainillas cremosas y pétalos blancos narcóticos, compuesto para llevar sin esfuerzo y con serena confianza.",
    FRA: "Suau (soo-OW) — le mot baléare pour doux, tendre et soyeux. Inspirée par la douce tiédeur du crépuscule méditerranéen, la peau chauffée par le sel et la flore insulaire tardive, cette sélection explore la dimension intime et lumineuse de la collection. Une garde-robe tactile de bois délicats, de vanilles onctueuses et de pétales blancs narcotiques, conçue pour une élégance naturelle et une assurance discrète."
  },
  'mirall-prod-12': {
    ENG: "Aspre (AHS-pruh) — the Balearic Catalan term for rugged, dry, and raw. Built around the untamed terrain of rocky coastal cliffs, wild Garrigue scrubland, and sun-baked timber beaten by sea spray. This collection leans deep, structured, and resinous—balancing crisp salinity with bitter citrus, earthy aromatics, and dark mineral depth.",
    CAT: "Aspre (AHS-pruh) — el terme balear per a allò abrupte, sec i pur. Arrelat en el paisatge indòmit dels penya-segats costaners, la garriga salvatge i les fustes escalfades pel sol i batudes per l'escuma de mar. Aquesta col·lecció és profunda, estructurada i resinosa: equilibra una salinitat viva amb cítrics amargs, aromes terroses i una fosca profunditat mineral.",
    ESP: "Aspre (AHS-pruh) — el término balear para lo agreste, seco y puro. Nacido del paisaje indómito de los acantilados costeros, la garriga silvestre y la madera tostada por el sol y batida por la brisa marina. Esta colección es profunda, estructurada y resinosa: equilibra una salinidad viva con cítricos amargos, aromáticas terrosas y una oscura profundidad mineral.",
    FRA: "Aspre (AHS-pruh) — le terme baléare pour ce qui est brut, sec et sauvage. Forgé dans le relief indompté des falaises côtières, la garrigue sauvage et le bois chauffé à blanc par le soleil et les embruns. Cette collection se révèle profonde, structurée et résineuse : un équilibre entre salinité vive, agrumes amers, aromates terreux et une sombre profondeur minérale."
  }
};

export const DISCOVERY_SET_DETAILS = {
  'mirall-prod-11': {
    selectionCode: 'SELECTION 06 – 10',
    tagline: {
      ENG: 'Sensual, Radiant & Soft Florals',
      CAT: 'Sensual, radiant i florals suaus',
      ESP: 'Sensual, radiante y florales suaves',
      FRA: 'Sensuel, radieux et floraux doux'
    },
    selectionItems: [
      {
        productId: 'mirall-prod-6',
        num: '06',
        name: 'NÚVOL DOLÇ',
        inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, BENZYL SALICYLATE, HYDROXYCITRONELLAL, ALPHA-ISOMETHYL IONONE, CITRAL, GERANIOL, CITRONELLOL, COUMARIN, FARNESOL, BENZYL ALCOHOL, BENZYL BENZOATE.'
      },
      {
        productId: 'mirall-prod-7',
        num: '07',
        name: 'VAINILLA OMBRÍVOLA',
        inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, COUMARIN, LINALOOL, LIMONENE, BENZYL BENZOATE, GERANIOL, CITRONELLOL, BENZYL SALICYLATE, FARNESOL, CITRAL, EUGENOL, BENZYL ALCOHOL, ISOEUGENOL.'
      },
      {
        productId: 'mirall-prod-8',
        num: '08',
        name: 'CIRERA FOSCA',
        inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, VANILLIN, COUMARIN, LIMONENE, LINALOOL, BENZYL BENZOATE, CINNAMAL, EUGENOL, ANISYL ALCOHOL, EVERNIA PRUNASTRI (OAKMOSS) EXTRACT, EVERNIA FURFURACEA (TREEMOSS) EXTRACT, BENZYL CINNAMATE, GERANIOL, CITRAL, FARNESOL, BENZYL ALCOHOL, ISOEUGENOL, CINNAMYL ALCOHOL.'
      },
      {
        productId: 'mirall-prod-9',
        num: '09',
        name: 'CALÓ',
        inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, ALPHA-ISOMETHYL IONONE, COUMARIN, GERANIOL, CITRONELLOL, CITRAL, ISOEUGENOL, FARNESOL, BENZYL ALCOHOL, BENZYL BENZOATE.'
      },
      {
        productId: 'mirall-prod-10',
        num: '10',
        name: 'FLOR DE NIT',
        inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, BENZYL SALICYLATE, LINALOOL, LIMONENE, BENZYL BENZOATE, GERANIOL, ANISYL ALCOHOL, FARNESOL, CITRONELLOL, ISOEUGENOL, BENZYL ALCOHOL, CITRAL, EUGENOL.'
      }
    ],
    selection: [
      'Nº 06 · NÚVOL DOLÇ · lemon · pear · peony · raspberry · creme · musk',
      'Nº 07 · VAINILLA OMBRÍVOLA · cedarwood · vanilla · ylang ylang · magnolia · white chocolate · musk',
      'Nº 08 · CIRERA FOSCA · candy · cherry liqueur · mochi · jasmine · sandalwood · moss',
      'Nº 09 · CALÓ · mandarin · aldehydes · orris · orange flower · musk · vetiver',
      'Nº 10 · FLOR DE NIT · green notes · apricot · tuberose · magnolia · creme · musk'
    ],
    details: {
      ENG: 'Five 2ml spray vials presented in a minimal MIRALL branded box. Includes a $20 redeemable credit toward your first full-size 30ml bottle.',
      CAT: 'Cinc vials vaporitzadors de 2 ml presentats en una capsa minimalista amb la marca MIRALL. Inclou un crèdit bescanviable de $20 pel vostre primer flascó de 30 ml.',
      ESP: 'Cinco viales vaporizadores de 2 ml presentados en un estuche minimalista con la marca MIRALL. Incluye un crédito canjeable de $20 por su primer frasco de 30 ml.',
      FRA: 'Cinq vaporisateurs de 2 ml présentés dans un coffret épuré griffé MIRALL. Comprend un crédit échangeable de 20 $ sur votre premier flacon de 30 ml.'
    }
  },
  'mirall-prod-12': {
    selectionCode: 'SELECTION 01 – 05',
    tagline: {
      ENG: 'Mineral, Woody & Rugged Aromatics',
      CAT: 'Aromes minerals, afustades i aspres',
      ESP: 'Aromas minerales, amaderados y agrestes',
      FRA: 'Aromes minéraux, boisés et sauvages'
    },
    selectionItems: [
      {
        productId: 'mirall-prod-1',
        num: '01',
        name: 'DOLÇ FOSC',
        inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, CINNAMAL, EUGENOL, CITRAL, GERANIOL, FARNESOL.'
      },
      {
        productId: 'mirall-prod-2',
        num: '02',
        name: 'LLEVANT',
        inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, CITRAL, GERANIOL, CITRONELLOL, FARNESOL.'
      },
      {
        productId: 'mirall-prod-3',
        num: '03',
        name: 'ORATGE',
        inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, EUGENOL, CITRAL, GERANIOL, CITRONELLOL, ISOEUGENOL, BENZYL BENZOATE.'
      },
      {
        productId: 'mirall-prod-4',
        num: '04',
        name: 'CALIU',
        inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, CITRONELLOL, GERANIOL, COUMARIN, CITRAL, BENZYL ALCOHOL, FARNESOL, EUGENOL.'
      },
      {
        productId: 'mirall-prod-5',
        num: '05',
        name: 'FUM NEGRE',
        inciIngredients: 'ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, COUMARIN, ALPHA-ISOMETHYL IONONE, AMYL CINNAMAL, BENZYL ALCOHOL, EUGENOL, FARNESOL, GERANIOL, CITRAL, ISOEUGENOL.'
      }
    ],
    selection: [
      'Nº 01 · DOLÇ FOSC · lime · neroli · cardamom · cinnamon · amberwood · caramel',
      'Nº 02 · LLEVANT · bergamot · mandarin · ocean waves · musk · amber · moss',
      'Nº 03 · ORATGE · saffron · aldehydes · orris · dry woods · amber · musk',
      'Nº 04 · CALIU · spearmint · grapefruit · patchouli · lavender · white musk · ambrofix',
      'Nº 05 · FUM NEGRE · green notes · ambrofix · oud · sandalwood · palo santo · amyris'
    ],
    details: {
      ENG: 'Five 2ml spray vials presented in a minimal MIRALL branded box. Includes a $20 redeemable credit toward your first full-size 30ml bottle.',
      CAT: 'Cinc vials vaporitzadors de 2 ml presentats en una capsa minimalista amb la marca MIRALL. Inclou un crèdit bescanviable de $20 pel vostre primer flascó de 30 ml.',
      ESP: 'Cinco viales vaporizadores de 2 ml presentados en un estuche minimalista con la marca MIRALL. Incluye un crédito canjeable de $20 por su primer frasco de 30 ml.',
      FRA: 'Cinq vaporisateurs de 2 ml présentés dans un coffret épuré griffé MIRALL. Comprend un crédit échangeable de 20 $ sur votre premier flacon de 30 ml.'
    }
  }
};

export const PRODUCT_NOTES_I18N = {
  'mirall-prod-1': {
    ENG: { top: 'lime · neroli', heart: 'cardamom · cinnamon', base: 'amberwood · caramel', lines: ['lime · neroli · cardamom', 'cinnamon · amberwood · caramel'] },
    CAT: { top: 'llima · neroli', heart: 'cardamom · canyella', base: 'fusta d\'ambre · caramel', lines: ['llima · neroli · cardamom', 'canyella · fusta d\'ambre · caramel'] },
    ESP: { top: 'lima · neroli', heart: 'cardamomo · canela', base: 'madera de ámbar · caramelo', lines: ['lima · neroli · cardamomo', 'canela · madera de ámbar · caramelo'] },
    FRA: { top: 'citron vert · néroli', heart: 'cardamome · cannelle', base: 'bois d\'ambre · caramel', lines: ['citron vert · néroli · cardamome', 'cannelle · bois d\'ambre · caramel'] }
  },
  'mirall-prod-2': {
    ENG: { top: 'bergamot · mandarin', heart: 'ocean waves · musk', base: 'amber · moss', lines: ['bergamot · mandarin · ocean waves', 'musk · amber · moss'] },
    CAT: { top: 'bergamota · mandarina', heart: 'ones del mar · mesc', base: 'ambre · molsa', lines: ['bergamota · mandarina · ones del mar', 'mesc · ambre · molsa'] },
    ESP: { top: 'bergamota · mandarina', heart: 'olas del mar · almizcle', base: 'ámbar · musgo', lines: ['bergamota · mandarina · olas del mar', 'almizcle · ámbar · musgo'] },
    FRA: { top: 'bergamote · mandarine', heart: 'embruns marins · musc', base: 'ambre · mousse', lines: ['bergamote · mandarine · embruns marins', 'musc · ambre · mousse'] }
  },
  'mirall-prod-3': {
    ENG: { top: 'saffron · aldehydes', heart: 'orris · dry woods', base: 'amber · musk', lines: ['saffron · aldehydes · orris', 'dry woods · amber · musk'] },
    CAT: { top: 'safrà · aldehids', heart: 'orris · fustes seques', base: 'ambre · mesc', lines: ['safrà · aldehids · orris', 'fustes seques · ambre · mesc'] },
    ESP: { top: 'azafrán · aldehídos', heart: 'orris · maderas secas', base: 'ámbar · almizcle', lines: ['azafrán · aldehídos · orris', 'maderas secas · ámbar · almizcle'] },
    FRA: { top: 'safran · aldéhydes', heart: 'iris · bois secs', base: 'ambre · musc', lines: ['safran · aldéhydes · iris', 'bois secs · ambre · musc'] }
  },
  'mirall-prod-4': {
    ENG: { top: 'spearmint · grapefruit', heart: 'patchouli · lavender', base: 'white musk · ambrofix', lines: ['spearmint · grapefruit · patchouli', 'lavender · white musk · ambrofix'] },
    CAT: { top: 'menta verda · aranja', heart: 'patxulí · espígol', base: 'mesc blanc · ambrofix', lines: ['menta verda · aranja · patxulí', 'espígol · mesc blanc · ambrofix'] },
    ESP: { top: 'hierbabuena · pomelo', heart: 'pachulí · lavanda', base: 'almizcle blanco · ambrofix', lines: ['hierbabuena · pomelo · pachulí', 'lavanda · almizcle blanco · ambrofix'] },
    FRA: { top: 'menthe verte · pamplemousse', heart: 'patchouli · lavande', base: 'musc blanc · ambrofix', lines: ['menthe verte · pamplemousse · patchouli', 'lavande · musc blanc · ambrofix'] }
  },
  'mirall-prod-5': {
    ENG: { top: 'green notes · ambrofix', heart: 'oud · sandalwood', base: 'palo santo · amyris', lines: ['green notes · ambrofix · oud', 'sandalwood · palo santo · amyris'] },
    CAT: { top: 'notes verdes · ambrofix', heart: 'oud · sàndal', base: 'pal sant · amiris', lines: ['notes verdes · ambrofix · oud', 'sàndal · pal sant · amiris'] },
    ESP: { top: 'notas verdes · ambrofix', heart: 'oud · sándalo', base: 'palo santo · amiris', lines: ['notas verdes · ambrofix · oud', 'sándalo · palo santo · amiris'] },
    FRA: { top: 'notes vertes · ambrofix', heart: 'oud · santal', base: 'palo santo · amyris', lines: ['notes vertes · ambrofix · oud', 'santal · palo santo · amyris'] }
  },
  'mirall-prod-6': {
    ENG: { top: 'lemon · pear', heart: 'peony · raspberry', base: 'creme · musk', lines: ['lemon · pear · peony', 'raspberry · creme · musk'] },
    CAT: { top: 'llimona · pera', heart: 'peònia · gerd', base: 'crema · mesc', lines: ['llimona · pera · peònia', 'gerd · crema · mesc'] },
    ESP: { top: 'limón · pera', heart: 'peonía · frambuesa', base: 'crema · almizcle', lines: ['limón · pera · peonía', 'frambuesa · crema · almizcle'] },
    FRA: { top: 'citron · poire', heart: 'pivoine · framboise', base: 'crème · musc', lines: ['citron · poire · pivoine', 'framboise · crème · musc'] }
  },
  'mirall-prod-7': {
    ENG: { top: 'cedarwood · vanilla', heart: 'ylang ylang · magnolia', base: 'white chocolate · musk', lines: ['cedarwood · vanilla · ylang ylang', 'magnolia · white chocolate · musk'] },
    CAT: { top: 'cedre · vainilla', heart: 'ilang-ilang · magnòlia', base: 'xocolata blanca · mesc', lines: ['cedre · vainilla · ilang-ilang', 'magnòlia · xocolata blanca · mesc'] },
    ESP: { top: 'cedro · vainilla', heart: 'ylang ylang · magnolia', base: 'chocolate blanco · almizcle', lines: ['cedro · vainilla · ylang ylang', 'magnolia · chocolate blanco · almizcle'] },
    FRA: { top: 'cèdre · vanille', heart: 'ylang-ylang · magnolia', base: 'chocolat blanc · musc', lines: ['cèdre · vanille · ylang-ylang', 'magnolia · chocolat blanc · musc'] }
  },
  'mirall-prod-8': {
    ENG: { top: 'candy · cherry liqueur', heart: 'mochi · jasmine', base: 'sandalwood · moss', lines: ['candy · cherry liqueur · mochi', 'jasmine · sandalwood · moss'] },
    CAT: { top: 'caramel · licor de cirera', heart: 'motxi · gessamí', base: 'sàndal · molsa', lines: ['caramel · licor de cirera · motxi', 'gessamí · sàndal · molsa'] },
    ESP: { top: 'caramelo · licor de cereza', heart: 'mochi · jazmín', base: 'sándalo · musgo', lines: ['caramelo · licor de cereza · mochi', 'jazmín · sándalo · musgo'] },
    FRA: { top: 'friandise · liqueur de cerise', heart: 'mochi · jasmin', base: 'santal · mousse', lines: ['friandise · liqueur de cerise · mochi', 'jasmin · santal · mousse'] }
  },
  'mirall-prod-9': {
    ENG: { top: 'mandarin · aldehydes', heart: 'orris · orange flower', base: 'musk · vetiver', lines: ['mandarin · aldehydes · orris', 'orange flower · musk · vetiver'] },
    CAT: { top: 'mandarina · aldehids', heart: 'orris · flor de taronger', base: 'mesc · vetiver', lines: ['mandarina · aldehids · orris', 'flor de taronger · mesc · vetiver'] },
    ESP: { top: 'mandarina · aldehídos', heart: 'orris · flor de azahar', base: 'almizcle · vetiver', lines: ['mandarina · aldehídos · orris', 'flor de azahar · almizcle · vetiver'] },
    FRA: { top: 'mandarine · aldéhydes', heart: 'iris · fleur d\'oranger', base: 'musk · vétiver', lines: ['mandarine · aldéhydes · iris', 'fleur d\'oranger · musk · vétiver'] }
  },
  'mirall-prod-10': {
    ENG: { top: 'green notes · apricot', heart: 'tuberose · magnolia', base: 'creme · musk', lines: ['green notes · apricot · tuberose', 'magnolia · creme · musk'] },
    CAT: { top: 'notes verdes · albercoc', heart: 'nard · magnòlia', base: 'crema · mesc', lines: ['notes verdes · albercoc · nard', 'magnòlia · crema · mesc'] },
    ESP: { top: 'notas verdes · albaricoque', heart: 'nardo · magnolia', base: 'crema · almizcle', lines: ['notas verdes · albaricoque · nardo', 'magnolia · crema · almizcle'] },
    FRA: { top: 'notes vertes · abricot', heart: 'tubéreuse · magnolia', base: 'crème · musc', lines: ['notes vertes · abricot · tubéreuse', 'magnolia · crème · musc'] }
  },
  'mirall-prod-11': {
    ENG: { top: 'Includes: No 6 - Núvol Dolç (2ml)', heart: 'Includes: No 7 (2ml), No 8 (2ml), No 9 (2ml)', base: 'Includes: No 10 - Flor de Nit (2ml)', lines: ['SAMPLES OF No 06–10'] },
    CAT: { top: 'Inclou: No 6 - Núvol Dolç (2ml)', heart: 'Inclou: No 7 (2ml), No 8 (2ml), No 9 (2ml)', base: 'Inclou: No 10 - Flor de Nit (2ml)', lines: ['MOSTRES DE No 06–10'] },
    ESP: { top: 'Incluye: No 6 - Núvol Dolç (2ml)', heart: 'Incluye: No 7 (2ml), No 8 (2ml), No 9 (2ml)', base: 'Incluye: No 10 - Flor de Nit (2ml)', lines: ['MUESTRAS DE No 06–10'] },
    FRA: { top: 'Comprend : No 6 - Núvol Dolç (2ml)', heart: 'Comprend : No 7 (2ml), No 8 (2ml), No 9 (2ml)', base: 'Comprend : No 10 - Flor de Nit (2ml)', lines: ['ÉCHANTILLONS DE No 06–10'] }
  },
  'mirall-prod-12': {
    ENG: { top: 'Includes: No 1 (2ml), No 2 (2ml)', heart: 'Includes: No 3 (2ml), No 4 (2ml)', base: 'Includes: No 5 (2ml)', lines: ['SAMPLES OF No 01-05'] },
    CAT: { top: 'Inclou: No 1 (2ml), No 2 (2ml)', heart: 'Inclou: No 3 (2ml), No 4 (2ml)', base: 'Inclou: No 5 (2ml)', lines: ['MOSTRES DE No 01-05'] },
    ESP: { top: 'Incluye: No 1 (2ml), No 2 (2ml)', heart: 'Incluye: No 3 (2ml), No 4 (2ml)', base: 'Incluye: No 5 (2ml)', lines: ['MUESTRAS DE No 01-05'] },
    FRA: { top: 'Comprend : No 1 (2ml), No 2 (2ml)', heart: 'Comprend : No 3 (2ml), No 4 (2ml)', base: 'Comprend : No 5 (2ml)', lines: ['ÉCHANTILLONS DE No 01-05'] }
  }
};

export const COMPOSITION_HIGHLIGHTS_I18N = {
  'mirall-prod-1': {
    ENG: [
      { id: 'persianLime', title: 'Persian Lime', desc: 'A sharp, green-gold spark. Persian Lime cuts in first with bright, slightly bitter citrus zest, waking the skin before anything else has a chance to settle — brief, radiant, and gone almost as soon as it arrives, like sun breaking through for a single bright moment.' },
      { id: 'neroli', title: 'Tunisian Neroli', desc: 'Soft with a whisper of green bitterness underneath. Tunisian Neroli brings a luminous floral warmth that keeps the opening from feeling purely sharp, rounding the citrus into something gentler — sunlight filtered through leaves rather than the full, unshaded glare of midday heat.' },
      { id: 'cardamom', title: 'Cardamom', desc: 'Warm, peppery, and faintly resinous. Cardamom threads spice through the heart of the composition without ever turning sharp, adding a slow-building heat that feels more like a simmer than a strike — the scent equivalent of something cooking low and slow in the background.' },
      { id: 'ceylonCinnamon', title: 'Ceylon Cinnamon', desc: 'Rich, dry, and gently smoldering. This is cinnamon without the candy sweetness — closer to bark than powder, bringing a warm, spiced depth that darkens the composition and pulls it away from anything too playful, grounding it in something more serious and smoked.' },
      { id: 'amberwoodF', title: 'Amberwood F', desc: 'Woody warmth with a glow at its center. Amberwood F bridges the spice and the sweetness, giving the dry-down a smooth, resinous backbone — not quite amber, not quite wood, but something in between that feels sun-warmed, weathered, and quietly substantial.' },
      { id: 'saltedCaramel', title: 'Salted Caramel (Ethyl Maltol & Vanillin)', desc: 'Sugar with an edge. Ethyl Maltol brings the rich, spun-caramel sweetness, while Vanillin deepens it into something creamier and more addictive — together forming a dark, slightly savory sweetness that feels less like dessert and more like an afterglow: warm, indulgent, and impossible to look away from.' }
    ],
    CAT: [
      { id: 'persianLime', title: 'Llima Persa', desc: 'Una espurna nítida d\'or verd. La llima persa irromp primer amb una ratlladura cítrica brillant i lleugerament amarga, despertant la pell abans que res més tingui temps d\'assentar-se: breu, radiant i fugaç, com el sol travessant els núvols durant un instant esplendorós.' },
      { id: 'neroli', title: 'Neroli de Tunísia', desc: 'Suau amb un murmuri d\'amargor verda a sota. El neroli de Tunísia aporta una calidesa floral lluminosa que evita que la sortida sigui purament punxant, arrodonint els cítrics en una carícia més delicada: la llum del sol filtrada entre fulles en lloc de la cruesa del migdia.' },
      { id: 'cardamom', title: 'Cardamom', desc: 'Càlid, pebrat i subtilment resinós. El cardamom entrellaça espècies pel cor de la composició sense resultar mai tallant, afegint una calor gradual que s\'assembla més a un xup-xup que no pas a un cop sobtat: l\'equivalent olfactiu d\'alguna cosa coent-se a foc lent.' },
      { id: 'ceylonCinnamon', title: 'Canyella de Ceilan', desc: 'Rica, seca i suaument incandescent. És canyella sense dolçor artificial: més propera a l\'escorça que no pas a la pols, aportant una profunditat especiada i càlida que enfosqueix la composició i l\'allunya de tot allò trivial, arrelant-la en un caràcter fumat i noble.' },
      { id: 'amberwoodF', title: 'Amberwood F', desc: 'Calidesa afustada amb una resplendor al centre. Amberwood F fa de pont entre les espècies i la dolçor, donant al fons una columna vertebral resinosa i sedosa: ni només ambre, ni només fusta, sinó una essència intermèdia que se sent escalfada pel sol, noble i substancial.' },
      { id: 'saltedCaramel', title: 'Caramel Salí (Etil Maltol i Vainil·lina)', desc: 'Sucre amb caràcter. L\'etil maltol aporta la dolçor sumptuosa del caramel filat, mentre la vainil·lina la fa més cremosa i addictiva: junts formen una dolçor fosca i subtilment salina que no sembla un postre sinó una resplendor càlida, indulgent i fascinant.' }
    ],
    ESP: [
      { id: 'persianLime', title: 'Lima Persa', desc: 'Una chispa nítida de oro verde. La lima persa irrumpe primero con una ralladura cítrica brillante y ligeramente amarga, despertando la piel antes de que nada más pueda asentarse: breve, radiante y fugaz, como el sol abriéndose paso en un único instante resplandeciente.' },
      { id: 'neroli', title: 'Neroli de Túnez', desc: 'Suave con un susurro de amargor verde debajo. El neroli de Túnez aporta una calidez floral luminosa que evita que la salida sea puramente punzante, redondeando los cítricos en algo más delicado: luz solar tamizada por las hojas en lugar del resplandor directo del mediodía.' },
      { id: 'cardamom', title: 'Cardamomo', desc: 'Cálido, especiado y suavemente resinoso. El cardamomo teje notas especiadas en el corazón de la composición sin volverse punzante, sumando un calor progresivo que se siente como una cocción a fuego lento en segundo plano.' },
      { id: 'ceylonCinnamon', title: 'Canela de Ceilán', desc: 'Rica, seca y suavemente ardiente. Es canela desprovista de dulzuras artificiales: más próxima a la corteza que al polvo, aportando una profundidad especiada y cálida que oscurece la creación y la afianza en algo noble y ahumado.' },
      { id: 'amberwoodF', title: 'Amberwood F', desc: 'Calidez amaderada con un resplandor en su centro. Amberwood F une las especias y el dulzor, dotando al secado de una columna vertebral resinosa y suave: no es solo ámbar ni solo madera, sino un acorde bañado por el sol, curtido y elegante.' },
      { id: 'saltedCaramel', title: 'Caramelo Salado (Etil Maltol y Vainillina)', desc: 'Azúcar con carácter. El etil maltol aporta el dulzor suntuoso del caramelo hilado, mientras la vainillina lo profundiza haciéndolo más cremoso y adictivo: juntos forjan un dulzor oscuro y con un toque salino, semejante a un resplandor cálido e hipnótico.' }
    ],
    FRA: [
      { id: 'persianLime', title: 'Citron Vert Persan', desc: 'Une étincelle vive d\'or vert. Le citron vert persan s\'impose d\'abord par son zeste d\'agrumes éclatant et légèrement amer, réveillant la peau avant que toute autre note ne s\'installe — bref, radieux et fugace, tel un rayon de soleil perçant un bref instant.' },
      { id: 'neroli', title: 'Néroli de Tunisie', desc: 'Doux avec un murmure d\'amertume végétale sous-jacente. Le néroli de Tunisie apporte une chaleur florale lumineuse qui adoucit le zeste initial, transformant les agrumes en une caresse bienveillante — une lumière filtrée à travers les feuilles plutôt que l\'ardeur crue du zénith.' },
      { id: 'cardamom', title: 'Cardamome', desc: 'Chaud, poivré et délicatement résineux. La cardamome diffuse ses épices au cœur de la composition sans jamais heurter, insufflant une chaleur progressive semblable à un doux frémissement — l\'équivalent olfactif d\'un mijotage lent et feutré.' },
      { id: 'ceylonCinnamon', title: 'Cannelle de Ceylan', desc: 'Riche, sèche et doucement incandescente. Une cannelle sans excès sucré — plus proche de l\'écorce brute que de la poudre, offrant une profondeur épicée et chaude qui assombrit la création et l\'ancre dans un registre fumé et distingué.' },
      { id: 'amberwoodF', title: 'Amberwood F', desc: 'Chaleur boisée au cœur vibrant. Amberwood F relie les épices et la gourmandise, conférant au sillage une structure résineuse et soyeuse — entre l\'ambre et le bois noble, patiné par le soleil et d\'une présence apaisante.' },
      { id: 'saltedCaramel', title: 'Caramel Salé (Éthyl Maltol & Vanilline)', desc: 'Un sucre affirmé. L\'éthyl maltol déploie la rondeur d\'un caramel filé, tandis que la vanilline l\'enrichit d\'une onctuosité addictive — formant ensemble une douceur ambrée et salée, tel un halo chaleureux, sensuel et magnétique.' }
    ]
  },
  'mirall-prod-2': {
    ENG: [
      { id: 'bergamot', title: 'Ionian Bergamot', desc: 'Crisp and effervescent, with a bitter-green edge. Ionian Bergamot opens the composition on a lifted, citrus-bright note — not sweet, but sparkling, like light scattering across moving water. It sets the tone immediately: fresh, outdoor, and wide open, clearing the air before anything else arrives.' },
      { id: 'redMandarin', title: 'Red Mandarin', desc: 'Warmer and juicier than its bergamot counterpart, red mandarin softens the opening into something sunnier and more rounded. It carries a gentle sweetness without ever turning candied, adding depth to the citrus accord and easing the transition toward the ocean notes that follow.' },
      { id: 'oceanWaves', title: 'Ocean Waves (Cascalone & Calone 1951)', desc: 'The scent of air just before it touches water. Cascalone and Calone 1951 combine to create a briny, ozonic freshness — not literal seawater, but the impression of it: mist, breeze, and the particular clarity of coastal air, giving the whole composition its sense of open space.' },
      { id: 'musk', title: 'Musk (Sublimolide™ & Ambrettolide)', desc: 'Skin warmed by sun and salt. Sublimolide™ brings a clean, close-to-skin softness, while Ambrettolide adds a subtle fruited, waxy depth beneath it. Together they feel less like fragrance and more like the residue of a day spent outdoors — quiet, familiar, and lingering gently.' },
      { id: 'amber', title: 'Amber (Ambrofix™ & Ambermax)', desc: 'Glow without heaviness. Ambrofix™ and Ambermax combine to build a radiant, woody-amber warmth that never turns dense or sweet — more heat retained in stone than resin in a bottle, holding the composition together as it settles into the skin.' },
      { id: 'moss', title: 'Moss', desc: 'Cool, damp, and quietly earthbound. Moss brings a shaded, green-grey depth to the dry-down, grounding the brighter, airier notes above it. It\'s the one note that doesn\'t come from the water or the sun — the shadowed rock the waves crash against.' }
    ],
    CAT: [
      { id: 'bergamot', title: 'Bergamota Jònica', desc: 'Fresca i efervescent, amb un toc verd amarg. La bergamota jònica obre la composició amb una llum cítrica radiant: no dolça, sinó vibrant, com reflexos sobre l\'aigua en moviment. Marca el to a l\'instant: fresc, exterior i obert, aclarint l\'aire abans que arribi la resta.' },
      { id: 'redMandarin', title: 'Mandarina Vermella', desc: 'Més càlida i sucosa que la bergamota, la mandarina vermella suavitza la sortida fent-la més assolellada i arrodonida. Aporta una dolçor suau sense ser mai ensucrada, donant profunditat a l\'acord cítric i facilitant la transició cap a les notes oceàniques.' },
      { id: 'oceanWaves', title: 'Ones del Mar (Cascalone i Calone 1951)', desc: 'L\'aroma de l\'aire just abans de tocar l\'aigua. Cascalone i Calone 1951 es combinen per crear una frescor salina i ozònica: no aigua de mar literal, sinó la seva impressió de boira, brisa i la claredat única de l\'aire costaner balear.' },
      { id: 'musk', title: 'Mesc (Sublimolide™ i Ambrettolide)', desc: 'Pell escalfada pel sol i la sal. Sublimolide™ aporta una suavitat neta i íntima, mentre Ambrettolide hi suma una profunditat afruitada i vellutada: se sent com el record sensorial d\'un dia a l\'aire lliure, serè i familiar.' },
      { id: 'amber', title: 'Ambre (Ambrofix™ i Ambermax)', desc: 'Resplendor sense pesadesa. Ambrofix™ i Ambermax s\'uneixen per construir una calidesa ambarina i afustada radiant que mai es torna densa ni dolça: més aviat calor retinguda a la roca balear, mantenint unida la fragància sobre la pell.' },
      { id: 'moss', title: 'Molsa', desc: 'Fresca, humida i serena. La molsa aporta una profunditat verd grisenca i ombrívola al fons, arrelant les notes més lluminoses i aèries: l\'única nota que no prové de l\'aigua ni del sol, sinó de la roca sobre la qual trenquen les ones.' }
    ],
    ESP: [
      { id: 'bergamot', title: 'Bergamota Jónica', desc: 'Fresca y efervescente, con un matiz verde amargo. La bergamota jónica abre la composición con un brillo cítrico elevado: no dulce, sino chispeante, como la luz dispersándose sobre el agua. Establece el tono de inmediato: fresco, abierto y diáfano.' },
      { id: 'redMandarin', title: 'Mandarina Roja', desc: 'Más cálida y jugosa que la bergamota, la mandarina roja suaviza la salida tornándola más soleada y redonda. Brinda un dulzor delicado sin llegar a ser confitado, sumando profundidad al acorde cítrico y allanando el paso a las notas marinas.' },
      { id: 'oceanWaves', title: 'Olas del Mar (Cascalone y Calone 1951)', desc: 'El aroma del aire justo antes de rozar el agua. Cascalone y Calone 1951 se unen para forjar una frescura marina y ozónica: no agua de mar literal, sino su recuerdo de bruma, brisa y la nitidez propia del aire costero.' },
      { id: 'musk', title: 'Almizcle (Sublimolide™ y Ambrettolide)', desc: 'Piel tibia por el sol y la sal. Sublimolide™ brinda una suavidad limpia y cercana, mientras que Ambrettolide añade un matiz afrutado y céreo: se percibe como la estela de una jornada junto al mar, serena y envolvente.' },
      { id: 'amber', title: 'Ámbar (Ambrofix™ y Ambermax)', desc: 'Resplandor sin pesadez. Ambrofix™ y Ambermax se combinan para edificar una calidez de madera ambarina que nunca se torna densa ni empalagosa: calor retenido en la piedra que fija la fragancia con naturalidad.' },
      { id: 'moss', title: 'Musgo', desc: 'Fresco, húmedo y enraizado. El musgo aporta una profundidad verde grisácea y umbría al secado, asentando las notas aéreas superiores: la única nota que no procede del agua ni del sol, sino de las rocas sobre las que rompe el mar.' }
    ],
    FRA: [
      { id: 'bergamot', title: 'Bergamote Ionienne', desc: 'Vive et effervescente, avec une facette verte et zestée. La bergamote ionienne ouvre la composition sur un éclat d\'agrumes lumineux — non pas sucré, mais étincelant, comme la réfraction du soleil sur les flots. Elle donne le ton d\'emblée : frais, grand air et vivifiant.' },
      { id: 'redMandarin', title: 'Mandarine Rouge', desc: 'Plus chaude et juteuse que la bergamote, la mandarine rouge arrondit l\'ouverture d\'une nuance solaire et généreuse. Elle porte une douceur subtile sans jamais être confite, enrichissant l\'accord hespéridé vers les notes marines qui lui succèdent.' },
      { id: 'oceanWaves', title: 'Embruns Marins (Cascalone & Calone 1951)', desc: 'L\'odeur de l\'air juste avant qu\'il n\'effleure l\'eau. Le Cascalone et le Calone 1951 s\'unissent pour créer une fraîcheur iodée et ozonique — non pas de l\'eau de mer brute, mais son empreinte : brume, souffle marin et clarté côtière baléare.' },
      { id: 'musk', title: 'Musc (Sublimolide™ & Ambrettolide)', desc: 'La peau réchauffée par le soleil et le sel. Le Sublimolide™ confère une pureté intime, tandis que l\'Ambrettolide apporte une profondeur fruitée et texturée — évoquant le souvenir persistant d\'une journée passée en plein air.' },
      { id: 'amber', title: 'Ambre (Ambrofix™ & Ambermax)', desc: 'Un éclat sans pesanteur. L\'Ambrofix™ et l\'Ambermax composent une chaleur boisée et ambrée rayonnante qui ne devient jamais étouffante — telle la chaleur emmagasinée dans la roche littorale, liant le sillage à la peau.' },
      { id: 'moss', title: 'Mousse', desc: 'Fraîche, humide et terrienne. La mousse insuffle une profondeur vert-gris et ombragée au fond du parfum, ancrant les notes aériennes : la seule note qui ne naît ni de l\'eau ni du soleil, mais de la roche où viennent se briser les vagues.' }
    ]
  },
  'mirall-prod-3': {
    ENG: [
      { id: 'saffron', title: 'Saffron', desc: 'Warm, leathery, and faintly bitter-sweet. Saffron brings an unusual richness to the opening — not floral, not spice in the familiar sense, but something rarer: dry, golden, and slightly medicinal, like light filtered through storm-colored air. It sets the composition apart immediately, strange and luminous at once.' },
      { id: 'aldehydes', title: 'Aldehydes', desc: 'Sharp, metallic, and electric. Aldehydes don\'t smell like anything in nature — they smell like the charge in the air before lightning, a bright, almost sparking lift that sits above the other notes rather than blending into them. This is the storm\'s first warning: clean, cold, and unmistakably alive.' },
      { id: 'orris', title: 'Moroccan Orris Root', desc: 'Powdery, cool, and faintly rooted in earth. Moroccan orris root brings a soft, suede-like texture to the heart of the composition, tempering the sharper aldehydes above it with something quieter and more grounded — the hush that falls right before weather turns, when everything goes still.' },
      { id: 'dryWoods', title: 'Dry Woods (Sylvamber & Cedarwood)', desc: 'Warm, velvety, and understated. Sylvamber gives the composition a smooth, almost skin-like woodiness, while cedarwood adds a drier, more structured backbone beneath it. Together they feel less like forest and more like weathered timber — dry, textured, and built to withstand the elements.' },
      { id: 'amber', title: 'Amber (Ambermax)', desc: 'A low, steady glow. Ambermax brings warmth to the dry-down without ever tipping into sweetness — more like heat retained in stone after a storm has passed than resin melting in the sun, holding the composition\'s center as everything else settles around it.' },
      { id: 'musk', title: 'Musk (Sublimolide™)', desc: 'Clean and close to the skin. Sublimolide™ wraps the composition in a soft, velvety finish — the calm after the charge, quiet and lingering, like the particular stillness of air right after a storm has finally broken.' }
    ],
    CAT: [
      { id: 'saffron', title: 'Safrà', desc: 'Càlid, cuirós i subtilment agredolç. El safrà aporta una riquesa insòlita a la sortida: no floral ni una espècia convencional, sinó quelcom més exclusiu: sec, daurat i magnètic, com la llum que travessa núvols de tempesta. Fa la fragància única i misteriosa.' },
      { id: 'aldehydes', title: 'Aldehids', desc: 'Nítids, metàl·lics i elèctrics. Els aldehids fan olor de la càrrega a l\'aire abans d\'un llamp: un impuls brillant i espurnejant que s\'eleva per sobre de les altres notes. És el primer avís de la tempesta: net, fred i vibrant.' },
      { id: 'orris', title: 'Arrel d\'Orris del Marroc', desc: 'Empolvorada, fresca i arrelada a la terra. L\'arrel d\'orris del Marroc aporta una textura suau de camussa al cor de la composició, temperant els aldehids amb una presència serena i noble: el silenci absolut que cau just abans que el temps canviï.' },
      { id: 'dryWoods', title: 'Fustes Seques (Sylvamber i Fusta de Cedre)', desc: 'Càlides, vellutades i sòbries. Sylvamber atorga una fusta sedosa de segona pell, mentre el cedre aporta una estructura seca i noble: més que bosc, evoca fustes antigues curades pel salnitre per resistir els elements.' },
      { id: 'amber', title: 'Ambre (Ambermax)', desc: 'Una resplendor constant i serena. Ambermax aporta calidesa al fons sense caure en la dolçor: és com la calor retinguda a la pedra després que la tempesta hagi marxat, mantenint el centre de la fragància impertorbable.' },
      { id: 'musk', title: 'Mesc (Sublimolide™)', desc: 'Net i a flor de pell. Sublimolide™ embolcalla la composició en un acabat suau i vellutat: la calma després de la tempesta, silenciosa i duradora com la quietud de l\'aire quan el cel s\'aclareix.' }
    ],
    ESP: [
      { id: 'saffron', title: 'Azafrán', desc: 'Cálido, correoso y sutilmente agridulce. El azafrán aporta una riqueza singular a la salida: seco, dorado y magnético, como la luz filtrada a través de un cielo de tormenta. Distingue la composición de inmediato con su aura enigmática.' },
      { id: 'aldehydes', title: 'Aldehídos', desc: 'Nítidos, metálicos y eléctricos. Los aldehídos evocan la tensión en el aire previa al rayo: un destello brillante y centelleante que sobrevuela las demás notas. El primer aviso de la tormenta: limpio, frío y electrizante.' },
      { id: 'orris', title: 'Raíz de Lirio de Marruecos', desc: 'Empolvada, fresca y enraizada. La raíz de lirio de Marruecos aporta una textura sedosa de ante al corazón, suavizando los aldehídos superiores con elegancia y quietud: la calma expectante que precede al cambio de tiempo.' },
      { id: 'dryWoods', title: 'Maderas Secas (Sylvamber y Madera de Cedro)', desc: 'Cálidas, aterciopeladas y sobrias. Sylvamber brinda una madera suave y cercana a la piel, mientras el cedro suma una estructura seca y noble: vigas y maderas nobles curtidas por el viento balear.' },
      { id: 'amber', title: 'Ámbar (Ambermax)', desc: 'Un resplandor bajo y constante. Ambermax otorga calidez al fondo sin volverse dulce: calor guardado en la piedra tras disiparse la tormenta, sosteniendo el corazón del perfume con sobriedad.' },
      { id: 'musk', title: 'Almizcle (Sublimolide™)', desc: 'Limpio y pegado a la piel. Sublimolide™ envuelve la composición en un velo suave y aterciopelado: la calma tras la tormenta, silenciosa y reconfortante cuando el aire vuelve a estar en paz.' }
    ],
    FRA: [
      { id: 'saffron', title: 'Safran', desc: 'Chaud, cuiré et délicatement doux-amer. Le safran apporte une noblesse rare à l\'envolée : sec, doré et précieux, telle une lumière étrange filtrant à travers un ciel d\'orage. Il confère d\'emblée une signature mystérieuse et éclatante.' },
      { id: 'aldehydes', title: 'Aldéhydes', desc: 'Incisifs, métalliques et électriques. Les aldéhydes capturent la tension de l\'air avant l\'éclair : un souffle étincelant qui plane au-dessus des notes. Le premier avertissement de l\'orage : pur, glacé et intensément vivant.' },
      { id: 'orris', title: 'Racine d\'Iris du Maroc', desc: 'Poudrée, fraîche et délicatement enracinée. La racine d\'iris du Maroc confère une texture veloutée de daim au cœur de la fragrance, tempérant la vivacité des aldéhydes d\'une paix noble — le silence suspendu qui précède le basculement du ciel.' },
      { id: 'dryWoods', title: 'Bois Secs (Sylvamber & Bois de Cèdre)', desc: 'Chauds, veloutés et épurés. Le Sylvamber apporte un boisé soyeux et tactile, tandis que le cèdre offre une charpente sèche et racée — rappelant le bois patiné par les vents et forgé pour braver les éléments.' },
      { id: 'amber', title: 'Ambre (Ambermax)', desc: 'Un halo sobre et constant. L\'Ambermax réchauffe le fond sans aucune lourdeur sucrée — telle la tiédeur conservée dans la roche après le passage de l\'orage, maintenant l\'équilibre parfait de l\'accord.' },
      { id: 'musk', title: 'Musc (Sublimolide™)', desc: 'Pur et au plus près de la peau. Le Sublimolide™ enveloppe la création d\'un fini velouté — le calme après la foudre, paisible et persistant, comme l\'immobilité de l\'air une fois l\'orage dissipé.' }
    ]
  },
  'mirall-prod-4': {
    ENG: [
      { id: 'spearmint', title: 'Bulgarian Spearmint', desc: 'A sharp inhale of green cold — like the first gust off the water at dawn, before the heat sets in. It doesn\'t just refresh, it wakes something in you, cutting through the air with clean, mentholic clarity. Sparked rather than sweet, it carries the shock of coastal morning air hitting sun-warmed skin, then dissolves gently into everything that follows, leaving only its brightness behind.' },
      { id: 'grapefruitItalian', title: 'Italian Grapefruit', desc: 'Sun caught mid-air. Bitter-sweet and radiant, this cold-pressed Italian oil feels like light hitting skin — a bright, citrus charge that opens the composition with warmth instead of shock. It doesn\'t announce itself so much as illuminate everything around it, setting a sun-soaked mood from the very first breath and carrying that glow forward into the notes that follow it.' },
      { id: 'patchouliSfe', title: 'Patchouli SFE', desc: 'Earth without the weight. Supercritical fluid extraction strips away the heavy, dusty patchouli of memory and leaves only its clean, woody soul behind. This is a fractioned, refined version that feels grounded but never dense, dry but never dull — earthy in spirit but weightless in texture, like sun-bleached scrubland rather than damp forest floor, giving the composition depth without ever pulling it down.' },
      { id: 'spanishLavender', title: 'Spanish Lavender', desc: 'Wild, unmanicured, and warm from the sun — this isn\'t the soft lavender of a linen closet. Harvested locally, it brings a rustic, herbaceous calm to the heart of the composition, dry and grounded like scrubland after rain. There\'s a quiet ruggedness to it, more field than florist, that keeps the fragrance honest and textured rather than polished, anchoring everything around it in something real.' },
      { id: 'whiteMuskAccord', title: 'White Musk Accord', desc: 'Skin, only more so. Built on sublimolide™ and exaltenone, this velvety accord doesn\'t sit on top of the skin — it becomes it, wrapping the composition in a quiet, sensual warmth. It reads less like a note and more like proximity itself: the comfort of closeness, long-lasting and clean, holding everything else in place as it settles and lingers gently against the body.' },
      { id: 'ambrofix', title: 'Ambrofix', desc: 'Radiance with weight. This biodegradable amber molecule glows rather than announces itself, filling the dry-down with a rich, woody warmth that lingers close to the skin. Less a note than an afterglow, it carries the composition into its final hours with quiet confidence — warm, radiant, and unhurried, the kind of presence that stays with you long after everything else has faded away.' },
      { id: 'vanillaAbsolute', title: 'Vanilla Absolute', desc: 'Dark, resinous, and quietly smoldering. This isn\'t confected sweetness — it\'s the deep, balsawood-and-pod warmth of pure vanilla absolute, rounding out the mineral amber and dry herbs in the base with a subtle, skin-warmed richness that lingers in the background.' }
    ],
    CAT: [
      { id: 'spearmint', title: 'Menta Verda Búlgara', desc: 'Una alenada nítida de fred verd, com la primera ràfega d\'aire que ve de l\'aigua a l\'alba abans que comenci la calor. No només refresca, sinó que desperta els sentits amb una claredat mentolada i pura. Espurnejant en lloc de dolça, porta l\'impacte de l\'aire marí matinal sobre la pell tèbia, dissolent-se amb suavitat per deixar enrere la seva llum.' },
      { id: 'grapefruitItalian', title: 'Aranja Italiana', desc: 'Sol atrapat a mig aire. Agridolça i radiant, aquest oli italià premsat en fred se sent com la llum tocant la pell: una càrrega cítrica lluminosa que obre la composició amb calidesa en lloc de duresa. Més que imposar-se, il·lumina tot el seu voltant, establint una atmosfera assolellada des del primer instant.' },
      { id: 'patchouliSfe', title: 'Patxulí SFE', desc: 'Terra sense el pes. L\'extracció amb fluids supercrítics allibera el patxulí de la pols i pesadesa habituals per deixar només la seva ànima afustada i pura. Una versió refinada que se sent arrelada però mai densa, seca però mai opaca: terra balear banyada pel sol que dota la composició de profunditat sense aclaparar.' },
      { id: 'spanishLavender', title: 'Espígol Espanyol', desc: 'Salvatge, natural i calent pel sol: no és la lavanda domèstica d\'un armari. Recollit de camps locals, aporta una calma herbàcia i rústica al cor de la composició, seca i arrelada com el camp després de la pluja. Una autenticitat sincera i texturada que connecta amb la terra viva.' },
      { id: 'whiteMuskAccord', title: 'Acord de Mesc Blanc', desc: 'Com la pell, però sublimada. Construït amb sublimolide™ i exaltenone, aquest acord vellutat no es queda a la superfície sinó que es fon amb la pell, embolcallant la fragància d\'una calidesa íntima i sensual. Més que una nota, és la proximitat mateixa: confort net i durador que abraça el cos.' },
      { id: 'ambrofix', title: 'Ambrofix', desc: 'Resplendor amb presència. Aquesta molècula ambarina biodegradable bategua amb suavitat, omplint el fons d\'una calidesa afustada i rica que roman a flor de pell. Més que una nota, és un record daurat que acompanya la composició amb elegància serena i una presència inoblidable.' },
      { id: 'vanillaAbsolute', title: 'Absolut de Vainilla', desc: 'Fosc, resinós i suaument incandescent. No és una dolçor ensucrada, sinó l\'escalfor profunda i balsàmica de l\'absolut de vainilla pura, arrodonint l\'ambre mineral i les herbes seques del fons amb una riquesa subtil sobre la pell.' }
    ],
    ESP: [
      { id: 'spearmint', title: 'Hierbabuena Búlgara', desc: 'Una inhalación nítida de frío verde, como la primera ráfaga sobre el agua al alba antes de que llegue el calor. No solo refresca, sino que despierta los sentidos con claridad mentolada y limpia. Chispeante en lugar de dulce, transmite el choque del aire marino contra la piel cálida, disolviéndose suavemente para dejar solo su fulgor.' },
      { id: 'grapefruitItalian', title: 'Pomelo Italiano', desc: 'Sol atrapado en el aire. Agridulce y radiante, este aceite italiano prensado en frío se siente como luz sobre la piel: un destello cítrico que abre la composición con calidez luminosa. Más que anunciarse, ilumina todo a su alrededor, proyectando un resplandor dorado sobre las notas que le siguen.' },
      { id: 'patchouliSfe', title: 'Pachulí SFE', desc: 'Tierra sin pesadez. La extracción con fluidos supercríticos despoja al pachulí de recuerdos polvorientos y densos para revelar solo su alma amaderada y limpia. Una versión fraccionada y noble que enraíza la creación con ligereza, como monte mediterráneo bañado por el sol.' },
      { id: 'spanishLavender', title: 'Lavanda Española', desc: 'Silvestre, indómita y tibia por el sol: no es la lavanda tímida de un armario. Cosechada en el campo, aporta una serenidad herbácea y rústica al corazón del perfume, seca y enraizada como la vegetación tras la lluvia, anclando la creación en una verdad auténtica.' },
      { id: 'whiteMuskAccord', title: 'Acorde de Almizcle Blanco', desc: 'Piel, pero sublimada. Forjado con sublimolide™ y exaltenone, este acorde aterciopelado se funde con el cuerpo, envolviendo la creación en una calidez serena y sensual. Se percibe como la cercanía misma: un confort limpio y duradero que sostiene cada acorde.' },
      { id: 'ambrofix', title: 'Ambrofix', desc: 'Resplandor con empaque. Esta molécula ambarina biodegradable emite un fulgor cálido y amaderado que reposa junto a la piel. Menos una nota que una estela dorada, guía la fragancia hacia sus horas finales con seguridad, calidez y un sosiego inolvidable.' },
      { id: 'vanillaAbsolute', title: 'Absoluto de Vainilla', desc: 'Oscuro, resinoso y suavemente ardiente. Lejos de cualquier dulzor artificial, aporta la calidez balsámica y profunda de la vaina pura, redondeando el ámbar mineral y las hierbas secas del fondo con una riqueza sutil sobre la piel.' }
    ],
    FRA: [
      { id: 'spearmint', title: 'Menthe Verte Bulgare', desc: 'Une inspiration vive de fraîcheur végétale, telle la première brise marine à l\'aube avant l\'arrivée de la chaleur. Plus qu\'un rafraîchissement, elle éveille les sens d\'une pureté mentholée et nette. Cristalline plutôt que sucrée, elle saisit la peau tiède de son souffle matinal avant de s\'estomper avec élégance pour n\'en laisser que l\'éclat.' },
      { id: 'grapefruitItalian', title: 'Pamplemousse Italien', desc: 'Le soleil saisi en plein vol. Doux-amer et rayonnant, cet extrait italien pressé à froid caresse la peau d\'un éclat d\'agrumes vibrant. Il n\'impose rien mais illumine tout, instaurant une atmosphère baignée de lumière dès la première inspiration et transmettant son halo doré aux notes suivantes.' },
      { id: 'patchouliSfe', title: 'Patchouli SFE', desc: 'La terre sans la lourdeur. L\'extraction par fluide supercritique sublime le patchouli en éliminant toute facette poussiéreuse pour n\'en garder que l\'âme boisée et pure. Une version épurée et aérienne, évoquant une garrigue baignée de soleil, conférant une profondeur racée sans jamais alourdir.' },
      { id: 'spanishLavender', title: 'Lavande Espagnole', desc: 'Sauvage, libre et gorgée de soleil : loin de la lavande feutrée du linge de maison. Récoltée localement, elle insuffle un calme herbacé et authentique au cœur de la fragrance, sec et noble comme la terre après l\'averse, ancrant la création dans une sincérité minérale.' },
      { id: 'whiteMuskAccord', title: 'Accord Musc Blanc', desc: 'La peau, magnifiée. Façonné autour du sublimolide™ et de l\'exaltenone, cet accord soyeux fusionne avec l\'épiderme, drapant le parfum d\'une chaleur feutrée et sensuelle. Plus qu\'une note, c\'est l\'incarnation de la proximité : un confort intime, pur et durable.' },
      { id: 'ambrofix', title: 'Ambrofix', desc: 'Un éclat noble et texturé. Cette molécule ambrée biodégradable diffuse une chaleur boisée et précieuse au plus près de la peau. Plus qu\'une note, un halo doré portant la composition dans ses dernières heures avec une grâce sereine et inoubliable.' },
      { id: 'vanillaAbsolute', title: 'Absolu de Vanille', desc: 'Sombre, résineux et doucement incandescent. Loin de toute douceur sucrée, il déploie la chaleur profonde et balsamique de la gousse pure, arrondissant l\'ambre minéral et les herbes sèches du fond d\'une richesse subtile à fleur de peau.' }
    ]
  },
  'mirall-prod-5': {
    ENG: [
      { id: 'greenNotes', title: 'Green Notes', desc: 'Sharp and alive, like a branch snapped fresh before it\'s thrown on the fire. The green opening cuts through the smoke with a brief, verdant clarity — not sweet, not floral, just raw plant matter meeting flame, giving the composition its first flicker of light before the darkness closes back in.' },
      { id: 'ambrofix', title: 'Ambrofix™', desc: 'A slow, radiant glow beneath the smoke. Ambrofix™ doesn\'t compete with the darker notes — it warms them from within, adding a woody-amber richness that feels less like fire and more like embers, holding heat long after the flame itself has gone out.' },
      { id: 'oud', title: 'Vietnamese Oud', desc: 'Dark, animalic, and dense. Vietnamese Oud brings the weight this composition is built around — a deep, resinous smoke that feels ancient rather than modern, closer to temple incense than campfire. It\'s the note that gives Fum Negre its sense of ritual, heavy and unhurried.' },
      { id: 'sandalwood', title: 'Sandalwood (Javanol® & Firsantol®)', desc: 'Creamy and soft-edged, even in the dark. Javanol® and Firsantol® combine to bring a smooth, milky woodiness beneath the smoke — sandalwood\'s quiet warmth cutting through the heavier resins, keeping the composition grounded and skin-close rather than purely austere.' },
      { id: 'paloSanto', title: 'Palo Santo', desc: 'Sweet, sacred smoke. Palo Santo brings a gentler, more aromatic edge to the burn — softer than oud, with a faint sweetness that recalls cleansing rituals and quiet rooms. It\'s the note that keeps Fum Negre feeling meditative rather than heavy.' },
      { id: 'amyris', title: 'Amyris', desc: 'Light, waxy, and softly woody. Amyris rounds out the base with a gentle, almost candle-like warmth — the last thing left burning low, quiet and unobtrusive, letting the composition settle into its final, smoldering hush.' }
    ],
    CAT: [
      { id: 'greenNotes', title: 'Notes Verdes', desc: 'Nítides i vives, com una branca trencada abans de llençar-la al foc. La sortida verda talla el fum amb una claredat vegetal fugaç: matèria botànica pura trobant-se amb la flama, aportant la primera espurna de llum abans que la foscor torni a tancar-se.' },
      { id: 'ambrofix', title: 'Ambrofix™', desc: 'Una resplendor lenta i radiant sota el fum. Ambrofix™ no competeix amb les notes més fosques: les escalfa des de dins, afegint una riquesa ambarina i afustada que recorda el caliu, mantenint la calor molt després que la flama s\'hagi apagat.' },
      { id: 'oud', title: 'Oud del Vietnam', desc: 'Fosc, animal i dens. L\'oud del Vietnam aporta la substància sobre la qual es construeix la composició: un fum resinós i profund d\'aire ancestral, més proper a l\'encens d\'un temple que a una foguera. És la nota que dota Fum Negre del seu caràcter ritual, noble i assossegat.' },
      { id: 'sandalwood', title: 'Sàndal (Javanol® i Firsantol®)', desc: 'Cremós i de contorns suaus, fins i tot en la foscor. Javanol® i Firsantol® s\'uneixen per aportar una fusta làctia i sedosa sota el fum: la calidesa noble del sàndal modera les resines més intenses, mantenint la fragància a flor de pell.' },
      { id: 'paloSanto', title: 'Pal Sant', desc: 'Fum dolç i sagrat. El pal sant aporta un matís més suau i aromàtic a la combustió: més delicat que l\'oud, amb una subtil dolçor que evoca rituals de calma i estances silencioses. Fa que Fum Negre sigui meditatiu i pacífic.' },
      { id: 'amyris', title: 'Amiris', desc: 'Lleuger, cerós i suaument afustat. L\'amiris arrodoneix la base amb una calidesa semblant a la d\'una espelma que crema suaument: l\'última flama en el silenci, permetent que la composició reposi en una pau incandescent.' }
    ],
    ESP: [
      { id: 'greenNotes', title: 'Notas Verdes', desc: 'Nítidas y vivas, como una rama recién quebrada antes de arrojarse al fuego. La apertura verde corta el humo con una claridad vegetal fugaz: materia botánica pura encontrando la llama, brindando el primer destello de luz antes de que la penumbra se asiente.' },
      { id: 'ambrofix', title: 'Ambrofix™', desc: 'Un resplandor lento y radiante bajo el humo. Ambrofix™ no compite con las notas oscuras: las abriga desde el interior, sumando una riqueza amaderada que evoca brasas incandescentes que retienen el calor.' },
      { id: 'oud', title: 'Oud de Vietnam', desc: 'Oscuro, animal y denso. El oud de Vietnam aporta el peso sobre el que se erige esta creación: un humo resinoso y solemne que evoca incienso sagrado. La nota que concede a Fum Negre su sentido de ritual pausado y místico.' },
      { id: 'sandalwood', title: 'Sándalo (Javanol® y Firsantol®)', desc: 'Cremoso y aterciopelado, incluso en la oscuridad. Javanol® y Firsantol® se combinan para desplegar una madera suave y láctea bajo el humo: la calidez del sándalo aligera las resinas densas, manteniendo el perfume íntimo y carnal.' },
      { id: 'paloSanto', title: 'Palo Santo', desc: 'Humo dulce y sagrado. El palo santo brinda un matiz más delicado y aromático: más suave que el oud, con una ligera dulzura que evoca ceremonias de purificación y sosiego. Mantiene la fragancia en un aura meditativa.' },
      { id: 'amyris', title: 'Amiris', desc: 'Ligero, ceroso y suavemente amaderado. El amiris corona la base con una calidez similar a una vela que arde en calma: el último rescoldo silencioso, dejando que el perfume repose en un sosiego profundo.' }
    ],
    FRA: [
      { id: 'greenNotes', title: 'Notes Vertes', desc: 'Vives et incisives, comme une branche fraîchement rompue avant d\'être jetée au feu. L\'envolée végétale traverse la fumée d\'une brève clarté sylvestre — la sève pure rencontrant la flamme, offrant sa première lueur avant que la pénombre ne reprenne ses droits.' },
      { id: 'ambrofix', title: 'Ambrofix™', desc: 'Un rayonnement lent et chaleureux sous la fumée. L\'Ambrofix™ ne rivalise pas avec les accords sombres : il les embrase de l\'intérieur, insufflant une richesse ambrée semblable à des braises vives conservant leur chaleur.' },
      { id: 'oud', title: 'Oud du Vietnam', desc: 'Sombre, animal et dense. L\'oud du Vietnam incarne le socle de cette création : une fumée résineuse et sacrée aux accents ancestraux, plus proche de l\'encens de temple que du feu de camp. La note qui confère à Fum Negre sa dimension rituelle et solennelle.' },
      { id: 'sandalwood', title: 'Santal (Javanol® & Firsantol®)', desc: 'Onctueux et soyeux, même dans la pénombre. Le Javanol® et le Firsantol® unissent leurs forces pour déployer un boisé lacté et caressant sous la fumée — la douceur du santal équilibrant les résines pour un rendu charnel.' },
      { id: 'paloSanto', title: 'Palo Santo', desc: 'Fumée sacrée et suave. Le palo santo apporte une facette plus douce et aromatique : plus tendre que l\'oud, avec une nuance apaisante qui rappelle les rituels de sérénité. La note qui confère à Fum Negre son aura méditative.' },
      { id: 'amyris', title: 'Amyris', desc: 'Léger, cireux et délicatement boisé. L\'amyris parfait le fond d\'une tiédeur semblable à une flamme de bougie brûlant doucement — l\'ultime éclat feutré permettant à la création de s\'éteindre dans une paix recueillie.' }
    ]
  },
  'mirall-prod-6': {
    ENG: [
      { id: 'amalfiLemon', title: 'Amalfi Lemon', desc: 'Bright, oily, and sun-warmed. Amalfi Lemon opens the composition with a juicy, zesty lift — less sharp than ordinary citrus, more rounded and ripe, like fruit picked straight from the tree. It sets an immediately joyful tone, light and effervescent from the very first breath.' },
      { id: 'pear', title: 'Pear', desc: 'Crisp and softly sweet, with a faint watery freshness. Pear brings a gentle, almost translucent fruitiness that keeps the opening from feeling too sharp, easing the lemon into something rounder and more delicate — the scent equivalent of biting into fruit that\'s perfectly ripe.' },
      { id: 'peony', title: 'Peony', desc: 'Airy and softly petaled. Peony brings a light, blush-toned floral heart to the composition — not heady or heavy, but delicate and slightly powdery, like petals caught mid-air. It gives Núvol Dolç its "cloud," the soft floral lift at the center of the fruit.' },
      { id: 'raspberry', title: 'Raspberry', desc: 'Sweet with a faint, tart snap. Raspberry threads a playful, slightly juicy brightness through the floral heart, keeping the sweetness from ever feeling flat. It\'s the note that adds a little mischief — fresh, fruity, and just sharp enough to stay interesting.' },
      { id: 'creme', title: 'Crème (Lactones & Vanillin)', desc: 'Soft, milky, and warm. Lactones bring a creamy, slightly buttery roundness, while vanillin deepens it into something cozier and more indulgent. Together they blur the composition\'s edges, wrapping the fruit and florals in a gentle, dessert-like hush that feels comforting rather than sugary.' },
      { id: 'musk', title: 'Musk (Exaltolide® & Onestolide)', desc: 'Clean, soft, and close to the skin. Exaltolide® and Onestolide combine to leave a quiet, powdery-soft finish — the last trace of the cloud settling gently onto skin, lingering long after the fruit and cream have faded into something softer.' }
    ],
    CAT: [
      { id: 'amalfiLemon', title: 'Llimona d\'Amalfi', desc: 'Brillant, oliosa i banyada pel sol. La llimona d\'Amalfi obre la composició amb una frescor sucosa i radiant: menys àcida que els cítrics comuns, més madura i rodona com fruita acabada de collir de l\'arbre. Estableix un to alegre i efervescent des de la primera alenada.' },
      { id: 'pear', title: 'Pera', desc: 'Cruixent i suaument dolça, amb una fresca transparència aquosa. La pera aporta una delicadesa que tempera la intensitat de la llimona, transformant-la en quelcom més arrodonit: la sensació olfactiva de mossegar fruita en el seu punt perfecte de maduresa.' },
      { id: 'peony', title: 'Peònia', desc: 'Etèria i de pètals suaus. La peònia aporta un cor floral de tons rosats i lluminosos: no densa ni pesada, sinó empolvorada i subtil com pètals suspesos a l\'aire. És la que dona a Núvol Dolç la seva textura de "núvol" al centre de les fruites.' },
      { id: 'raspberry', title: 'Gerd', desc: 'Dolç amb un pessic àcid i viu. El gerd teixeix una brillantor juganera i sucosa pel cor floral, evitant que la dolçor resulti plana: la nota entremaliada, fresca i captivadora.' },
      { id: 'creme', title: 'Crema (Lactones i Vainil·lina)', desc: 'Suau, làctia i càlida. Les lactones aporten una textura cremosa i mantegosa, mentre la vainil·lina la fa més acollidora i decadent. Junts difuminen els contorns de les fruites i flors en una carícia vellutada i reconfortant.' },
      { id: 'musk', title: 'Mesc (Exaltolide® i Onestolide)', desc: 'Net, suau i íntim. Exaltolide® i Onestolide es combinen per deixar un acabat empolvorat i sedós: l\'últim rastre del núvol que descansa sobre la pell molt després que la fruita i la crema s\'hagin fos en pura tendresa.' }
    ],
    ESP: [
      { id: 'amalfiLemon', title: 'Limón de Amalfi', desc: 'Brillante, aromático y bañado por el sol. El limón de Amalfi abre la creación con un impulso jugoso y zesté: menos punzante que el cítrico común, más redondo y maduro, como fruta recién cortada del árbol. Despliega una alegría efervescente desde el inicio.' },
      { id: 'pear', title: 'Pera', desc: 'Crujiente y suavemente dulce, con una transparencia acuosa. La pera aporta una caricia frutal que modera la viveza del limón, haciéndolo más tierno y delicado: la viva sensación de morder una fruta en su punto óptimo.' },
      { id: 'peony', title: 'Peonía', desc: 'Aérea y de pétalos sedosos. La peonía brinda un corazón floral sonrosado y luminoso: delicada y empolvada, como pétalos flotando en la brisa. Concede a Núvol Dolç su cualidad de "nube", elevando la fruta con elegancia.' },
      { id: 'raspberry', title: 'Frambuesa', desc: 'Dulce con un leve toque acidulado. La frambuesa teje un fulgor jugoso a través del corazón floral, evitando que el dulzor se vuelva plano: un guiño fresco, pícaro e irresistible.' },
      { id: 'creme', title: 'Crema (Lactonas y Vainillina)', desc: 'Suave, láctea y acogedora. Las lactonas aportan una textura cremosa, mientras la vainillina la profundiza hacia un sosiego suntuoso. Juntas envuelven las frutas y flores en una caricia reconfortante y refinada.' },
      { id: 'musk', title: 'Almizcle (Exaltolide® y Onestolide)', desc: 'Limpio, suave y pegado a la piel. Exaltolide® y Onestolide se unen para dejar una estela empolvada y serena: el último suspiro de la nube acariciando el cuerpo con infinita ternura.' }
    ],
    FRA: [
      { id: 'amalfiLemon', title: 'Citron d\'Amalfi', desc: 'Lumineux, gorgé d\'huiles essentielles et réchauffé par le soleil. Le citron d\'Amalfi ouvre la composition d\'une envolée juteuse et zestée — moins acide que les agrumes classiques, plus mûr et rond. Il installe d\'emblée une tonalité joyeuse et solaire.' },
      { id: 'pear', title: 'Poire', desc: 'Croquante et tendrement sucrée, empreinte d\'une fraîcheur limpide. La poire apporte une texture fruitée diaphane qui adoucit le citron en une harmonie gourmande et délicate — l\'émotion de croquer un fruit à parfaite maturité.' },
      { id: 'peony', title: 'Pivoine', desc: 'Aérienne et aux pétales délicats. La pivoine déploie un cœur floral aux reflets poudrés et rosés — ni entêtante ni lourde, mais vaporeuse comme des pétales au vent. Elle offre à Núvol Dolç son âme de « nuage », une élévation florale au cœur du fruit.' },
      { id: 'raspberry', title: 'Framboise', desc: 'Douce avec une pointe acidulée pétillante. La framboise distille un éclat fruité et espiègle au cœur floral, préservant la fraîcheur du sillage : la touche malicieuse qui rend la gourmandise inoubliable.' },
      { id: 'creme', title: 'Crème (Lactones & Vanilline)', desc: 'Onctueuse, lactée et chaleureuse. Les lactones apportent une rondeur soyeuse, tandis que la vanilline enrichit l\'accord d\'une douceur enveloppante. Ensemble, elles drapent les fleurs et les fruits d\'un confort velouté et gourmand.' },
      { id: 'musk', title: 'Musc (Exaltolide® & Onestolide)', desc: 'Pur, soyeux et au plus près de la peau. L\'Exaltolide® et l\'Onestolide s\'associent pour sceller le sillage d\'un fini poudré délicat — l\'ultime empreinte du nuage se déposant sur la peau avec une douceur infinie.' }
    ]
  },
  'mirall-prod-7': {
    ENG: [
      { id: 'cedarwood', title: 'Cedarwood', desc: 'Dry, warm, and quietly structured. Cedarwood opens first, casting the initial shadow across the composition — a smooth, woody backbone that keeps the sweetness from ever tipping into candy, setting a serious, dim-lit stage for the florals and vanilla that follow.' },
      { id: 'vanilla', title: 'Vanilla (Vanilla Absolute & Ethyl Vanillin)', desc: 'Rich and resinous, with real depth. Vanilla Absolute brings a dark, boozy warmth right alongside the cedarwood, while Ethyl Vanillin adds a lighter, more familiar sweetness. Together they feel less like dessert and more like something smoldering slowly — vanilla with weight, not just sugar.' },
      { id: 'comorosYlang', title: 'Comoros Ylang Ylang', desc: 'Heady, creamy, and slightly narcotic. Comoros Ylang Ylang blooms through the heart of the composition with a lush, tropical floral richness that borders on intoxicating — full-bodied and warm, it brings a heavy sensuality beneath the dry cedarwood, like flowers opening somewhere just out of the light.' },
      { id: 'magnolia', title: 'Magnolia', desc: 'Soft, lemony, and delicately floral. Magnolia threads through the heart to lighten the ylang\'s heaviness with a fresher, more transparent petal note — a small window of brightness in the middle of the fragrance before it settles back into shadow.' },
      { id: 'whiteChocolate', title: 'White Chocolate', desc: 'Creamy, milky, and quietly indulgent. White chocolate deepens the vanilla in the base into something even richer and more dessert-like, but restrained — closer to melted cocoa butter than candy, adding a soft, gourmand hush.' },
      { id: 'musk', title: 'Musk (Muscone Laevo & Globalide)', desc: 'Warm, animalic, and close to the skin. Muscone Laevo and Globalide combine to bring a natural, velvety musky depth that keeps the sweetness feeling human rather than confected — the final shadow settling over the vanilla, sensual and lingering long after the lights go down.' }
    ],
    CAT: [
      { id: 'cedarwood', title: 'Fusta de Cedre', desc: 'Seca, càlida i d\'estructura noble. El cedre projecta la primera ombra sobre la composició: una columna vertebral afustada que impedeix que la dolçor es torni innocent, arrelant les flors i la vainilla en una atmosfera solemne i de penombra.' },
      { id: 'vanilla', title: 'Vainilla (Absolut de Vainilla i Etil Vainil·lina)', desc: 'Rica i resinosa, amb autèntica profunditat. L\'absolut de vainilla aporta una calidesa fosca i licorosa, mentre l\'etil vainil·lina hi afegeix un toc lluminós: més que un postre, és una combustió lenta de vainilla amb pes i caràcter.' },
      { id: 'comorosYlang', title: 'Ilang-Ilang de les Comores', desc: 'Embriagador, cremós i narcòtic. L\'ilang-ilang de les Comores floreix al cor amb una opulència floral tropical que frega la fascinació absoluta: càlid i corpulent, aporta una sensualitat exuberant sota el cedre, com flors obrint-se a la penombra.' },
      { id: 'magnolia', title: 'Magnòlia', desc: 'Suau, llimonada i delicadament floral. La magnòlia alleugereix la intensitat de l\'ilang amb una nota de pètals fresca i transparent, obrint una finestra de llum abans que la composició torni a l\'ombra.' },
      { id: 'whiteChocolate', title: 'Xocolata Blanca', desc: 'Cremosa, làctia i contingudament indulgent. La xocolata blanca fa la vainilla encara més rica i sumptuosa, però elegant: més a prop de la mantega de cacau fosa que del caramel, afegint un silenci gurmand al cor del perfum.' },
      { id: 'musk', title: 'Mesc (Muscone Laevo i Globalide)', desc: 'Càlid, animal i a flor de pell. Muscone Laevo i Globalide s\'uneixen per aportar una profunditat natural i vellutada que fa que la dolçor se senti humana i carnal: l\'ombra definitiva sobre la vainilla, sensual i eterna quan s\'apaga la llum.' }
    ],
    ESP: [
      { id: 'cedarwood', title: 'Madera de Cedro', desc: 'Seca, cálida y de estructura sobria. El cedro proyecta la primera sombra sobre la creación: un pilar amaderado que frena cualquier exceso dulce, anclando las flores y la vainilla en una atmósfera más madura y tenue.' },
      { id: 'vanilla', title: 'Vainilla (Absoluto de Vainilla y Etil Vainillina)', desc: 'Rica y resinosa, de profunda intensidad. El absoluto de vainilla despliega una calidez oscura y espirituosa, equilibrada por la dulzura aérea de la etil vainillina: una vainilla con cuerpo, misterio y carácter.' },
      { id: 'comorosYlang', title: 'Ylang Ylang de Comoras', desc: 'Embriagador, cremoso y narcótico. El ylang ylang de Comoras florece en el corazón con una exuberancia floral tropical e hipnótica: pleno y cálido, infunde una sensualidad carnal bajo el cedro, como flores que despiertan al caer la noche.' },
      { id: 'magnolia', title: 'Magnolia', desc: 'Suave, alimonada y sutilmente floral. La magnolia aligera la densidad del ylang con una transparencia diáfana, ofreciendo un instante de luz antes de que la fragancia vuelva a cobijarse en la sombra.' },
      { id: 'whiteChocolate', title: 'Chocolate Blanco', desc: 'Cremoso, lácteo y sofisticadamente indulgente. El chocolate blanco funde la vainilla en una dimensión más suntuosa pero contenida: similar a la manteca de cacao pura, sumando una textura sedosa al corazón.' },
      { id: 'musk', title: 'Almizcle (Muscone Laevo y Globalide)', desc: 'Cálido, animal y cercano al cuerpo. Muscone Laevo y Globalide se combinan para aportar una profundidad orgánica y aterciopelada que humaniza el dulzor: la sombra final reposando sobre la vainilla, sensual y persistente tras apagarse las luces.' }
    ],
    FRA: [
      { id: 'cedarwood', title: 'Bois de Cèdre', desc: 'Sec, chaleureux et noblement structuré. Le cèdre projette la première ombre sur la composition — une charpente boisée qui préserve le sillage de toute mièvrerie sucrée, ancrant les fleurs et la vanille dans un registre feutré et obscur.' },
      { id: 'vanilla', title: 'Vanille (Absolu de Vanille & Éthyl Vanilline)', desc: 'Riche et résineuse, dotée d\'une vraie profondeur. L\'absolu de vanille apporte une chaleur sombre et liquoreuse, tandis que l\'éthyl vanilline y superpose une douceur familière : une vanille texturée, noble et envoûtante.' },
      { id: 'comorosYlang', title: 'Ylang-Ylang des Comores', desc: 'Capiteux, crémeux et envoûtant. L\'ylang-ylang des Comores s\'épanouit au cœur sur une opulence florale tropicale saisissante — charnel et chaud, il insuffle une sensualité troublante sous le cèdre, comme des corolles s\'épanouissant à l\'abri du jour.' },
      { id: 'magnolia', title: 'Magnolia', desc: 'Doux, citronné et délicatement floral. Le magnolia allège la puissance de l\'ylang d\'une transparence aérienne, offrant une échappée lumineuse avant que le parfum ne replonge dans l\'obscurité.' },
      { id: 'whiteChocolate', title: 'Chocolat Blanc', desc: 'Onctueux, lacté et sobrement gourmand. Le chocolat blanc sublime la vanille d\'une richesse voluptueuse mais maîtrisée — plus proche du beurre de cacao fondu que de la confiserie, apportant un feutré soyeux au cœur.' },
      { id: 'musk', title: 'Musc (Muscone Laevo & Globalide)', desc: 'Chaud, animal et au contact de la peau. Le Muscone Laevo et le Globalide s\'associent pour insuffler une profondeur organique et veloutée qui donne à la douceur une dimension charnelle — l\'ultime ombre enveloppant la vanille, sensuelle et indélébile.' }
    ]
  },
  'mirall-prod-8': {
    ENG: [
      { id: 'candy', title: 'Candy (Ethyl Maltol)', desc: 'Sweet and instantly nostalgic. Ethyl Maltol opens the composition with a warm, spun-sugar brightness — the scent of candy before you can name which kind, playful and a little dizzying, setting a mood that\'s sweet without yet revealing how dark it\'s about to get.' },
      { id: 'cherryLiqueur', title: 'Cherry Liqueur', desc: 'Boozy, ripe, and faintly intoxicating. Cherry liqueur deepens the opening sweetness into something richer and more adult — less fruit bowl, more fruit steeped in something dark and left to sit. It\'s the note that turns "candy" into "indulgence," heavy and slightly heady.' },
      { id: 'mochi', title: 'Mochi', desc: 'Soft, chewy-sweet, and faintly milky. Mochi brings a doughy, rounded texture to the heart of the composition — not quite gourmand, not quite floral, but something in between that feels comforting and a little strange, like dessert you can\'t quite place.' },
      { id: 'jasmine', title: 'Jasmine (Methyl Jasmonate & Jasmine Sambac)', desc: 'Lush and intoxicatingly white-floral. Methyl Jasmonate and Jasmine Sambac combine to bring a heady, narcotic sweetness that threads through the candied notes above it — floral, but never delicate, adding a sensual weight to the composition\'s center.' },
      { id: 'sandalwood', title: 'Sandalwood', desc: 'Creamy and softly woody. Sandalwood grounds the sweetness with a warm, milky base, keeping the composition from floating away into pure sugar — it\'s the note that gives Cirera Fosca its quiet structure beneath all that indulgence.' },
      { id: 'moss', title: 'IFRA-Compliant Moss', desc: 'Cool, damp, and faintly bitter-green. Moss closes the composition on a shaded, earthbound note — the one moment of restraint in an otherwise decadent scent, pulling the sweetness back down to the ground just as it threatens to become too much.' }
    ],
    CAT: [
      { id: 'candy', title: 'Caramel (Etil Maltol)', desc: 'Dolç i instantàniament nostàlgic. L\'etil maltol obre la composició amb la lluentor del sucre filat: l\'aroma d\'un dolç abans de reconèixer-lo, juganer i vertiginós, creant una atmosfera dolça abans de revelar el seu fons fosc.' },
      { id: 'cherryLiqueur', title: 'Licor de Cirera', desc: 'Licorós, madur i embriagador. El licor de cirera transforma la sortida dolça en quelcom més sumptuós i adult: fruita macerada en licor fosc que converteix el caramel en una indulgència densa i corpòria.' },
      { id: 'mochi', title: 'Motxi', desc: 'Suau, elàstic i subtilment làctic. El motxi aporta una textura arrodonida i empolvorada al cor de la composició: entre gurmand i floral, una sensació reconfortant i enigmàtica, com un dolç difícil d\'oblidar.' },
      { id: 'jasmine', title: 'Gessamí (Metil Jasmonat i Gessamí Sambac)', desc: 'Exuberant i embriagadorament blanc. El metil jasmonat i el gessamí sambac s\'uneixen per aportar una dolçor narcòtica que travessa les notes dolces: floral i opulent, sumant pes sensual al cor.' },
      { id: 'sandalwood', title: 'Sàndal', desc: 'Cremós i suaument afustat. El sàndal arrela la dolçor amb una base làctia i càlida, evitant que es dissolsi en pur sucre: la nota que dona a Cirera Fosca la seva estructura noble sota tanta indulgència.' },
      { id: 'moss', title: 'Molsa Conforme a IFRA', desc: 'Fresca, humida i lleugerament verda amarga. La molsa tanca la composició amb una nota ombrívola i terrosa: l\'instant de contenció en una aroma decadent, arrelant la dolçor just a temps.' }
    ],
    ESP: [
      { id: 'candy', title: 'Caramelo (Etil Maltol)', desc: 'Dulce e instantáneamente nostálgico. El etil maltol abre la composición con un resplandor de azúcar hilado: el aroma del caramelo en la memoria, juguetón y embriagador, insinuando dulzura antes de develar su oscuridad.' },
      { id: 'cherryLiqueur', title: 'Licor de Cereza', desc: 'Espirituoso, maduro y embriagador. El licor de cereza profundiza la dulzura en una dimensión más opulenta y madura: fruta macerada en licor añejo, tornando la golosina en pura indulgencia seductora.' },
      { id: 'mochi', title: 'Mochi', desc: 'Tierno, elástico y ligeramente lácteo. El mochi aporta una textura envolvente y suave al corazón: a medio camino entre lo floral y lo gourmand, reconfortante y enigmático como un manjar inolvidable.' },
      { id: 'jasmine', title: 'Jazmín (Jasmonato de Metilo y Jazmín Sambac)', desc: 'Exuberante e intensamente blanco-floral. El jasmonato de metilo y el jazmín sambac se unen para aportar una dulzura narcótica y carnal que atraviesa el acorde dulce con peso y magnetismo.' },
      { id: 'sandalwood', title: 'Sándalo', desc: 'Cremoso y suavemente amaderado. El sándalo asienta el dulzor con una base cálida y láctea, impidiendo que derive en mero azúcar: la nota que confiere a Cirera Fosca su sobria arquitectura.' },
      { id: 'moss', title: 'Musgo Conforme a IFRA', desc: 'Fresco, húmedo y sutilmente verde amargo. El musgo cierra la composición con una nota umbría y mineral: el contrapunto de sobriedad en un perfume decadente, anclando el dulzor en la tierra.' }
    ],
    FRA: [
      { id: 'candy', title: 'Friandise (Éthyl Maltol)', desc: 'Suave et immédiatement nostalgique. L\'éthyl maltol illumine l\'envolée d\'un éclat de sucre filé — le parfum d\'une confiserie d\'enfance, espiègle et enivrant, installant une douceur gourmande avant de révéler ses mystères sombres.' },
      { id: 'cherryLiqueur', title: 'Liqueur de Cerise', desc: 'Corsée, mûre et enivrante. La liqueur de cerise densifie la douceur initiale en un accord sombre et racé — un fruit charnu infusé dans un élixir ambré, transformant la gourmandise en une volupté capiteuse.' },
      { id: 'mochi', title: 'Mochi', desc: 'Tendre, poudré et délicatement lacté. Le mochi apporte une texture fondante et singulière au cœur de la création — à la frontière du floral et du gourmand, réconfortant et mystérieux.' },
      { id: 'jasmine', title: 'Jasmin (Jasmonate de Méthyle & Jasmin Sambac)', desc: 'Opulent et enivrant. Le jasmonate de méthyle et le jasmin sambac unissent leurs forces pour diffuser une douceur narcotique et magnétique — une floraison blanche et sensuelle au cœur du parfum.' },
      { id: 'sandalwood', title: 'Santal', desc: 'Onctueux et délicatement boisé. Le bois de santal assoit la gourmandise sur une base lactée et chaleureuse — offrant à Cirera Fosca sa structure secrète et feutrée sous l\'opulence du fruit.' },
      { id: 'moss', title: 'Mousse Conforme à l\'IFRA', desc: 'Fraîche, humide et délicatement amère. La mousse scelle la création sur une touche végétale et minérale — un instant d\'élégante retenue ancrant l\'opulence gourmande dans la terre.' }
    ]
  },
  'mirall-prod-9': {
    ENG: [
      { id: 'mandarin', title: 'Red Mandarin', desc: 'Juicy and warm, with a sunlit sweetness. Red mandarin opens the composition on a bright, inviting citrus note — less sharp than lemon or lime, more rounded and golden, like the first light reaching into a sheltered cove at midday.' },
      { id: 'aldehydes', title: 'Aldehydes', desc: 'Sparkling and diffusive. Aldehydes lift the opening into something almost weightless, a clean, effervescent shimmer that sits above the citrus like light scattering across the surface of still water — bright, airy, and quietly electric.' },
      { id: 'orris', title: 'Orris Butter', desc: 'Powdery, cool, and refined. Orris butter brings a soft, suede-like texture to the heart of the composition, tempering the brightness above it with something quieter and more grounded — the hush of shade just past the cove\'s entrance.' },
      { id: 'orangeFlower', title: 'Tunisian Orange Flower Absolute', desc: 'Warm, honeyed, and delicately indolic. Orange flower absolute deepens the floral heart with a rich, slightly narcotic sweetness — less crisp than neroli, more sun-steeped and languid, like blossoms warming slowly in a sheltered corner.' },
      { id: 'musk', title: 'White Musk Accord', desc: 'Soft and close to the skin. The musk wraps the composition in a clean, velvety warmth, holding the brighter notes steady as they settle — quiet, comforting, and long-lasting, like the stillness that gathers once you\'re finally out of the wind.' },
      { id: 'vetiver', title: 'Vetiver SFE', desc: 'Dry, earthy, and quietly rooted. Vetiver extracted via supercritical fluid extraction brings a clean, grassy depth to the base — less smoky than traditional vetiver, more refined and dry, anchoring the composition in something grounded and real.' }
    ],
    CAT: [
      { id: 'mandarin', title: 'Mandarina Vermella', desc: 'Sucosa i càlida, amb una dolçor assolellada. La mandarina vermella obre la composició amb una nota cítrica acollidora: més rodona i daurada que la llimona, com la primera llum que penetra en una cala protegida al migdia.' },
      { id: 'aldehydes', title: 'Aldehids', desc: 'Centellejants i difusius. Els aldehids eleven la sortida cap a una ingravidesa pura, una resplendor neta i efervescent que flota sobre els cítrics com la llum que es dispersa sobre l\'aigua en calma: aèria i elèctrica.' },
      { id: 'orris', title: 'Mantega d\'Orris', desc: 'Empolvorada, fresca i refinada. La mantega d\'orris aporta una textura sedosa de camussa al cor de la fragància, temperant la llum amb una presència serena: la fresca ombra just en passar l\'entrada de la cala.' },
      { id: 'orangeFlower', title: 'Absolut de Flor de Taronger de Tunísia', desc: 'Càlid, melós i subtilment indòlic. L\'absolut de flor de taronger aprofundeix el cor amb una dolçor rica i narcòtica: menys cruixent que el neroli, més assolellada i lànguida, com flors escalfant-se en un racó arrecerat.' },
      { id: 'musk', title: 'Acord de Mesc Blanc', desc: 'Suau i a tocar de la pell. El mesc embolcalla la composició d\'una calidesa neta i vellutada, sostenint les notes lluminoses mentre s\'assenten: silenciós, reconfortant i durador, com la calma un cop s\'ha fugit del vent.' },
      { id: 'vetiver', title: 'Vetiver SFE', desc: 'Sec, terrós i seriosament arrelat. El vetiver obtingut per extracció supercrítica aporta una profunditat vegetal i neta al fons: menys fumat que el tradicional, més refinat i sec, arrelant la fragància en quelcom pur i autèntic.' }
    ],
    ESP: [
      { id: 'mandarin', title: 'Mandarina Roja', desc: 'Jugosa y cálida, con un dulzor bañado por el sol. La mandarina roja abre la composición con una nota cítrica luminosa: más redonda y dorada que el limón, como la luz colándose en una cala resguardada al mediodía.' },
      { id: 'aldehydes', title: 'Aldehídos', desc: 'Centelleantes y difusivos. Los aldehídos elevan la salida hacia una ligereza ingrávida, un destello limpio y efervescente que planea sobre los cítricos como la luz danzando sobre aguas tranquilas.' },
      { id: 'orris', title: 'Manteca de Lirio', desc: 'Empolvada, fresca y distinguida. La manteca de orris aporta una textura suave de ante al corazón, templando la luminosidad con sosiego: la sombra apacible que acoge al cruzar el umbral de la cala.' },
      { id: 'orangeFlower', title: 'Absoluto de Flor de Azahar de Túnez', desc: 'Cálido, meloso y sutilmente indólico. El absoluto de azahar profundiza el corazón con un dulzor rico y narcótico: más soleado y pausado que el neroli, como pétalos tibios al abrigo del viento.' },
      { id: 'musk', title: 'Acorde de Almizcle Blanco', desc: 'Suave y a flor de piel. El almizcle envuelve la composición en una calidez limpia y aterciopelada, estabilizando las notas altas: sereno, reconfortante y prolongado, como la calma al resguardo del viento.' },
      { id: 'vetiver', title: 'Vetiver SFE', desc: 'Seco, terroso y noblemente enraizado. El vetiver extraído con fluidos supercríticos aporta una hondura herbácea y limpia al fondo: menos ahumado que el vetiver clásico, más elegante y puro, fijando la esencia a la tierra.' }
    ],
    FRA: [
      { id: 'mandarin', title: 'Mandarine Rouge', desc: 'Juteuse et chaleureuse, dotée d\'une douceur solaire. La mandarine rouge ouvre la création sur un éclat d\'agrumes bienveillant — plus rond et doré que le citron, telle la première lumière pénétrant dans une crique abritée.' },
      { id: 'aldehydes', title: 'Aldéhydes', desc: 'Pétillants et diffusifs. Les aldéhydes insufflent une apesanteur lumineuse à l\'envolée, un miroitement pur flottant au-dessus des agrumes tel le soleil sur une eau paisible — aérien et vibrant.' },
      { id: 'orris', title: 'Beurre d\'Iris', desc: 'Poudré, frais et précieux. Le beurre d\'iris confère une texture veloutée de daim au cœur du parfum, nuançant la clarté initiale d\'une quiétude élégante — la fraîcheur de l\'ombre à l\'entrée de la crique.' },
      { id: 'orangeFlower', title: 'Absolu de Fleur d\'Oranger de Tunisie', desc: 'Chaud, miellé et délicatement suave. L\'absolu de fleur d\'oranger enrichit le cœur d\'une douceur solaire et languide — plus enveloppant que le néroli, telles des corolles réchauffées dans un recoin abrité.' },
      { id: 'musk', title: 'Accord Musc Blanc', desc: 'Doux et intime. Le musc drape la composition d\'une tiédeur veloutée et pure, retenant les notes solaires lors du séchage — apaisant, réconfortant et durable, comme la quiétude une fois à l\'abri du vent.' },
      { id: 'vetiver', title: 'Vétiver SFE', desc: 'Sec, terreux et noblement racé. Le vétiver extrait par fluide supercritique insuffle une profondeur herbacée et pure au fond — moins fumé que le vétiver classique, plus épuré, ancrant la création avec authenticité.' }
    ]
  },
  'mirall-prod-10': {
    ENG: [
      { id: 'tuberose', title: 'Tuberose Absolute', desc: 'Rich, waxy, and intensely narcotic. Tuberose arrives right at the opening alongside the green notes and lingers throughout the entire composition — a heavy, almost creamy white floral that feels less like a single flower and more like an entire garden exhaling at once, intoxicating and impossible to ignore.' },
      { id: 'greenNotes', title: 'Green Notes', desc: 'Sharp and freshly cut. The green opening sparks alongside the tuberose with a stem-snapped brightness — a reminder that this is a living garden, not a bouquet, grounding the tuberose\'s richness in something real and slightly wild.' },
      { id: 'apricot', title: 'Apricot', desc: 'Soft, ripe, and gently fruited. Apricot brings a warm, velvety sweetness to the top of the composition — not sharp or juicy like citrus, but rounded and skin-like, the fruit equivalent of dusk light settling over the garden.' },
      { id: 'magnolia', title: 'Magnolia Heart', desc: 'Lemony, delicate, and precisely rendered. This magnolia is fractionally distilled — a refining process that isolates only its most luminous, transparent facets, leaving behind the heavier, waxier notes that can weigh a floral down. What remains is pure light: a soft, petal-thin brightness that tempers tuberose\'s intensity without ever competing with it, giving the heart clarity instead of density.' },
      { id: 'creme', title: 'Crème (Lactones & Vanillin)', desc: 'Soft and milky, with a gentle sweetness. Lactones and vanillin wrap the florals in a creamy hush, blurring their edges into something warmer and more skin-close — dessert-like, but restrained, like petals dipped in something rich rather than sugared.' },
      { id: 'musk', title: 'Musk (Sublimolide™ & White Musks)', desc: 'Clean, soft, and enveloping. The musk blend holds the entire composition together at the base, wrapping the heady florals in something quiet and lingering — the scent equivalent of a garden settling into stillness as the night goes fully dark.' }
    ],
    CAT: [
      { id: 'tuberose', title: 'Absolut de Nard', desc: 'Ric, cerós i intensament narcòtic. El nard és el cor al voltant del qual es construeix aquesta fragància: una flor blanca sumptuosa i cremosa que sembla menys una flor solitària i més un jardí sencer exhalant a la vegada, embriagador i magnètic.' },
      { id: 'greenNotes', title: 'Notes Verdes', desc: 'Nítides i de tiges fresques. La sortida verda aporta una resplendor vegetal abans que arribin les flors opulentes: el recordatori d\'un jardí viu i salvatge, arrelant la riquesa del nard en la natura autèntica.' },
      { id: 'apricot', title: 'Albercoc', desc: 'Suau, madur i vellutat. L\'albercoc aporta una dolçor càlida al capdamunt de la composició: no àcida com els cítrics, sinó arrodonida i de segona pell, l\'equivalent fruital del capvespre caient sobre el jardí.' },
      { id: 'magnolia', title: 'Cor de Magnòlia', desc: 'Llimonada, delicada i d\'una puresa exquisida. Aquesta magnòlia es destil·la fraccionadament per aïllar només les seves facetes més lluminoses i transparents, deixant de banda les notes més denses. El que queda és pura llum: una brillantor suau de pètals que tempera la intensitat del nard donant-li claredat.' },
      { id: 'creme', title: 'Crema (Lactones i Vainil·lina)', desc: 'Suau i làctia, amb una dolçor assossegada. Les lactones i la vainil·lina embolcallen les flors en un mantell cremós, difuminant els seus contorns cap a una intimitat càlida: com pètals banyats en una riquesa noble i suau.' },
      { id: 'musk', title: 'Mesc (Sublimolide™ i Mescs Blancs)', desc: 'Net, suau i envoltant. La barreja de mescs manté unida tota la composició a la base, embolcallant les flors en una presència silenciosa i perdurable: l\'aroma d\'un jardí en repòs quan la nit es fa completa.' }
    ],
    ESP: [
      { id: 'tuberose', title: 'Absoluto de Nardo', desc: 'Rico, ceroso e intensamente narcótico. El nardo es el corazón sobre el que gira esta fragancia: un acorde floral blanco opulento y cremoso que evoca un jardín entero exhalando al unísono, cautivador e imposible de ignorar.' },
      { id: 'greenNotes', title: 'Notas Verdes', desc: 'Frescas y de tallos vivos. La apertura verde brinda un destello vegetal nítido antes de las flores más densas: el recordatorio de un jardín vivo y agreste, enraizando la riqueza del nardo en la tierra.' },
      { id: 'apricot', title: 'Albaricoque', desc: 'Suave, maduro y aterciopelado. El albaricoque aporta una dulzura cálida a la salida: no punzante como el cítrico, sino redonda y carnal, como la luz del ocaso posándose sobre el jardín.' },
      { id: 'magnolia', title: 'Corazón de Magnolia', desc: 'Alimonada, delicada y nítidamente refinada. Esta magnolia se destila de forma fraccionada para conservar solo sus facetas más luminosas y diáfanas. Lo que permanece es pura luz: un halo delicado de pétalos que modera la fuerza del nardo aportándole claridad.' },
      { id: 'creme', title: 'Crema (Lactonas y Vainillina)', desc: 'Suave y láctea, de dulzura delicada. Las lactonas y la vainillina abrazan las flores en un susurro cremoso, difuminando sus perfiles hacia algo más íntimo: como pétalos bañados en una suntuosidad refinada.' },
      { id: 'musk', title: 'Almizcle (Sublimolide™ y Almizcles Blancos)', desc: 'Limpio, suave y envolvente. La mezcla de almizcles sostiene toda la creación en la base, arropando las flores en una calma duradera: la viva estela de un jardín en silencio al caer la noche cerrada.' }
    ],
    FRA: [
      { id: 'tuberose', title: 'Absolu de Tubéreuse', desc: 'Riche, cireux et intensément narcotique. La tubéreuse est le cœur battant de cette création — une fleur blanche crémeuse et opulente qui ressemble moins à une fleur isolée qu\'à un jardin entier exhalant son parfum dans la nuit.' },
      { id: 'greenNotes', title: 'Notes Vertes', desc: 'Vives et fraîchement coupées. L\'envolée végétale offre un éclat de sève fraîche avant l\'éclosion des fleurs opulentes — rappelant qu\'il s\'agit d\'un jardin vivant et sauvage, ancrant la tubéreuse dans une vérité végétale.' },
      { id: 'apricot', title: 'Abricot', desc: 'Doux, mûr et velouté. L\'abricot apporte une rondeur chaleureuse en tête — non pas vive comme un agrume, mais soyeuse et tactile, l\'équivalent fruité de la lumière du crépuscule sur le jardin.' },
      { id: 'magnolia', title: 'Cœur de Magnolia', desc: 'Citronné, délicat et ciselé avec précision. Ce magnolia est issu d\'une distillation fractionnée qui n\'isole que ses facettes les plus lumineuses et diaphanes. Il n\'en reste que la pure lumière : un éclat soyeux de pétales tempérant l\'intensité de la tubéreuse pour lui offrir de la clarté.' },
      { id: 'creme', title: 'Crème (Lactones & Vanilline)', desc: 'Onctueuse et lactée, d\'une douceur feutrée. Les lactones et la vanilline enveloppent les fleurs d\'une aura crémeuse, adoucissant leurs contours en une caresse intime — tels des pétales plongés dans un baume précieux.' },
      { id: 'musk', title: 'Musc (Sublimolide™ & Muscs Blancs)', desc: 'Pur, soyeux et enveloppant. L\'accord de muscs structure toute la composition en fond, drapant les fleurs d\'une présence paisible et durable — le souffle d\'un jardin s\'apaisant alors que la nuit devient totale.' }
    ]
  },
  default: {
    ENG: [
      { id: 'musks', title: 'Musks', desc: 'Clean, soft, and sensual notes bringing quiet sophistication to fragrances.' },
      { id: 'sweetPea', title: 'Sweet pea', desc: 'Delicate, honeyed floral note from Mediterranean climbing plants.' },
      { id: 'centifoliaRose', title: 'Centifolia Rose', desc: 'Rich, honeyed May rose bringing absolute elegance to floral accords.' }
    ],
    CAT: [
      { id: 'musks', title: 'Mescs', desc: 'Notes netes, suaus i sensuals que aporten una sofisticació serena.' },
      { id: 'sweetPea', title: 'Pèsol d\'Olor', desc: 'Nota floral melosa i delicada característica del camp mediterrani.' },
      { id: 'centifoliaRose', title: 'Rosa Centifòlia', desc: 'Rosa de maig rica i melosa que aporta elegància absoluta als acords florals.' }
    ],
    ESP: [
      { id: 'musks', title: 'Almizcles', desc: 'Notas limpias, suaves y sensuales que aportan distinción serena.' },
      { id: 'sweetPea', title: 'Guisante de Olor', desc: 'Aroma floral dulce y delicado propio de plantas mediterráneas.' },
      { id: 'centifoliaRose', title: 'Rosa Centifolia', desc: 'Rosa de mayo rica y melosa que confiere máxima elegancia.' }
    ],
    FRA: [
      { id: 'musks', title: 'Muscs', desc: 'Notes pures, douces et sensuelles conférant une sophistication feutrée.' },
      { id: 'sweetPea', title: 'Pois de Senteur', desc: 'Note florale miellée et délicate de plantes grimpantes méditerranéennes.' },
      { id: 'centifoliaRose', title: 'Rose Centifolia', desc: 'Rose de mai somptueuse apportant une élégance absolue au bouquet.' }
    ]
  }
};

export const getTranslatedDescription = (productId, lang, fallback) => {
  if (PRODUCT_DESCRIPTIONS[productId] && PRODUCT_DESCRIPTIONS[productId][lang]) {
    return PRODUCT_DESCRIPTIONS[productId][lang];
  }
  return fallback || '';
};

export const getTranslatedNotesData = (productId, lang) => {
  if (PRODUCT_NOTES_I18N[productId] && PRODUCT_NOTES_I18N[productId][lang]) {
    return PRODUCT_NOTES_I18N[productId][lang];
  }
  return (PRODUCT_NOTES_I18N[productId] && PRODUCT_NOTES_I18N[productId].ENG) || null;
};

export const getTranslatedHighlights = (productId, lang) => {
  const prodGroup = COMPOSITION_HIGHLIGHTS_I18N[productId] || COMPOSITION_HIGHLIGHTS_I18N.default;
  if (prodGroup && prodGroup[lang]) {
    return prodGroup[lang];
  }
  return prodGroup?.ENG || COMPOSITION_HIGHLIGHTS_I18N.default.ENG;
};


