export interface ContentTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ContentBlock {
  type: "paragraph" | "heading" | "quote" | "image" | "list" | "table" | "download" | "cta";
  value?: string;
  level?: 2 | 3;
  author?: string;
  caption?: string;
  items?: string[];
  ordered?: boolean;
  table?: ContentTable;
  href?: string;
  buttonLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export interface Author {
  name: string;
  role: string;
  avatar: string;
  type: "Organization" | "Person";
  url?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  slug: string;
  category: "Quality & Lab Testing" | "Carrier Oils" | "Candle & Soap";
  relatedCategories: string[];
  date: string;
  updatedAt: string;
  readTime: string;
  excerpt: string;
  mainImage: string;
  mainImageAlt: string;
  author: Author;
  content: ContentBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "How to Test the Purity of Essential Oils: GC/MS Analysis & COA Verification Guide",
    seoTitle: "How to Test Essential Oil Purity: GC/MS",
    metaDescription:
      "Learn how cosmetic brands and buyers verify 100% pure essential oils using GC/MS chromatography, refractive index, and COA lab benchmarks.",
    slug: "how-to-test-essential-oil-purity-gc-ms-guide",
    category: "Quality & Lab Testing",
    relatedCategories: ["essential-oils", "aroma-chemicals", "traditional-extracts"],
    date: "2025-01-15",
    updatedAt: "2026-12-01",
    readTime: "8 min read",
    excerpt:
      "Learn how professional cosmetic manufacturers and B2B buyers authenticate 100% pure essential oils using Gas Chromatography-Mass Spectrometry (GC/MS) and Certificate of Analysis (COA) benchmarks.",
    mainImage: "/images/blog/gc-ms-essential-oil-purity-testing.webp",
    mainImageAlt:
      "Amber essential oil bottles beside chromatography vials and laboratory pipette for GC/MS purity testing at Soham Enterprises Mumbai",
    author: {
      name: "Soham Enterprises Quality & Formulation Desk",
      role: "GC/MS & COA Lab Verification",
      avatar: "/logo.png",
      type: "Organization",
      url: "https://sohamenterprises.vercel.app",
    },
    content: [
      {
        type: "paragraph",
        value:
          "For commercial cosmetic formulators, perfumers, Ayurvedic manufacturers, and contract packagers in India, verifying the botanical and chemical purity of essential oils before scaling production is critical. Unregulated bulk markets frequently suffer from synthetic aroma chemical spiking, hidden carrier oil dilution, and mislabeled botanical species. Whether you are qualifying a 1 kg R&D trial of [Ajowain Oil](/products/ajowain-oil) or procuring 25 kg drums of [Tea Tree Oil](/products/tea-tree-oil) for an acne skincare line, knowing how to audit Gas Chromatography-Mass Spectrometry (GC/MS) reports and batch Certificates of Analysis (COA) protects your brand against stability failures, skin sensitization claims, and regulatory non-compliance.",
      },
      {
        type: "heading",
        level: 2,
        value: "Why Sensory & Paper Blotter Tests Are Not Enough for B2B Sourcing",
      },
      {
        type: "paragraph",
        value:
          "Traditional buyers often rely on the paper strip evaporation test or visual viscosity checks to judge an essential oil. While a paper blotter test can reveal heavy non-volatile vegetable oil adulteration (which leaves a greasy ring after 24 hours), it cannot detect sophisticated adulteration. Modern adulterators routinely blend cheaper rectified fractions, synthetic linalool, dipropylene glycol (DPG), or nature-identical terpenes that evaporate cleanly and mimic natural top notes.",
      },
      {
        type: "paragraph",
        value:
          "To prevent batch-to-batch inconsistency in emulsified creams, cold-process soaps, or pharmaceutical balms, procurement teams should always cross-check physical constants on a lot-specific COA alongside a full GC/MS chemical profile before approving a supplier from our [full wholesale catalog](/products).",
      },
      {
        type: "heading",
        level: 2,
        value: "What is Gas Chromatography-Mass Spectrometry (GC/MS)?"
      },
      {
        type: "paragraph",
        value:
          "GC/MS is the analytical gold standard for essential oil authentication. The test works in two sequential stages inside a capillary column instrument. First, **Gas Chromatography (GC)** vaporizes a micro-sample of the oil and pushes it through a coated silica column using an inert carrier gas such as helium. Each volatile constituent travels at a different speed depending on its boiling point and polarity, emerging at a characteristic Retention Time (RT).",
      },
      {
        type: "paragraph",
        value:
          "Second, the **Mass Spectrometer (MS)** ionizes each separated compound as it exits the column and fragments it into an exact molecular mass spectrum. Comparing those mass spectra against international reference libraries (such as NIST and Adams) reveals the exact percentage of every major and trace constituent. For example, authentic steam-distilled [Lavender Oil](/products/lavender-oil) (*Lavandula angustifolia*) exhibits balanced linalool (20–45%) and linalyl acetate (25–46%) with low camphor (<1.5%). An unexpected spike in synthetic linalyl acetate or elevated camphor immediately flags lavandin substitution or synthetic blending.",
      },
      {
        type: "quote",
        value:
          "A high-purity essential oil never hides behind vague trade names; its botanical authenticity is indisputably proven by its chemical fingerprint on a gas chromatogram and its lot-specific COA.",
        author: "Soham Enterprises Quality & Formulation Desk",
      },
      {
        type: "heading",
        level: 2,
        value: "Sample Redacted COA & GC/MS Breakdown Table (Reference Lot)",
      },
      {
        type: "paragraph",
        value:
          "Below is a representative redacted COA and GC/MS breakdown illustrating the exact physico-chemical fields and chromatographic marker peaks B2B buyers should inspect on every commercial shipment—whether sourcing calming [Lavender Oil](/products/lavender-oil), high-citral [Lemongrass Oil](/products/lemongrass-oil), or thymol-rich [Ajowain Oil](/products/ajowain-oil).",
      },
      {
        type: "table",
        caption: "Redacted Reference COA & GC/MS Summary — Steam-Distilled Lavender Oil (Batch # SE-LAV-2026-XX | Expiry: Oct 2029)",
        table: {
          headers: [
            "Test Parameter / Marker",
            "Benchmark Range",
            "Observed Lot Result",
            "Batch Metadata / Verification Notes",
          ],
          rows: [
            [
              "**Batch # & Shelf Life**",
              "36 Months (Sealed Amber/HDPE)",
              "SE-LAV-2026-XX | Exp: 10/2029",
              "Lot-traceable label matched to drum seal",
            ],
            [
              "**Refractive Index (20 °C)**",
              "1.4570 – 1.4660",
              "1.4612",
              "Passes; rules out mineral oil or glycol dilution",
            ],
            [
              "**Specific Gravity (20 °C)**",
              "0.878 – 0.892",
              "0.884",
              "Confirms density within ISO 3515 harvest limits",
            ],
            [
              "**Optical Rotation (20 °C)**",
              "-12.5° to -5.0°",
              "-8.4°",
              "Proves natural chiral isomer vs. racemic synthetics",
            ],
            [
              "**Linalyl Acetate (Peak %)**",
              "25.0% – 46.0%",
              "36.42% (RT 24.18 min)",
              "Primary ester governing sweet floral aroma",
            ],
            [
              "**Linalool (Peak %)**",
              "20.0% – 45.0%",
              "31.85% (RT 16.84 min)",
              "Core monoterpene alcohol marker",
            ],
            [
              "**Terpinen-4-ol & Ocimene**",
              "0.1% – 8.0% / 1.0% – 10.0%",
              "2.94% / 4.12%",
              "Natural co-markers confirming whole-plant distillation",
            ],
            [
              "**Camphor (Adulteration Check)**",
              "< 1.5%",
              "0.42% (RT 18.54 min)",
              "Pass; confirms no cheaper lavandin extension",
            ],
          ],
        },
      },
      {
        type: "download",
        value: "Download Sample Redacted COA & GC/MS Reference Sheet (PDF)",
        caption:
          "Inspect a complete single-page sample Certificate of Analysis & GC/MS peak report formatting template issued for B2B compliance and QA teams.",
        href: "/docs/sample-coa-gcms-lavender-oil.pdf",
        buttonLabel: "Download Sample COA PDF",
      },
      {
        type: "heading",
        level: 2,
        value: "5 Critical Red Flags When Reviewing a Supplier's COA & GC/MS",
      },
      {
        type: "list",
        value: "QA Procurement Audit Checklist",
        items: [
          "**Generic or Undated Reports**: Reject COAs missing a matching Batch Number, manufacturing date, and re-test/expiry date. Every harvest shifts slightly in ester and terpene ratios.",
          "**Zero Chiral / Optical Rotation Data**: Synthetic linalool or synthetic menthol is racemic (0° optical rotation), whereas steam-distilled botanical oils bend polarized light consistently.",
          "**Suspiciously Flat Peak Totals**: Natural essential oils contain dozens of minor sesquiterpenes and trace esters (0.05%–0.5%). A chromatogram showing only 3–4 huge peaks totaling 99% indicates a reconstituted fragrance blend.",
          "**Missing Flash Point & Solubility Specs**: For export airfreight, candle pouring, and hydro-alcoholic perfumery, closed-cup flash point and 70%–90% ethanol solubility prevent costly manufacturing defects.",
          "**Missing Botanical Latin Binomial**: Common names like 'Tea Tree' or 'Cinnamon' are ambiguous; always verify *Melaleuca alternifolia* on [Tea Tree Oil](/products/tea-tree-oil) or *Trachyspermum ammi* on [Ajowain Oil](/products/ajowain-oil).",
        ],
      },
      {
        type: "heading",
        level: 2,
        value: "Storage, Headspace & Retest Intervals After Receiving Bulk Lots",
      },
      {
        type: "paragraph",
        value:
          "Even a 100% pure, GC/MS-verified essential oil can oxidize if stored improperly after delivery. Monoterpene-rich citrus and pine oils degrade rapidly when exposed to oxygen, heat, and UV light, forming oxidized peroxides that raise peroxide value and lower refractive index. Keep commercial stocks sealed in amber glass, lacquered aluminum, or fluorinated HDPE containers at 15–20 °C, purge partial 25 kg or 180 kg drums with dry nitrogen where possible, and re-verify specific gravity and odor profile every 12 months before large production batches.",
      },
      {
        type: "heading",
        level: 2,
        value: "Flagship Lab-Tested Oils & Mumbai Wholesale Dispatch",
      },
      {
        type: "paragraph",
        value:
          "At Soham Enterprises in Kalbadevi, Mumbai, our quality desk validates incoming distillation lots before repackaging into 500 ml / 1 kg trial bottles, 5 kg HDPE carboys, and 25 kg / 180 kg commercial drums. Whether your formulation team needs antimicrobial [Tea Tree Oil](/products/tea-tree-oil) (high terpinen-4-ol, low 1,8-cineole), high-thymol [Ajowain Oil](/products/ajowain-oil) for pharmaceutical balms, or [Lemongrass Oil](/products/lemongrass-oil) standardized for citral strength, you can explore all grades in our [Pure Essential Oils category hub](/products/category/essential-oils).",
      },
      {
        type: "paragraph",
        value:
          "Need direct pickup or same-day courier samples in Mumbai? Review our local dispatch options on our [Essential Oil Supplier in Mumbai](/essential-oil-supplier-mumbai) hub, or submit your SKU list below for batch-specific COA, MSDS, and TDS documents.",
      },
      {
        type: "cta",
        value: "Request Sample COA / Bulk Quote",
        caption:
          "Get batch-specific COA, MSDS, and wholesale tier pricing (500 ml trial to 180 kg drums) directly from our Kalbadevi, Mumbai desk.",
        href: "/#contact",
        buttonLabel: "Request Sample COA / Bulk Quote",
        secondaryHref: "/products",
        secondaryLabel: "Browse Full Catalog",
      },
    ],
  },
  {
    id: "2",
    title: "Top 7 Cold-Pressed Carrier Oils for Ayurvedic Cosmetics & Skincare Formulations",
    seoTitle: "Top 7 Cold-Pressed Carrier Oils Guide",
    metaDescription:
      "Compare 7 cold-pressed bulk carrier oils—Jojoba, Argan, Sweet Almond, Rosehip, Black Seed & more—for Ayurvedic skincare and hair formulations.",
    slug: "top-carrier-oils-for-ayurvedic-cosmetics-formulation",
    category: "Carrier Oils",
    relatedCategories: ["carrier-oils", "traditional-extracts"],
    date: "2025-01-20",
    updatedAt: "2026-12-01",
    readTime: "9 min read",
    excerpt:
      "Compare 7 cold-pressed bulk carrier oils—Golden Jojoba, Moroccan Argan, Sweet Almond, Rosehip, Black Seed, Apricot Kernel, and Avocado—for Ayurvedic skincare and hair formulations.",
    mainImage: "/images/blog/cold-pressed-carrier-oils-ayurvedic.webp",
    mainImageAlt:
      "Golden cold-pressed carrier oil bottles with almonds, dried rosehips, and botanical seeds on travertine marble",
    author: {
      name: "Soham Enterprises Quality & Formulation Desk",
      role: "Botanical Formulation Advisory",
      avatar: "/logo.png",
      type: "Organization",
      url: "https://sohamenterprises.vercel.app",
    },
    content: [
      {
        type: "paragraph",
        value:
          "While steam-distilled essential oils deliver concentrated aromatic and therapeutic actives, carrier oils form 80% to 98% of facial serums, Ayurvedic tailams, hair elixirs, cleansing balms, and body lotions. Choosing the wrong lipid base—such as solvent-refined oil stripped of tocopherols or a heavy comedogenic oil in an acne serum—rapidly causes rancidity, greasiness, or consumer breakouts. Sourcing expeller cold-pressed carrier oils from our [Cold-Pressed Carrier Oils catalog](/products/category/carrier-oils) preserves heat-sensitive polyphenols, phytosterols, and essential fatty acids needed for clean-label performance.",
      },
      {
        type: "heading",
        level: 2,
        value: "The 7 Essential Cold-Pressed Carrier Oils for Cosmetic & Ayurvedic Formulators",
      },
      {
        type: "paragraph",
        value:
          "Below is a formulation breakdown of the seven highest-performing cold-pressed vegetable oils and liquid waxes stocked in bulk at our Mumbai warehouse, covering fatty acid profiles, comedogenic ratings (0–5 scale), and ideal commercial applications.",
      },
      {
        type: "list",
        value: "7 Formulator-Grade Cold-Pressed Carrier Oils",
        items: [
          "**1. [Golden Jojoba Oil](/products/jojoba-oil) (*Simmondsia chinensis*)**: Technically a liquid wax ester closely mirroring human sebum, Jojoba carries a comedogenic rating of 2 and extraordinary oxidative stability (24+ months without preservatives). It anchors non-greasy facial oils, beard serums, and natural oil cleansers.",
          "**2. [Virgin Argan Oil](/products/argan-oil) (*Argania spinosa*)**: Prized as 'Liquid Gold', cold-pressed Moroccan Argan is rich in oleic acid (43–49%), linoleic acid (29–36%), squalene, and gamma-tocopherol. With a comedogenic rating of 0, it shines in frizz-control hair serums, cuticle oils, and barrier-repair creams.",
          "**3. [Sweet Almond Oil](/products/almond-oil-5) (*Prunus amygdalus dulcis*)**: A classic Ayurvedic emollient (*Badam Rogan*) high in oleic acid (62–86%) and Vitamin E. Its smooth slip and mild nutty profile make it the preferred base for baby massage oils, body lotions, and herbal macerations.",
          "**4. [Rosehip Seed Oil](/products/rose-hip) (*Rosa canina* / *Rosa rubiginosa*)**: Loaded with alpha-linolenic acid (Omega-3), linoleic acid (Omega-6), and natural trans-retinoic acid precursors, Rosehip targets hyperpigmentation, post-acne marks, and mature night serums with a light, dry-touch finish (rating 1).",
          "**5. [Black Seed / Kalonji Oil](/products/kalonji-oil) (*Nigella sativa*)**: An Ayurvedic and Unani scalp-care powerhouse rich in thymoquinone and linoleic acid. Formulators blend Kalonji at 5–20% into anti-hair-fall oils, scalp tonics, and soothing antimicrobial balms.",
          "**6. [Apricot Kernel Oil](/products/apricot-oil) (*Prunus armeniaca*)**: Lightweight, hypoallergenic, and rich in oleic and linoleic acids plus Vitamin A, cold-pressed Apricot Kernel absorbs rapidly without tackiness. It is ideal for sensitive-skin facial emulsions, under-eye roll-ons, and spa massage blends.",
          "**7. [Avocado Oil](/products/avocado-oil) (*Persea americana*)**: A deeply penetrating, lecithin- and phytosterol-dense oil rich in oleic and palmitoleic acids. Cold-pressed Avocado excels in intensive hair masks, cracked-heel salves, winter body butters, and rich cold-process superfatted soaps.",
        ],
      },
      {
        type: "heading",
        level: 2,
        value: "7-Oil Comparison Matrix: Fatty Acids, Comedogenic Rating & Pack Sizes",
      },
      {
        type: "table",
        caption: "Technical Comparison of 7 Cold-Pressed Bulk Carrier Oils — Soham Enterprises Catalog",
        table: {
          headers: [
            "Oil Name",
            "Botanical Name",
            "Extraction",
            "Key Fatty Acids",
            "Comedogenic Rating",
            "Best Use Case",
            "Pack Sizes",
          ],
          rows: [
            [
              "[Golden Jojoba Oil](/products/jojoba-oil)",
              "*Simmondsia chinensis*",
              "First Cold-Pressed",
              "Eicosenoic (C20:1), Docosenoic wax esters",
              "2 (Low)",
              "Acne-safe facial serums, beard oils, cleansing balms",
              "500 ml, 1 kg, 5 kg, 25 kg, 180 kg",
            ],
            [
              "[Virgin Argan Oil](/products/argan-oil)",
              "*Argania spinosa*",
              "Cold-Pressed Unrefined",
              "Oleic (45%), Linoleic (34%), Tocopherols",
              "0 (Non-comedogenic)",
              "Hair repair elixirs, anti-aging serums, nail oils",
              "500 ml, 1 kg, 5 kg, 25 kg",
            ],
            [
              "[Sweet Almond Oil](/products/almond-oil-5)",
              "*Prunus amygdalus dulcis*",
              "Expeller Cold-Pressed",
              "Oleic (68%), Linoleic (22%)",
              "2 (Low)",
              "Baby massage oils, Ayurvedic tailams, body lotions",
              "1 kg, 5 kg, 25 kg, 180 kg",
            ],
            [
              "[Rosehip Seed Oil](/products/rose-hip)",
              "*Rosa canina*",
              "Cold-Pressed Virgin",
              "Linoleic (44%), Alpha-Linolenic (34%)",
              "1 (Very Low)",
              "Brightening night serums, scar & pigmentation blends",
              "500 ml, 1 kg, 5 kg, 25 kg",
            ],
            [
              "[Black Seed (Kalonji) Oil](/products/kalonji-oil)",
              "*Nigella sativa*",
              "Cold-Pressed First Press",
              "Linoleic (55%), Oleic (23%), Thymoquinone",
              "2 (Low)",
              "Scalp vitality oils, hair growth blends, healing balms",
              "500 ml, 1 kg, 5 kg, 25 kg, 180 kg",
            ],
            [
              "[Apricot Kernel Oil](/products/apricot-oil)",
              "*Prunus armeniaca*",
              "Cold-Pressed Expeller",
              "Oleic (62%), Linoleic (29%)",
              "2 (Low)",
              "Sensitive skin creams, lightweight massage & eye oils",
              "1 kg, 5 kg, 25 kg, 180 kg",
            ],
            [
              "[Avocado Oil](/products/avocado-oil)",
              "*Persea americana*",
              "Cold-Pressed Pulp",
              "Oleic (65%), Palmitic (14%), Palmitoleic",
              "2–3 (Moderate)",
              "Deep hair conditioning masks, rich balms, CP soap",
              "1 kg, 5 kg, 25 kg, 180 kg",
            ],
          ],
        },
      },
      {
        type: "heading",
        level: 2,
        value: "Cold-Pressed vs. Solvent-Extracted Oils: Why Extraction Controls Shelf Life",
      },
      {
        type: "paragraph",
        value:
          "Commercial oil processors often extract leftover seed cake using food-grade hexane at elevated temperatures, followed by caustic refining, bleaching, and deodorizing (RBD). While RBD processing yields a cheap, colorless liquid, it strips natural carotenoids, Vitamin E (alpha- and gamma-tocopherols), and unsaponifiables that give Ayurvedic and clean-beauty formulations their efficacy.",
      },
      {
        type: "paragraph",
        value:
          "By contrast, true mechanical cold-pressing keeps expeller barrel temperatures strictly controlled (typically below 45 °C), preserving natural antioxidant capacity and minimizing free fatty acid hydrolysis. For fragile polyunsaturated oils like [Rosehip Seed Oil](/products/rose-hip), we additionally advise formulators to add 0.2%–0.5% natural mixed tocopherols and store bulk carboys under nitrogen headspace or away from UV light.",
      },
      {
        type: "heading",
        level: 2,
        value: "Blending Tips: Pairing Carrier Bases with Active Essential Oils",
      },
      {
        type: "list",
        value: "Recommended B2B Formulation Ratios",
        items: [
          "**Facial Serums (0.5% – 1.0% Essential Oil)**: Combine 60% [Golden Jojoba Oil](/products/jojoba-oil) + 30% [Rosehip Seed Oil](/products/rose-hip) + 9% [Apricot Kernel Oil](/products/apricot-oil) with 0.5% [Tea Tree Oil](/products/tea-tree-oil) or Lavender for blemish-prone skin.",
          "**Ayurvedic Hair Growth Elixirs (1.5% – 2.5% Actives)**: Pair 50% [Sweet Almond Oil](/products/almond-oil-5) + 30% [Avocado Oil](/products/avocado-oil) + 18% [Black Seed (Kalonji) Oil](/products/kalonji-oil) with Rosemary or Peppermint essential oils.",
          "**Frizz-Control Leave-In Serums**: Blend 75% [Virgin Argan Oil](/products/argan-oil) + 25% [Golden Jojoba Oil](/products/jojoba-oil) for lightweight shine without silicone buildup.",
        ],
      },
      {
        type: "heading",
        level: 2,
        value: "Storage, Oxidation Control & Saponification Values in Bulk Production",
      },
      {
        type: "paragraph",
        value:
          "When scaling Ayurvedic skin and hair formulations from 1 kg lab trials to 25 kg or 180 kg drum runs, batch stability depends on tracking both **peroxide value (PV)** and **saponification value (SAP)**. Polyunsaturated cold-pressed oils such as [Rosehip Seed Oil](/products/rose-hip) and [Black Seed (Kalonji) Oil](/products/kalonji-oil) oxidize faster at high ambient temperatures than stable wax esters like [Golden Jojoba Oil](/products/jojoba-oil). Store drums in cool, dark rooms (15–22 °C), verify COA iodine and acid values on receipt, and blend heat-sensitive botanicals during the cool-down phase below 40 °C.",
      },
      {
        type: "paragraph",
        value:
          "Browse all bulk cold-pressed bases in our [Carrier Oils category hub](/products/category/carrier-oils) or explore our [complete 80+ ingredient catalog](/products) to pair carrier bases with pure botanical extracts.",
      },
      {
        type: "cta",
        value: "Request Sample COA / Bulk Carrier Oil Quote",
        caption:
          "Order 500 ml–1 kg formulation trial packs or 5 kg / 25 kg / 180 kg commercial drums with COA & MSDS from Kalbadevi, Mumbai.",
        href: "/#contact",
        buttonLabel: "Request Sample COA / Bulk Quote",
        secondaryHref: "/products/category/carrier-oils",
        secondaryLabel: "Explore Carrier Oils",
      },
    ],
  },
  {
    id: "3",
    title: "Wholesale Essential Oils Sourcing Guide for Candle & Soap Manufacturers in India",
    seoTitle: "Bulk Essential Oils: Candle & Soap Guide",
    metaDescription:
      "Choose flash-point safe essential oils, improve hot/cold scent throw, and source 1kg to 50kg wholesale batches from Kalbadevi, Mumbai.",
    slug: "bulk-essential-oils-buying-guide-candle-soap-makers",
    category: "Candle & Soap",
    relatedCategories: ["essential-oils", "aroma-chemicals"],
    date: "2025-01-25",
    updatedAt: "2026-12-01",
    readTime: "8 min read",
    excerpt:
      "A practical guide for candle makers and cold-process soap crafters on choosing flash-point compatible essential oils, maximizing hot/cold scent throw, and sourcing 1kg to 50kg wholesale batches in Mumbai.",
    mainImage: "/images/blog/bulk-essential-oils-candle-soap-makers.webp",
    mainImageAlt:
      "Soy wax candles, handmade cold-process soap bars, amber wholesale essential oil bottles, lavender and lemongrass in workshop",
    author: {
      name: "Soham Commercial Desk",
      role: "Industrial Fragrance & Bulk Supply",
      avatar: "/logo.png",
      type: "Organization",
      url: "https://sohamenterprises.vercel.app",
    },
    content: [
      {
        type: "paragraph",
        value:
          "India's artisanal soy-wax candle, beeswax taper, and natural cold-process (CP) soap markets are scaling rapidly from studio batches into commercial D2C and export manufacturing. Yet many growing brands lose costly wax or soap batches to weak hot scent throw, fragrance burn-off, sudden soap trace acceleration ('seizing'), or discoloration. Almost every one of these production headaches stems from mismatched flash points, incorrect fragrance load percentages, or diluted oils cut with synthetic solvents. Partnering directly with a primary [Essential Oil Supplier in Mumbai](/essential-oil-supplier-mumbai) eliminates middleman dilution and ensures consistent wholesale performance.",
      },
      {
        type: "heading",
        level: 2,
        value: "Understanding Flash Points & Pour Temperatures in Soy Wax Candles",
      },
      {
        type: "paragraph",
        value:
          "An essential oil's **flash point** is the lowest temperature at which its vapors can ignite when exposed to an open flame—and more importantly for candle makers, the thermal threshold above which volatile top notes rapidly volatilize out of molten wax. When delicate citrus or mint oils are added to soy or paraffin wax heated to 85 °C, a substantial portion of the aromatic top note flashes off into the workshop air before the candle even cools, leaving poor cold and hot throw.",
      },
      {
        type: "paragraph",
        value:
          "As a manufacturing rule of thumb, melt natural soy wax to 80–85 °C to break crystal memory, cool to **62–68 °C** before stirring in essential oils gently for 90–120 seconds, and pour around 55–60 °C. Pairing high-flash-point base/middle notes like [Clove Oil](/products/clove-oil-pg) and [Cinnamon Oil](/products/cinnamon-oil) with crisp top notes such as [Peppermint Oil](/products/peppermint-oil) or [Lemongrass Oil](/products/lemongrass-oil) creates an anchored fragrance pyramid that projects evenly across the melt pool.",
      },
      {
        type: "heading",
        level: 2,
        value: "Flash Point, Usage % & Wax/Soap Behavior Reference Table",
      },
      {
        type: "table",
        caption: "Candle & Cold-Process Soap Formulation Benchmarks — Pure Wholesale Essential Oils",
        table: {
          headers: [
            "Essential Oil SKU",
            "Approx. Flash Point (°C / °F)",
            "Soy Wax Load %",
            "CP Soap Load % (IFRA Safe)",
            "Trace & Formulation Behavior",
          ],
          rows: [
            [
              "[Peppermint Oil](/products/peppermint-oil)",
              "66 °C / 151 °F",
              "5% – 7%",
              "2.0% – 3.0%",
              "No acceleration; crisp cold throw & cooling soap feel",
            ],
            [
              "[Lemongrass Oil](/products/lemongrass-oil)",
              "71 °C / 160 °F",
              "6% – 8%",
              "2.5% – 3.5%",
              "Strong hot throw; slight yellow tint in white soap bases",
            ],
            [
              "[Lavender Oil](/products/lavender-oil)",
              "71 °C / 160 °F",
              "6% – 8%",
              "3.0% – 4.0%",
              "Well-behaved trace; anchors floral & spa candle blends",
            ],
            [
              "[Clove Oil (PG)](/products/clove-oil-pg)",
              "104 °C / 219 °F",
              "4% – 6%",
              "0.5% – 1.0% (Max IFRA)",
              "Fast trace acceleration in CP soap; warm spicy anchor",
            ],
            [
              "[Cinnamon Oil](/products/cinnamon-oil)",
              "71 – 88 °C / 160 – 190 °F",
              "4% – 6%",
              "0.2% – 0.5% (Dermal Limit)",
              "Accelerates CP trace & darkens soap; blend with sweet orange",
            ],
          ],
        },
      },
      {
        type: "heading",
        level: 2,
        value: "Preventing Trace Acceleration & Fragrance Fade in Cold-Process Soap",
      },
      {
        type: "paragraph",
        value:
          "In cold-process saponification, oils react exothermically with sodium hydroxide (NaOH) lye at high pH (12–14 before curing). Eugenols and cinnamaldehydes naturally present in [Clove Oil (PG)](/products/clove-oil-pg) and [Cinnamon Oil](/products/cinnamon-oil) react almost instantaneously with free lye, thickening soap batter from emulsion to pudding within seconds.",
      },
      {
        type: "list",
        value: "Best Practices for Soap Makers Using Pure Essential Oils",
        items: [
          "**Soap Cooler**: Keep both lye solution and base oils (such as olive, coconut, and [Avocado Oil](/products/avocado-oil)) between 32 °C and 38 °C when formulating with spice oils.",
          "**Hand-Stir Spicy Blends**: Put down the stick blender at thin trace and fold in [Clove Oil (PG)](/products/clove-oil-pg) or [Cinnamon Oil](/products/cinnamon-oil) by spatula to prevent seizing.",
          "**Anchor Volatile Top Notes**: Citrus and herbal top notes like [Lemongrass Oil](/products/lemongrass-oil) last longer through the 4–6 week cure when blended with 10–15% fixative oils or kaolin clay.",
          "**Respect Dermal IFRA Limits**: Leave-on vs. rinse-off Category 9 (soap) dermal limits differ sharply between [Lavender Oil](/products/lavender-oil) and high-eugenol spice oils; always verify batch TDS/IFRA declarations.",
        ],
      },
      {
        type: "heading",
        level: 2,
        value: "Curing Time, Wick Sizing & Scent Throw Optimization for Candles",
      },
      {
        type: "paragraph",
        value:
          "Unlike synthetic paraffin fragrance oils engineered with phthalates or phthalate-free petro-solvents, 100% pure steam-distilled essential oils are slightly denser and burn differently through braided cotton or wood wicks. If your soy candle exhibits weak hot throw or tunneling, avoid immediately raising the fragrance load past 8%. Instead, cure poured soy candles in a sealed room at 20–24 °C for **10 to 14 days** so the triglyceride wax crystal lattice locks around the aromatic molecules, and step up one wick gauge if viscosity increases with resinous base notes.",
      },
      {
        type: "paragraph",
        value:
          "For commercial fragrance houses blending top, middle, and base accords across candles, diffusers, and melt-and-pour soaps, pairing crisp [Peppermint Oil](/products/peppermint-oil) and [Lemongrass Oil](/products/lemongrass-oil) with grounding [Lavender Oil](/products/lavender-oil) and controlled micro-doses of [Clove Oil (PG)](/products/clove-oil-pg) delivers noticeably fuller room fill without synthetic chemical harshness.",
      },
      {
        type: "heading",
        level: 2,
        value: "MOQ, Packaging Tiers & Wholesale Sourcing from Kalbadevi, Mumbai",
      },
      {
        type: "paragraph",
        value:
          "Soham Enterprises operates directly from Old Hanuman Lane, Kalbadevi (Zaveri Bazaar), Mumbai—India's historic fragrance and chemical trade hub. Unlike online retail aggregators that repackage small bottles with steep markups, our wholesale desk supplies factories and growing craft brands across structured commercial tiers:",
      },
      {
        type: "list",
        value: "Wholesale Pack Sizes & MOQ Tiers",
        items: [
          "**R&D & Burn-Test Trial Packs (500 ml & 1 kg)**: Ideal for testing wick sizing, wax curing over 14 days, and cold-process soap trace before committing to bulk drums.",
          "**Studio & Growing Brand Tier (5 kg HDPE Carboys / Aluminum Cans)**: Best value for weekly candle runs of 200–500 units across flagship scents like [Peppermint Oil](/products/peppermint-oil) and [Lavender Oil](/products/lavender-oil).",
          "**Factory & Contract Manufacturing Tier (25 kg, 50 kg & 180 kg Drums)**: Primary wholesale pricing with sealed lot numbers, COA, MSDS, and same-day dispatch across Mumbai, Thane, and Navi Mumbai MIDC.",
        ],
      },
      {
        type: "paragraph",
        value:
          "Ready to lock in primary wholesale pricing for your next production cycle? Explore our [Pure Essential Oils collection](/products/category/essential-oils), browse all [80+ bulk botanicals](/products), or visit our [Mumbai Essential Oil Supplier page](/essential-oil-supplier-mumbai) for Kalbadevi warehouse pickup details.",
      },
      {
        type: "cta",
        value: "Request Wholesale Quote & Burn-Test Samples",
        caption:
          "Source 1 kg trial packs to 50 kg / 180 kg wholesale drums with flash point & MSDS sheets directly from Soham Enterprises, Kalbadevi, Mumbai.",
        href: "/#contact",
        buttonLabel: "Request Sample COA / Bulk Quote",
        secondaryHref: "/essential-oil-supplier-mumbai",
        secondaryLabel: "Mumbai Warehouse Details",
      },
    ],
  },
  {
    id: "4",
    title: "Essential Oil Usage Rates in Cold-Process Soap: A Chart for 20 Popular Oils",
    seoTitle: "Essential Oil Usage Rates in Soap",
    metaDescription:
      "Essential oil usage rates for cold-process soap: a chart for 20 oils with percentages and grams per kg, plus tips to make scent last.",
    slug: "essential-oil-usage-rate-in-soap",
    category: "Candle & Soap",
    relatedCategories: ["essential-oils", "carrier-oils"],
    date: "2026-12-10",
    updatedAt: "2026-12-10",
    readTime: "6 min read",
    excerpt:
      "Most soap makers use about 2–3% essential oil by weight of the oils in the recipe (20–30 g per kg). Use this 20-oil starting rate chart, calculation formula, and scent-retention tips for cold-process soap.",
    mainImage: "/images/blog/bulk-essential-oils-candle-soap-makers.webp",
    mainImageAlt:
      "Handmade cold-process soap bars beside amber wholesale essential oil bottles from Soham Enterprises in Kalbadevi, Mumbai",
    author: {
      name: "Soham Enterprises",
      role: "Essential Oil & Raw Material Suppliers, Kalbadevi, Mumbai (Since 2014)",
      avatar: "/logo.png",
      type: "Organization",
      url: "https://sohamenterprises.vercel.app",
    },
    content: [
      {
        type: "paragraph",
        value:
          "Short answer: most soap makers use about **2–3% essential oil** by weight of the oils in the recipe, which is **20–30 g of essential oil for every 1 kg of oils**. Strong oils such as [peppermint](/products/peppermint-oil), [ylang ylang](/products/ylang-ylang-oil) and [clove](/products/clove-oil-pg) need less, and citrus oils often need more because they fade. The chart below gives a starting rate for 20 oils.",
      },
      {
        type: "heading",
        level: 2,
        value: "How to calculate the usage rate",
      },
      {
        type: "paragraph",
        value:
          "Usage rate in cold-process soap is counted against the **total weight of oils and butters** in your recipe, not the total weight of the finished soap and not the weight of lye or water.",
      },
      {
        type: "list",
        value: "Formula: oil weight (g) × usage rate (%) = essential oil needed (g)",
        items: [
          "1,000 g of oils at 3% = 1,000 × 0.03 = **30 g essential oil**",
          "2,500 g of oils at 2% = 2,500 × 0.02 = **50 g essential oil**",
          "5,000 g of oils at 1.5% = 5,000 × 0.015 = **75 g essential oil**",
        ],
      },
      {
        type: "paragraph",
        value:
          "Weigh essential oil on a scale. Measuring by spoon or by drops gives different amounts for each oil, because oils differ in density and drop size.",
      },
      {
        type: "heading",
        level: 2,
        value: "Essential oil usage rate chart for cold-process soap",
      },
      {
        type: "paragraph",
        value:
          "These are **typical starting ranges** used by soap makers, as a percentage of oil weight. They are not legal limits. Always confirm the allowed level for your exact oil and grade in the current IFRA standard (rinse-off products, Category 9) and in your supplier’s safety data sheet.",
      },
      {
        type: "table",
        caption: "20 Popular Essential Oils — Starting Usage Rates for Cold-Process Soap",
        table: {
          headers: [
            "Oil",
            "Scent profile",
            "Typical rate (% of oil weight)",
            "Grams per 1 kg of oils",
            "Notes",
          ],
          rows: [
            [
              "[Lavender](/products/lavender-oil)",
              "Floral, herbal",
              "2–3%",
              "20–30 g",
              "Reliable and holds well. Blends with almost everything.",
            ],
            [
              "[Tea tree](/products/tea-tree-oil)",
              "Medicinal, fresh",
              "2–3%",
              "20–30 g",
              "Scent softens during cure. Often paired with lavender or eucalyptus.",
            ],
            [
              "[Peppermint](/products/peppermint-oil)",
              "Cool, minty",
              "1–2%",
              "10–20 g",
              "Very strong. Higher rates can feel tingly on skin.",
            ],
            [
              "[Eucalyptus](/products/eucalyptus-oil)",
              "Camphor, fresh",
              "2–3%",
              "20–30 g",
              "Fades over time. Blend with peppermint or a base note to extend it.",
            ],
            [
              "[Lemongrass](/products/lemongrass-oil)",
              "Lemony, grassy",
              "1.5–2.5%",
              "15–25 g",
              "Can speed up trace. Citral-rich, so stay moderate.",
            ],
            [
              "[Rosemary](/products/rosemary-oil)",
              "Herbal, camphor",
              "1.5–2.5%",
              "15–25 g",
              "Popular for hair and kitchen bars. Strong.",
            ],
            [
              "[Sweet orange](/products/orange-oil)",
              "Bright citrus",
              "3–5%",
              "30–50 g",
              "Fades quickly. Pair with a base note such as cedarwood or patchouli.",
            ],
            [
              "[Lemon](/products/lemon-oil)",
              "Sharp citrus",
              "3–4%",
              "30–40 g",
              "Fades fast. Fresh stock matters.",
            ],
            [
              "[Bergamot](/products/bergamot-oil)",
              "Citrus, floral",
              "2–3%",
              "20–30 g",
              "Check the grade and IFRA limit. Cold-pressed bergamot can be phototoxic.",
            ],
            [
              "[Geranium](/products/geranium-oil)",
              "Rosy, green",
              "2–3%",
              "20–30 g",
              "Holds well and is good for floral blends.",
            ],
            [
              "[Palmarosa](/products/palmrosa-oil)",
              "Rosy, lemony",
              "2–3%",
              "20–30 g",
              "Gentle floral. A common substitute for rose.",
            ],
            [
              "[Citronella](/products/citronella-oil)",
              "Grassy, lemony",
              "2–3%",
              "20–30 g",
              "Common in Indian bath bars. Scent fades moderately.",
            ],
            [
              "[Ylang ylang](/products/ylang-ylang-oil)",
              "Sweet, heavy floral",
              "1–2%",
              "10–20 g",
              "Strong and can speed up trace.",
            ],
            [
              "[Patchouli](/products/patcholi-oil)",
              "Earthy, deep",
              "2–3%",
              "20–30 g",
              "Base note that helps scent last. Start low, since it is powerful.",
            ],
            [
              "[Cedarwood](/products/cedar-wood-oil)",
              "Woody, dry",
              "2–3%",
              "20–30 g",
              "A good anchor for citrus blends.",
            ],
            [
              "Sandalwood",
              "Soft, woody, sweet",
              "2–3%",
              "20–30 g",
              "Holds well. Premium price, so verify quality before buying.",
            ],
            [
              "[Frankincense](/products/frankincense-myrrh)",
              "Resinous, fresh",
              "1–2%",
              "10–20 g",
              "Use sparingly. Best in blends.",
            ],
            [
              "[Cinnamon leaf](/products/cinnamon-leaf-oil)",
              "Warm, spicy",
              "0.5–1%",
              "5–10 g",
              "Contains eugenol, which can irritate skin. Keep very low.",
            ],
            [
              "[Clove bud](/products/clove-oil-pg)",
              "Sharp, spicy",
              "0.5–1%",
              "5–10 g",
              "Eugenol-rich. Can accelerate trace and darken soap.",
            ],
            [
              "[Ajowain (thymol-rich)](/products/ajowain-oil)",
              "Herbal, medicinal",
              "0.5–1%",
              "5–10 g",
              "Thymol can irritate skin. Keep very low, blend with milder oils and patch-test.",
            ],
          ],
        },
      },
      {
        type: "paragraph",
        value:
          "**Tip for blends:** the total of all oils in a blend should still stay within the sensible range. For example, a lavender, cedarwood and orange blend at a combined 3% is usually enough. Adding 3% of each oil makes a 9% load, which is too much.",
      },
      {
        type: "heading",
        level: 2,
        value: "Why the same rate smells different in different soaps",
      },
      {
        type: "paragraph",
        value:
          "Two soaps with the same percentage can smell quite different. The main reasons:",
      },
      {
        type: "list",
        items: [
          "**Top notes fade faster.** Citrus and mint oils evaporate and react during saponification and cure. Base notes such as patchouli, cedarwood and sandalwood last longer.",
          "**Recipe matters.** Soap with a high share of olive oil, castor oil or butters can mute or round the scent differently from a coconut-heavy bar.",
          "**Temperature matters.** Hot soap batter drives scent off. Add essential oil at light trace, when the batter is just starting to thicken.",
          "**Cure time matters.** Most bars settle after 4–6 weeks of curing. Judge scent after cure, not on day one.",
          "**Age and storage of the oil matter.** Old citrus oils and oils stored in warm, bright places smell weaker and can behave differently.",
        ],
      },
      {
        type: "heading",
        level: 2,
        value: "How to make scent last longer",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Blend top notes (citrus, mint, eucalyptus) with a base note such as patchouli, cedarwood or sandalwood.",
          "Add a small amount of kaolin or bentonite clay to the batter, which some soap makers use to help hold fragrance. Test it on a small batch first.",
          "Add essential oil at light trace, mix well, and pour promptly.",
          "Keep bars cool and out of direct sunlight while curing and in storage.",
          "Buy fresh oil in an amount you will use within a few months.",
        ],
      },
      {
        type: "heading",
        level: 2,
        value: "Oils that behave differently in soap",
      },
      {
        type: "list",
        items: [
          "**Accelerators (speed up trace):** clove, cinnamon, ylang ylang and some floral and spicy oils. Mix at a cooler temperature and work quickly, or add these oils at the end.",
          "**Colour changers:** vanilla-containing blends and some spicy oils can darken soap over time.",
          "**Skin irritants at higher levels:** oils rich in eugenol, thymol or cinnamaldehyde (clove, cinnamon, ajowain, thyme). Stay at the low end of the range.",
          "**Citrus:** needs a higher rate but still fades, so pair with a base note.",
        ],
      },
      {
        type: "heading",
        level: 2,
        value: "Quick note on melt-and-pour soap",
      },
      {
        type: "paragraph",
        value:
          "Melt-and-pour is calculated against the weight of the soap base, not oils. Many makers use roughly 1–3% essential oil, depending on the oil and how strong a scent they want. Add the oil after melting and cooling the base slightly, because high heat drives scent off.",
      },
      {
        type: "heading",
        level: 2,
        value: "Safety and good practice",
      },
      {
        type: "list",
        items: [
          "**Patch-test** any new bar on a small area of skin before selling or gifting it.",
          "Use the **IFRA standard** and your supplier’s safety data sheet for the exact oil and batch, since limits depend on the oil, its composition and the product category.",
          "Avoid essential oils you cannot get documentation for. A supplier who can share a certificate of analysis (COA) or test report for the batch makes your life easier.",
          "If you plan to sell soap commercially in India, check the current cosmetic licensing, labelling and ingredient-declaration rules that apply to you.",
          "Keep essential oils away from children and pets, and store them in dark, tightly closed bottles.",
        ],
      },
      {
        type: "heading",
        level: 2,
        value: "Frequently asked questions",
      },
      {
        type: "paragraph",
        value:
          "**How much essential oil do I need per kg of cold-process soap?** A batch made with 1 kg of oils produces roughly 1.4–1.5 kg of finished soap, depending on the recipe. At 3% of oil weight, that is 30 g of essential oil, which works out to about 20 g per kg of finished soap.",
      },
      {
        type: "paragraph",
        value:
          "**Can I use more essential oil for a stronger scent?** Usually not. More essential oil mainly raises the risk of skin irritation, accelerated trace and a harsh smell, and it does not always make the scent last longer. A better route is to blend in a base note, use fresher oil and cure the bars properly.",
      },
      {
        type: "paragraph",
        value:
          "**Why does my soap smell weak after curing?** Common reasons are citrus or mint oils that fade, oil added at too high a batter temperature, old or poorly stored oil, or a blend with no base note. Try adding a base note and fresher oil on the next batch.",
      },
      {
        type: "paragraph",
        value:
          "**Are fragrance oils used at the same rate as essential oils?** Not necessarily. Each fragrance oil has its own recommended maximum for soap, set by the manufacturer. Follow the supplier’s documented maximum for that specific oil.",
      },
      {
        type: "paragraph",
        value:
          "**Can I use a different rate for facial bars?** Facial and sensitive-skin bars are usually made with lower rates, often around 1% or less, and with milder oils. Patch-test them carefully.",
      },
      {
        type: "cta",
        value: "Need oils for your soap line?",
        caption:
          "Soham Enterprises supplies essential oils, carrier oils and fragrance raw materials from Kalbadevi, Mumbai, in trial packs and bulk quantities. For samples or a quotation, message us on WhatsApp at +91 99302 82855 or call +91 99309 96570.",
        href: "/#contact",
        buttonLabel: "Request Samples / Quote",
        secondaryHref: "/essential-oils-for-soap-manufacturers",
        secondaryLabel: "Essential Oils for Soap Makers",
      },
    ],
  },
  {
    id: "5",
    title: "Fragrance Load in Soy Candles: How Much Fragrance Oil to Use (and How to Fix Weak Scent Throw)",
    seoTitle: "Fragrance Load in Soy Candles: Usage Chart & Scent Throw Guide",
    metaDescription:
      "How much fragrance oil to use in soy candles: load chart by candle type, how to add it, and how to fix weak scent throw.",
    slug: "fragrance-load-soy-candles",
    category: "Candle & Soap",
    relatedCategories: ["essential-oils", "aroma-chemicals"],
    date: "2026-12-15",
    updatedAt: "2026-12-15",
    readTime: "6 min read",
    excerpt:
      "Most soy container candles use about 6–10% fragrance oil by weight of the wax (60–100 g per kg). Learn the formula, load chart by candle type, step-by-step pour temperatures, and how to fix weak scent throw.",
    mainImage: "/images/blog/bulk-essential-oils-candle-soap-makers.webp",
    mainImageAlt:
      "Soy wax candles beside amber essential oil and fragrance oil bottles from Soham Enterprises in Kalbadevi, Mumbai",
    author: {
      name: "Soham Enterprises",
      role: "Essential Oil & Fragrance Oil Suppliers, Kalbadevi, Mumbai (Since 2014)",
      avatar: "/logo.png",
      type: "Organization",
      url: "https://sohamenterprises.vercel.app",
    },
    content: [
      {
        type: "paragraph",
        value:
          "Short answer: Most soy container candles use about **6–10% fragrance oil** by weight of the wax, which is **60–100 g of fragrance oil for every 1 kg of wax**. Start at 6–8%, test, and never go above the maximum your wax supplier states. More fragrance does not always mean more scent: wick size, temperature, and cure time often matter more than the percentage.",
      },
      {
        type: "heading",
        level: 2,
        value: "What is fragrance load?",
      },
      {
        type: "paragraph",
        value:
          "Fragrance load is the weight of [fragrance oils](/products/category/essential-oils) as a percentage of the weight of the wax.",
      },
      {
        type: "list",
        value: "Formula: wax weight (g) × fragrance load (%) = fragrance oil needed (g)",
        items: [
          "500 g of wax at 8% = 500 × 0.08 = **40 g fragrance oil**",
          "1,000 g of wax at 6% = 1,000 × 0.06 = **60 g fragrance oil**",
          "2,000 g of wax at 10% = 2,000 × 0.10 = **200 g fragrance oil**",
        ],
      },
      {
        type: "paragraph",
        value:
          "Weigh both on a scale. Count only the wax, not the jar, wick, or dye.",
      },
      {
        type: "heading",
        level: 2,
        value: "Cold throw and hot throw",
      },
      {
        type: "list",
        items: [
          "**Cold Throw:** How strongly an unlit candle smells, in the jar or across a room.",
          "**Hot Throw:** How strongly the candle smells while burning.",
        ],
      },
      {
        type: "paragraph",
        value:
          "A candle can smell lovely unlit and weak when burning, or the other way round. Always test both.",
      },
      {
        type: "heading",
        level: 2,
        value: "Fragrance load chart by candle type",
      },
      {
        type: "paragraph",
        value:
          "These are **typical ranges, not rules**. Every wax has its own maximum, so always follow your wax supplier’s data sheet.",
      },
      {
        type: "table",
        caption: "Fragrance Load Chart by Candle Type — Typical Starting Ranges",
        table: {
          headers: [
            "Candle type",
            "Typical load (% of wax weight)",
            "Grams per 1 kg of wax",
            "Notes",
          ],
          rows: [
            [
              "Soy wax, container",
              "6–10%",
              "60–100 g",
              "Start at 6–8%. Many soy waxes top out around 10%.",
            ],
            [
              "Coconut-soy or soy blend, container",
              "6–10%",
              "60–100 g",
              "Blends often hold scent well. Follow the supplier’s maximum.",
            ],
            [
              "Paraffin, container",
              "6–10%",
              "60–100 g",
              "Usually throws strongly. Check the wax’s maximum.",
            ],
            [
              "Pillars and molded candles",
              "3–6%",
              "30–60 g",
              "Too much fragrance can soften the candle and make oil seep out.",
            ],
            [
              "Beeswax",
              "3–6%",
              "30–60 g",
              "Beeswax has its own honey scent, which mixes with the fragrance.",
            ],
            [
              "Wax melts and tarts",
              "8–12%",
              "80–120 g",
              "No wick, so higher loads are common. Check the wax’s maximum.",
            ],
            [
              "Essential-oil-only candles",
              "3–6%",
              "30–60 g",
              "Many essential oils burn off quickly and throw weakly. Test carefully.",
            ],
          ],
        },
      },
      {
        type: "list",
        value: "Why adding more fragrance does not fix a weak scent",
        items: [
          "**Sweating:** droplets of oil on the surface of the candle.",
          "**Oil pooling:** fragrance oil collecting on top or at the edges.",
          "**Soot and a mushrooming wick:** too much fuel for the flame.",
          "**Poor burn quality and a higher fire risk.**",
        ],
      },
      {
        type: "paragraph",
        value:
          "Wax can only hold a certain amount of fragrance. Beyond that point, adding more causes the issues above. The cheaper and safer fix is usually a better wick, a longer cure, or a better-suited fragrance oil.",
      },
      {
        type: "heading",
        level: 2,
        value: "Step by step: how to add fragrance to soy wax",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Melt the wax** to the temperature your supplier recommends. For many soy waxes this is around **80–85°C**.",
          "**Add the fragrance oil** and stir gently for about **two minutes**, scraping the sides and bottom of the pot.",
          "**Let the wax cool** to the pour temperature on the data sheet. For many container soy waxes this is around **50–60°C**.",
          "**Pour into jars** with the wick centred, and let the candles cool slowly at room temperature, away from drafts.",
          "**Cure the candles.** Most makers wait at least **1–2 weeks** before judging the scent.",
          "**Do a test burn** before selling.",
        ],
      },
      {
        type: "quote",
        value:
          "Flash point rule: Always check the fragrance oil’s flash point. The wax temperature when you add the fragrance should stay below it. Control melt, fragrance-add, and pour temperatures with a digital probe thermometer.",
      },
      {
        type: "heading",
        level: 2,
        value: "Troubleshooting weak scent throw",
      },
      {
        type: "table",
        caption: "Candle Scent Throw & Burn Troubleshooting Guide",
        table: {
          headers: ["Problem", "Likely cause", "What to try"],
          rows: [
            [
              "**Weak cold throw**",
              "Cure time too short, low load, fragrance not suited to candles",
              "Cure longer, test a slightly higher load within the wax’s limit, use a candle-tested fragrance oil",
            ],
            [
              "**Weak hot throw**",
              "Wick too small, low load, fragrance burning off",
              "Test a larger wick, test a slightly higher load, check your add and pour temperatures",
            ],
            [
              "**Scent fades after the first hour**",
              "Top-note fragrance (citrus, fresh) flashing off",
              "Choose a blend with base notes, or a fragrance designed for candles",
            ],
            [
              "**Sweating (droplets)**",
              "Load too high, poor mixing, temperature swings",
              "Reduce the load by 1%, stir well, cool in a stable room",
            ],
            [
              "**Soot or mushrooming wick**",
              "Wick too large, load too high",
              "Use a smaller wick, reduce the load",
            ],
            [
              "**Tunneling**",
              "Wick too small, or first burn too short",
              "Use a larger wick, let the first burn reach the edges",
            ],
          ],
        },
      },
      {
        type: "heading",
        level: 2,
        value: "The wick matters as much as the fragrance",
      },
      {
        type: "paragraph",
        value:
          "Fragrance changes how a candle burns, so a wick that works for an unscented candle may not work once you add 8% fragrance. Test wicks for each jar diameter, wax, and fragrance combination. A wick that is too small gives weak hot throw; a wick that is too large gives soot and a short life.",
      },
      {
        type: "heading",
        level: 2,
        value: "Choosing fragrance oils that work in candles",
      },
      {
        type: "list",
        items: [
          "Use **candle-tested fragrance oils** with a data sheet that states the flash point and the recommended maximum load.",
          "Woody, musk, vanilla, amber, and spice blends often throw strongly. Citrus and very fresh blends often fade faster.",
          "Do not assume an oil that works in soap or perfume will work in a candle. Test each one.",
          "Essential oils have lower flash points and often throw weakly in candles, so test small batches first.",
        ],
      },
      {
        type: "heading",
        level: 2,
        value: "The best method: run your own test",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Make three jars with the same wax, wick, and jar, at **6%, 8%, and 10% load**.",
          "Label each one and cure for **1–2 weeks**.",
          "Smell them unlit, then burn each for about **3 hours** in a closed room.",
          "Record cold throw, hot throw, wax pool, soot, and any sweating.",
          "Choose the **lowest load that gives good throw**. It performs well and saves money on fragrance in every candle you make.",
        ],
      },
      {
        type: "heading",
        level: 2,
        value: "Safety and good practice",
      },
      {
        type: "list",
        items: [
          "Follow the fragrance oil’s data sheet for the flash point and the maximum load.",
          "**Never leave a burning candle unattended.** Trim the wick to about **5 mm** before each burn.",
          "Keep candles away from flammable items, children, and pets.",
          "Check the IFRA standard and the current labelling and warning requirements that apply to the candles you sell.",
          "In hot weather, store and ship candles in cool conditions, since soft wax can lead to sweating and damaged jars.",
        ],
      },
      {
        type: "heading",
        level: 2,
        value: "Frequently asked questions",
      },
      {
        type: "paragraph",
        value:
          "**How much fragrance oil do I need for 500 g of wax?** At 6% you need 30 g, at 8% you need 40 g, and at 10% you need 50 g.",
      },
      {
        type: "paragraph",
        value:
          "**Can I use more than 10% fragrance oil in soy wax?** Only if your wax supplier states that the wax can hold it. Going over the maximum usually causes sweating and poor burning without making the scent last longer.",
      },
      {
        type: "paragraph",
        value:
          "**Does adding fragrance at a higher temperature make it stronger?** Not necessarily. Adding it too hot can burn off part of the scent. Follow the temperatures on your wax and fragrance data sheets.",
      },
      {
        type: "paragraph",
        value:
          "**How long should soy candles cure?** At least 1–2 weeks. Some makers prefer longer, so test your own candles at different times.",
      },
      {
        type: "paragraph",
        value:
          "**Can I make candles with only essential oils?** Yes, but essential oils often throw weaker and burn off faster than candle-tested fragrance oils. Test small batches and check each oil’s flash point.",
      },
      {
        type: "cta",
        value: "Need fragrance oils for your candles?",
        caption:
          "Soham Enterprises supplies fragrance oils, essential oils, and carrier oils for candle makers from Kalbadevi, Mumbai, in trial packs and bulk quantities. For samples or a quotation, message us on WhatsApp at +91 99302 82855 or call +91 99309 96570.",
        href: "/#contact",
        buttonLabel: "Request Samples / Quote",
        secondaryHref: "/essential-oils-for-candle-manufacturers",
        secondaryLabel: "Essential Oils for Candle Makers",
      },
    ],
  },
];
