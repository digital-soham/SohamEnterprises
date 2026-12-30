export interface ProductSEO {
  slug: string;
  botanicalName?: string;
  categoryType: "Essential Oil" | "Carrier Oil" | "Aroma Chemical" | "Traditional Extract";
  seoTitle: string;
  metaDescription: string;
  h1: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  imageAlt: string;
  aboutHeading: string;
  aboutDescription: string;
  keyFeatures: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedSlugs: string[];
}

export const productSeoData: Record<string, ProductSEO> = {
  "lavender-oil": {
    slug: "lavender-oil",
    botanicalName: "Lavandula angustifolia",
    categoryType: "Essential Oil",
    seoTitle: "Lavender Oil | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure lavender oil in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Lavender Oil – Pure, Best Quality Lavender Oil Supplier in Mumbai",
    primaryKeyword: "lavender essential oil",
    secondaryKeywords: [
      "best quality lavender oil",
      "pure lavender oil wholesale",
      "lavender oil supplier Mumbai",
      "lavender oil bulk India",
      "lavender oil for candles and soaps"
    ],
    imageAlt: "Pure Lavender Oil – best quality lavender oil supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Lavender Oil",
    aboutDescription: "Lavender Oil from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its soft, floral, herbaceous and calming character, it is widely used in aromatherapy blends, massage oils, soaps, candles, room sprays, skincare and bath products. We supply lavender oil to candle makers, soap manufacturers, spas, salons and cosmetic brands across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for aromatherapy blends and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy lavender essential oil in bulk in Mumbai?",
        answer: "You can buy lavender essential oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship lavender oil across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for lavender oil, in sample and bulk quantities."
      },
      {
        question: "Who uses lavender oil?",
        answer: "It is commonly used by candle makers, soap manufacturers, spas, salons and cosmetic brands, mainly for aromatherapy blends, massage oils, soaps, candles, room sprays, skincare and bath products."
      }
    ],
    relatedSlugs: ["peppermint-oil", "rosemary-oil", "bergamot-oil"]
  },

  "peppermint-oil": {
    slug: "peppermint-oil",
    botanicalName: "Mentha piperita",
    categoryType: "Essential Oil",
    seoTitle: "Peppermint Oil | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure peppermint oil in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Peppermint Oil – Pure, Best Quality Peppermint Oil Supplier in Mumbai",
    primaryKeyword: "peppermint essential oil",
    secondaryKeywords: [
      "pure peppermint oil wholesale",
      "peppermint oil supplier India",
      "peppermint oil bulk Mumbai",
      "best quality peppermint oil"
    ],
    imageAlt: "Pure Peppermint Oil – best quality peppermint oil supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Peppermint Oil",
    aboutDescription: "Peppermint Oil from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its cool, minty, fresh and invigorating character, it is widely used in balms, oral-care and cosmetic formulations, foot care, diffuser blends, soaps and flavour/fragrance work. We supply peppermint oil to cosmetic brands, personal-care manufacturers, spas and fragrance houses across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for balms and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy peppermint essential oil in bulk in Mumbai?",
        answer: "You can buy peppermint essential oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship peppermint oil across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for peppermint oil, in sample and bulk quantities."
      },
      {
        question: "Who uses peppermint oil?",
        answer: "It is commonly used by cosmetic brands, personal-care manufacturers, spas and fragrance houses, mainly for balms, oral-care and cosmetic formulations, foot care, diffuser blends, soaps and flavour/fragrance work."
      }
    ],
    relatedSlugs: ["eucalyptus-oil", "tea-tree-oil", "spearmint-oil"]
  },

  "tea-tree-oil": {
    slug: "tea-tree-oil",
    botanicalName: "Melaleuca alternifolia",
    categoryType: "Essential Oil",
    seoTitle: "Tea Tree Oil | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure tea tree oil in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Tea Tree Oil – Pure, Best Quality Tea Tree Oil Supplier in Mumbai",
    primaryKeyword: "tea tree essential oil",
    secondaryKeywords: [
      "pure tea tree oil wholesale",
      "tea tree oil supplier Mumbai",
      "tea tree oil for skin and hair formulations",
      "best quality tea tree oil"
    ],
    imageAlt: "Pure Tea Tree Oil – best quality tea tree oil supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Tea Tree Oil",
    aboutDescription: "Tea Tree Oil from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its sharp, clean, camphoraceous and medicinal character, it is widely used in skincare and haircare formulations, soaps, face washes, shampoos and cleaning products. We supply tea tree oil to skincare brands, salons, soap and shampoo manufacturers across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for skincare and haircare formulations and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy tea tree essential oil in bulk in Mumbai?",
        answer: "You can buy tea tree essential oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship tea tree oil across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for tea tree oil, in sample and bulk quantities."
      },
      {
        question: "Who uses tea tree oil?",
        answer: "It is commonly used by skincare brands, salons, soap and shampoo manufacturers, mainly for skincare and haircare formulations, soaps, face washes, shampoos and cleaning products."
      }
    ],
    relatedSlugs: ["rosemary-oil", "lavender-oil", "cajuput-oil"]
  },

  "rosemary-oil": {
    slug: "rosemary-oil",
    botanicalName: "Rosmarinus officinalis",
    categoryType: "Essential Oil",
    seoTitle: "Rosemary Oil | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure rosemary oil in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Rosemary Oil – Pure, Best Quality Rosemary Oil Supplier in Mumbai",
    primaryKeyword: "rosemary essential oil",
    secondaryKeywords: [
      "pure rosemary oil wholesale",
      "rosemary oil for hair formulations",
      "rosemary oil supplier India",
      "best quality rosemary oil"
    ],
    imageAlt: "Pure Rosemary Oil – best quality rosemary oil supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Rosemary Oil",
    aboutDescription: "Rosemary Oil from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its fresh, woody, herbal and camphor-like character, it is widely used in haircare products, hair oils, massage blends, soaps, diffuser blends and candles. We supply rosemary oil to haircare brands, cosmetic manufacturers, spas and salons across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for haircare products and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy rosemary essential oil in bulk in Mumbai?",
        answer: "You can buy rosemary essential oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship rosemary oil across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for rosemary oil, in sample and bulk quantities."
      },
      {
        question: "Who uses rosemary oil?",
        answer: "It is commonly used by haircare brands, cosmetic manufacturers, spas and salons, mainly for haircare products, hair oils, massage blends, soaps, diffuser blends and candles."
      }
    ],
    relatedSlugs: ["tea-tree-oil", "lavender-oil", "cedar-wood-oil"]
  },

  "ajowain-oil": {
    slug: "ajowain-oil",
    botanicalName: "Trachyspermum ammi (carom seed)",
    categoryType: "Essential Oil",
    seoTitle: "Ajowain Oil | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure ajowain oil in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Ajowain Oil – Pure, Best Quality Ajowain Oil Supplier in Mumbai",
    primaryKeyword: "ajowain oil",
    secondaryKeywords: [
      "ajwain essential oil",
      "carom seed oil supplier",
      "ajowain oil wholesale India",
      "pure ajowain oil Mumbai"
    ],
    imageAlt: "Pure Ajowain Oil – best quality ajowain oil supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Ajowain Oil",
    aboutDescription: "Ajowain Oil from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its warm, spicy, sharp and thyme-like character, it is widely used in balms, rubs, massage oils, flavour and fragrance work and traditional formulations. We supply ajowain oil to balm and ointment makers, fragrance houses, wellness brands across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for balms and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy ajowain oil in bulk in Mumbai?",
        answer: "You can buy ajowain oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship ajowain oil across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for ajowain oil, in sample and bulk quantities."
      },
      {
        question: "Who uses ajowain oil?",
        answer: "It is commonly used by balm and ointment makers, fragrance houses, wellness brands, mainly for balms, rubs, massage oils, flavour and fragrance work and traditional formulations."
      }
    ],
    relatedSlugs: ["clove-oil-pg", "black-pepper-oil", "thyme-oil"]
  },

  "almond-oil-5": {
    slug: "almond-oil-5",
    botanicalName: "Prunus dulcis (almond)",
    categoryType: "Carrier Oil",
    seoTitle: "Almond Oil 5% | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure almond oil 5% in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Almond Oil 5% – Pure, Best Quality Almond Oil 5% Supplier in Mumbai",
    primaryKeyword: "almond oil",
    secondaryKeywords: [
      "almond oil wholesale India",
      "almond oil 5% supplier",
      "almond oil for cosmetics",
      "pure almond oil Mumbai"
    ],
    imageAlt: "Pure Almond Oil 5% – best quality almond oil 5% supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Almond Oil 5%",
    aboutDescription: "Almond Oil 5% from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its soft, nutty and sweet character, it is widely used in massage blends, hair and body oils, soaps, creams and cosmetic bases. We supply almond oil 5% to cosmetic brands, spas, salons and soap makers across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for massage blends and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy almond oil in bulk in Mumbai?",
        answer: "You can buy almond oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship almond oil 5% across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for almond oil 5%, in sample and bulk quantities."
      },
      {
        question: "Who uses almond oil 5%?",
        answer: "It is commonly used by cosmetic brands, spas, salons and soap makers, mainly for massage blends, hair and body oils, soaps, creams and cosmetic bases."
      }
    ],
    relatedSlugs: ["apricot-oil", "avocado-oil", "argan-oil"]
  },

  "anethol": {
    slug: "anethol",
    botanicalName: "Aroma chemical (anethole)",
    categoryType: "Aroma Chemical",
    seoTitle: "Anethol | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure anethol in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Anethol – Pure, Best Quality Anethol Supplier in Mumbai",
    primaryKeyword: "anethol",
    secondaryKeywords: [
      "anethole supplier India",
      "anethol wholesale Mumbai",
      "anethole for fragrance and flavour",
      "trans anethole supplier"
    ],
    imageAlt: "Pure Anethol – best quality anethol supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Anethol",
    aboutDescription: "Anethol from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its sweet, anise-like and licorice-like character, it is widely used in fragrance and flavour compounding and industrial formulations. We supply anethol to fragrance houses, flavour houses and manufacturers across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for fragrance and flavour compounding and industrial formulations and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy anethol in bulk in Mumbai?",
        answer: "You can buy anethol in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship anethol across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for anethol, in sample and bulk quantities."
      },
      {
        question: "Who uses anethol?",
        answer: "It is commonly used by fragrance houses, flavour houses and manufacturers, mainly for fragrance and flavour compounding and industrial formulations."
      }
    ],
    relatedSlugs: ["anise-oil", "fennel-seed-oil", "d-limonene"]
  },

  "anise-oil": {
    slug: "anise-oil",
    botanicalName: "Pimpinella anisum",
    categoryType: "Essential Oil",
    seoTitle: "Anise Oil | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure anise oil in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Anise Oil – Pure, Best Quality Anise Oil Supplier in Mumbai",
    primaryKeyword: "anise essential oil",
    secondaryKeywords: [
      "anise oil supplier India",
      "pure anise oil wholesale",
      "aniseed oil bulk Mumbai",
      "best quality anise oil"
    ],
    imageAlt: "Pure Anise Oil – best quality anise oil supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Anise Oil",
    aboutDescription: "Anise Oil from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its sweet, spicy, licorice-like and warm character, it is widely used in fragrance and flavour work, soaps, candles, diffuser blends and perfumery. We supply anise oil to fragrance houses, candle makers and soap manufacturers across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for fragrance and flavour work and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy anise essential oil in bulk in Mumbai?",
        answer: "You can buy anise essential oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship anise oil across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for anise oil, in sample and bulk quantities."
      },
      {
        question: "Who uses anise oil?",
        answer: "It is commonly used by fragrance houses, candle makers and soap manufacturers, mainly for fragrance and flavour work, soaps, candles, diffuser blends and perfumery."
      }
    ],
    relatedSlugs: ["anethol", "fennel-seed-oil", "caraway-oil"]
  },

  "apricot-oil": {
    slug: "apricot-oil",
    botanicalName: "Prunus armeniaca (carrier oil)",
    categoryType: "Carrier Oil",
    seoTitle: "Apricot Oil | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure apricot oil in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Apricot Oil – Pure, Best Quality Apricot Oil Supplier in Mumbai",
    primaryKeyword: "apricot oil",
    secondaryKeywords: [
      "apricot kernel oil wholesale",
      "apricot carrier oil supplier India",
      "apricot oil bulk Mumbai",
      "pure apricot oil"
    ],
    imageAlt: "Pure Apricot Oil – best quality apricot oil supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Apricot Oil",
    aboutDescription: "Apricot Oil from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its very mild, light and softly nutty character, it is widely used in massage oils, facial oils, body oils, creams and as a carrier for essential oil blends. We supply apricot oil to cosmetic brands, spas and salons across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for massage oils and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy apricot oil in bulk in Mumbai?",
        answer: "You can buy apricot oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship apricot oil across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for apricot oil, in sample and bulk quantities."
      },
      {
        question: "Who uses apricot oil?",
        answer: "It is commonly used by cosmetic brands, spas and salons, mainly for massage oils, facial oils, body oils, creams and as a carrier for essential oil blends."
      }
    ],
    relatedSlugs: ["almond-oil-5", "avocado-oil", "argan-oil"]
  },

  "avocado-oil": {
    slug: "avocado-oil",
    botanicalName: "Persea americana (carrier oil)",
    categoryType: "Carrier Oil",
    seoTitle: "Avocado Oil | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure avocado oil in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Avocado Oil – Pure, Best Quality Avocado Oil Supplier in Mumbai",
    primaryKeyword: "avocado oil",
    secondaryKeywords: [
      "avocado carrier oil supplier",
      "avocado oil wholesale India",
      "avocado oil bulk Mumbai",
      "pure avocado oil for cosmetics"
    ],
    imageAlt: "Pure Avocado Oil – best quality avocado oil supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Avocado Oil",
    aboutDescription: "Avocado Oil from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its mild, rich and lightly nutty character, it is widely used in skincare and haircare formulations, massage oils, creams and as a base for blends. We supply avocado oil to cosmetic brands, haircare brands and spas across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for skincare and haircare formulations and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy avocado oil in bulk in Mumbai?",
        answer: "You can buy avocado oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship avocado oil across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for avocado oil, in sample and bulk quantities."
      },
      {
        question: "Who uses avocado oil?",
        answer: "It is commonly used by cosmetic brands, haircare brands and spas, mainly for skincare and haircare formulations, massage oils, creams and as a base for blends."
      }
    ],
    relatedSlugs: ["argan-oil", "almond-oil-5", "jojoba-oil"]
  },

  "argan-oil": {
    slug: "argan-oil",
    botanicalName: "Argania spinosa (carrier oil)",
    categoryType: "Carrier Oil",
    seoTitle: "Argan Oil | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure argan oil in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Argan Oil – Pure, Best Quality Argan Oil Supplier in Mumbai",
    primaryKeyword: "argan oil",
    secondaryKeywords: [
      "argan oil wholesale India",
      "pure argan oil supplier Mumbai",
      "argan oil for hair formulations",
      "argan carrier oil bulk"
    ],
    imageAlt: "Pure Argan Oil – best quality argan oil supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Argan Oil",
    aboutDescription: "Argan Oil from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its mild, light and softly nutty character, it is widely used in hair serums, skincare formulations, massage and beauty oils. We supply argan oil to cosmetic brands, haircare brands and salons across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for hair serums and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy argan oil in bulk in Mumbai?",
        answer: "You can buy argan oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship argan oil across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for argan oil, in sample and bulk quantities."
      },
      {
        question: "Who uses argan oil?",
        answer: "It is commonly used by cosmetic brands, haircare brands and salons, mainly for hair serums, skincare formulations, massage and beauty oils."
      }
    ],
    relatedSlugs: ["avocado-oil", "almond-oil-5", "rose-hip"]
  },

  "basil-oil": {
    slug: "basil-oil",
    botanicalName: "Ocimum basilicum",
    categoryType: "Essential Oil",
    seoTitle: "Basil Oil | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure basil oil in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Basil Oil – Pure, Best Quality Basil Oil Supplier in Mumbai",
    primaryKeyword: "basil essential oil",
    secondaryKeywords: [
      "pure basil oil wholesale",
      "basil oil supplier India",
      "basil oil bulk Mumbai",
      "best quality basil oil"
    ],
    imageAlt: "Pure Basil Oil – best quality basil oil supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Basil Oil",
    aboutDescription: "Basil Oil from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its fresh, herbal, sweet and slightly spicy character, it is widely used in diffuser blends, soaps, massage blends, fragrance work and flavour applications. We supply basil oil to fragrance makers, soap manufacturers and wellness brands across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for diffuser blends and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy basil essential oil in bulk in Mumbai?",
        answer: "You can buy basil essential oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship basil oil across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for basil oil, in sample and bulk quantities."
      },
      {
        question: "Who uses basil oil?",
        answer: "It is commonly used by fragrance makers, soap manufacturers and wellness brands, mainly for diffuser blends, soaps, massage blends, fragrance work and flavour applications."
      }
    ],
    relatedSlugs: ["holy-basil-oil", "rosemary-oil", "bergamot-oil"]
  },

  "bergamot-oil": {
    slug: "bergamot-oil",
    botanicalName: "Citrus bergamia",
    categoryType: "Essential Oil",
    seoTitle: "Bergamot Oil | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure bergamot oil in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Bergamot Oil – Pure, Best Quality Bergamot Oil Supplier in Mumbai",
    primaryKeyword: "bergamot essential oil",
    secondaryKeywords: [
      "pure bergamot oil wholesale",
      "bergamot oil for perfumery",
      "bergamot oil supplier Mumbai",
      "best quality bergamot oil"
    ],
    imageAlt: "Pure Bergamot Oil – best quality bergamot oil supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Bergamot Oil",
    aboutDescription: "Bergamot Oil from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its bright, citrusy, fresh and slightly floral character, it is widely used in perfumery, candles, soaps, room sprays and diffuser blends. We supply bergamot oil to perfume houses, candle makers and soap manufacturers across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for perfumery and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy bergamot essential oil in bulk in Mumbai?",
        answer: "You can buy bergamot essential oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship bergamot oil across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for bergamot oil, in sample and bulk quantities."
      },
      {
        question: "Who uses bergamot oil?",
        answer: "It is commonly used by perfume houses, candle makers and soap manufacturers, mainly for perfumery, candles, soaps, room sprays and diffuser blends."
      }
    ],
    relatedSlugs: ["lemon-oil", "orange-oil", "lavender-oil"]
  },

  "black-pepper-oil": {
    slug: "black-pepper-oil",
    botanicalName: "Piper nigrum",
    categoryType: "Essential Oil",
    seoTitle: "Black Pepper Oil | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure black pepper oil in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Black Pepper Oil – Pure, Best Quality Black Pepper Oil Supplier in Mumbai",
    primaryKeyword: "black pepper essential oil",
    secondaryKeywords: [
      "pure black pepper oil wholesale",
      "black pepper oil supplier India",
      "black pepper oil bulk Mumbai",
      "best quality black pepper oil"
    ],
    imageAlt: "Pure Black Pepper Oil – best quality black pepper oil supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Black Pepper Oil",
    aboutDescription: "Black Pepper Oil from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its warm, spicy, woody and sharp character, it is widely used in massage oils, warming balms, fragrance blends and flavour work. We supply black pepper oil to balm makers, spas, fragrance houses and wellness brands across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for massage oils and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy black pepper essential oil in bulk in Mumbai?",
        answer: "You can buy black pepper essential oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship black pepper oil across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for black pepper oil, in sample and bulk quantities."
      },
      {
        question: "Who uses black pepper oil?",
        answer: "It is commonly used by balm makers, spas, fragrance houses and wellness brands, mainly for massage oils, warming balms, fragrance blends and flavour work."
      }
    ],
    relatedSlugs: ["ginger-oil", "ajowain-oil", "cardamom-oil"]
  },

  "bhimseni-kapoor": {
    slug: "bhimseni-kapoor",
    botanicalName: "Traditional Indian camphor",
    categoryType: "Traditional Extract",
    seoTitle: "Bhimseni Kapoor | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure bhimseni kapoor in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Bhimseni Kapoor – Pure, Best Quality Bhimseni Kapoor Supplier in Mumbai",
    primaryKeyword: "bhimseni kapoor",
    secondaryKeywords: [
      "bhimseni camphor supplier",
      "bhimseni kapoor wholesale Mumbai",
      "pure camphor supplier India",
      "bhimseni kapur bulk"
    ],
    imageAlt: "Pure Bhimseni Kapoor – best quality bhimseni kapoor supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Bhimseni Kapoor",
    aboutDescription: "Bhimseni Kapoor from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its strong, cooling, camphoraceous and penetrating character, it is widely used in traditional rituals, balms, incense and fragrance preparations. We supply bhimseni kapoor to incense and balm makers, fragrance houses and traditional-product brands across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for traditional rituals and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy bhimseni kapoor in bulk in Mumbai?",
        answer: "You can buy bhimseni kapoor in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship bhimseni kapoor across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for bhimseni kapoor, in sample and bulk quantities."
      },
      {
        question: "Who uses bhimseni kapoor?",
        answer: "It is commonly used by incense and balm makers, fragrance houses and traditional-product brands, mainly for traditional rituals, balms, incense and fragrance preparations."
      }
    ],
    relatedSlugs: ["camphor-oil", "camphor-powder", "menthol-crystal"]
  },

  "cajuput-oil": {
    slug: "cajuput-oil",
    botanicalName: "Melaleuca leucadendra",
    categoryType: "Essential Oil",
    seoTitle: "Cajuput Oil | Pure & Best Quality – Soham Enterprises",
    metaDescription: "Buy pure cajuput oil in bulk from Soham Enterprises, Mumbai. Best quality, lab-tested, same-day Mumbai delivery & pan-India shipping. Get a quote.",
    h1: "Cajuput Oil – Pure, Best Quality Cajuput Oil Supplier in Mumbai",
    primaryKeyword: "cajuput essential oil",
    secondaryKeywords: [
      "pure cajuput oil wholesale",
      "cajuput oil supplier India",
      "cajuput oil bulk Mumbai",
      "best quality cajuput oil"
    ],
    imageAlt: "Pure Cajuput Oil – best quality cajuput oil supplier in Mumbai, Soham Enterprises",
    aboutHeading: "About Cajuput Oil",
    aboutDescription: "Cajuput Oil from Soham Enterprises is supplied for businesses that need consistent, good-quality raw material. Known for its fresh, camphoraceous, fruity-herbal and cooling character, it is widely used in balms, massage oils, chest and muscle rubs, soaps and diffuser blends. We supply cajuput oil to balm makers, spas, cosmetic and personal-care manufacturers across Mumbai and India, with same-day delivery in Mumbai and pan-India shipping. Samples, bulk quantities and batch details are available on request, so you can check the oil against your own formulation before you order.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for balms and more",
      "Bulk and trade quantities; samples on request",
      "Same-day Mumbai delivery; pan-India shipping",
      "Batch quality details available on request"
    ],
    faqs: [
      {
        question: "Where can I buy cajuput essential oil in bulk in Mumbai?",
        answer: "You can buy cajuput essential oil in bulk from Soham Enterprises, Kalbadevi, Zaveri Bazaar, Mumbai 400002. Call +91 99309 96570 or email sohamessentialoilsofficial@gmail.com for a quote."
      },
      {
        question: "Do you ship cajuput oil across India?",
        answer: "Yes. We offer same-day delivery in Mumbai and pan-India shipping for cajuput oil, in sample and bulk quantities."
      },
      {
        question: "Who uses cajuput oil?",
        answer: "It is commonly used by balm makers, spas, cosmetic and personal-care manufacturers, mainly for balms, massage oils, chest and muscle rubs, soaps and diffuser blends."
      }
    ],
    relatedSlugs: ["tea-tree-oil", "eucalyptus-oil", "peppermint-oil"]
  },
  "eucalyptus-oil": {
    slug: "eucalyptus-oil",
    botanicalName: "Eucalyptus globulus",
    categoryType: "Essential Oil",
    seoTitle: "Eucalyptus Oil Supplier in Mumbai | Soham Enterprises",
    metaDescription: "Buy Eucalyptus Essential Oil in bulk from Soham Enterprises, Kalbadevi, Mumbai. Request samples, packaging options, and wholesale quotations.",
    h1: "Eucalyptus Oil Wholesale Supplier in Mumbai",
    primaryKeyword: "eucalyptus essential oil supplier mumbai",
    secondaryKeywords: ["eucalyptus oil wholesale mumbai", "bulk eucalyptus oil india"],
    imageAlt: "Eucalyptus Essential Oil wholesale supplier in Mumbai - Soham Enterprises",
    aboutHeading: "About Eucalyptus Oil",
    aboutDescription: "Eucalyptus Oil from Soham Enterprises is supplied for soaps, balms, room sprays, diffuser blends, and personal care formulations. Operating from Kalbadevi, Mumbai since 2014, we provide trial packs starting from 100 ml alongside bulk commercial quantities.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Suitable for soaps, balms, diffusers, and home care formulations",
      "Trial packs and bulk commercial quantities available",
      "Same-day Mumbai delivery and pan-India courier dispatch",
      "Product documentation shared on request where available"
    ],
    faqs: [
      {
        question: "Where can I buy Eucalyptus Oil in bulk in Mumbai?",
        answer: "You can order Eucalyptus Oil in trial or bulk quantities from Soham Enterprises, 20/24 Old Hanuman Lane, Kalbadevi, Mumbai 400002. Call +91 99309 96570 or WhatsApp +91 99302 82855."
      },
      {
        question: "Can I request a sample of Eucalyptus Oil before bulk ordering?",
        answer: "Yes. Paid sample packs starting from 100 ml are available so you can test the aroma and performance in your formulation."
      }
    ],
    relatedSlugs: ["peppermint-oil", "tea-tree-oil", "rosemary-oil"]
  },
  "lemongrass-oil": {
    slug: "lemongrass-oil",
    botanicalName: "Cymbopogon flexuosus",
    categoryType: "Essential Oil",
    seoTitle: "Lemongrass Oil Supplier in Mumbai | Soham Enterprises",
    metaDescription: "Source Lemongrass Essential Oil in bulk from Soham Enterprises, Kalbadevi, Mumbai. Available for soaps, home care, candles, and diffusers.",
    h1: "Lemongrass Oil Wholesale Supplier in Mumbai",
    primaryKeyword: "lemongrass essential oil supplier mumbai",
    secondaryKeywords: ["lemongrass oil wholesale mumbai", "bulk lemongrass oil"],
    imageAlt: "Lemongrass Essential Oil wholesale supplier in Mumbai - Soham Enterprises",
    aboutHeading: "About Lemongrass Oil",
    aboutDescription: "Lemongrass Oil is a crisp, citrus-herbaceous essential oil widely used in cold-process soaps, floor cleaners, candles, room sprays, and aromatherapy blends. Soham Enterprises supplies Lemongrass Oil from Kalbadevi, Mumbai for both small-batch makers and commercial manufacturers.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Popular for soaps, candles, home care, and diffuser blends",
      "Pack sizes from 100 ml samples to 25 kg bulk drums",
      "Same-day Mumbai delivery and pan-India dispatch",
      "COA and batch details shared on request where available"
    ],
    faqs: [
      {
        question: "Do you supply Lemongrass Oil for soap and home care manufacturing?",
        answer: "Yes. Soap makers and home-care manufacturers source Lemongrass Oil in 1 kg, 5 kg, and 25 kg packs from our Kalbadevi, Mumbai office."
      },
      {
        question: "How can I get current wholesale pricing for Lemongrass Oil?",
        answer: "Message +91 99302 82855 on WhatsApp or call +91 99309 96570 with your required quantity for an updated quote."
      }
    ],
    relatedSlugs: ["citronella-oil", "lemon-oil", "eucalyptus-oil"]
  },
  "citronella-oil": {
    slug: "citronella-oil",
    botanicalName: "Cymbopogon winterianus",
    categoryType: "Essential Oil",
    seoTitle: "Citronella Oil Supplier in Mumbai | Soham Enterprises",
    metaDescription: "Buy Citronella Essential Oil in bulk from Soham Enterprises, Kalbadevi, Mumbai for candles, soaps, and outdoor home care formulations.",
    h1: "Citronella Oil Wholesale Supplier in Mumbai",
    primaryKeyword: "citronella essential oil supplier mumbai",
    secondaryKeywords: ["citronella oil wholesale mumbai", "citronella oil for candles"],
    imageAlt: "Citronella Essential Oil wholesale supplier in Mumbai - Soham Enterprises",
    aboutHeading: "About Citronella Oil",
    aboutDescription: "Citronella Oil is a fresh, lemony essential oil commonly used in outdoor candles, soaps, surface cleaners, and insect-repellent blends. Supplied from Kalbadevi, Mumbai in trial and bulk commercial packs.",
    keyFeatures: [
      "Supplied from Kalbadevi, Mumbai since 2014",
      "Widely used in outdoor candles, soaps, and home-care sprays",
      "Samples from 100 ml and bulk 5 kg / 25 kg packs available",
      "Same-day Mumbai delivery and pan-India shipping"
    ],
    faqs: [
      {
        question: "Is Citronella Oil available for candle making in bulk?",
        answer: "Yes. Candle makers and home-care brands can order Citronella Oil in 500 ml, 1 kg, 5 kg, and 25 kg quantities from Soham Enterprises, Mumbai."
      }
    ],
    relatedSlugs: ["lemongrass-oil", "lemon-oil", "eucalyptus-oil"]
  },
  "orange-oil": {
    slug: "orange-oil",
    botanicalName: "Citrus sinensis",
    categoryType: "Essential Oil",
    seoTitle: "Orange Oil Supplier in Mumbai | Soham Enterprises",
    metaDescription: "Wholesale Sweet Orange Essential Oil from Soham Enterprises, Kalbadevi, Mumbai for soaps, cosmetics, cleaners, and fragrance blends.",
    h1: "Orange Oil Wholesale Supplier in Mumbai",
    primaryKeyword: "orange essential oil supplier mumbai",
    secondaryKeywords: ["sweet orange oil wholesale mumbai", "bulk orange oil india"],
    imageAlt: "Orange Essential Oil wholesale supplier in Mumbai - Soham Enterprises",
    aboutHeading: "About Orange Oil",
    aboutDescription: "Orange Oil offers a bright, sweet citrus aroma suited for soaps, personal care products, household cleaners, and uplifting diffuser blends. Available from Soham Enterprises in Kalbadevi, Mumbai.",
    keyFeatures: [
      "Supplied directly from Soham Enterprises, Kalbadevi, Mumbai",
      "Ideal for soaps, cosmetic formulations, and citrus blends",
      "Available in sample and bulk trade packaging",
      "Pan-India dispatch with GST invoicing"
    ],
    faqs: [
      {
        question: "Where can I source bulk Orange Oil in Mumbai?",
        answer: "Contact Soham Enterprises in Kalbadevi, Mumbai at +91 99309 96570 or WhatsApp +91 99302 82855 for current Orange Oil stock and wholesale rates."
      }
    ],
    relatedSlugs: ["lemon-oil", "bergamot-oil", "lemongrass-oil"]
  },
  "lemon-oil": {
    slug: "lemon-oil",
    botanicalName: "Citrus limon",
    categoryType: "Essential Oil",
    seoTitle: "Lemon Oil Supplier in Mumbai | Soham Enterprises",
    metaDescription: "Buy Lemon Essential Oil in bulk from Soham Enterprises, Kalbadevi, Mumbai for perfumery, soaps, cleaners, and personal care.",
    h1: "Lemon Oil Wholesale Supplier in Mumbai",
    primaryKeyword: "lemon essential oil supplier mumbai",
    secondaryKeywords: ["lemon oil wholesale mumbai", "bulk lemon oil india"],
    imageAlt: "Lemon Essential Oil wholesale supplier in Mumbai - Soham Enterprises",
    aboutHeading: "About Lemon Oil",
    aboutDescription: "Lemon Oil provides a clean, zesty citrus top note for soaps, surface care, diffusers, and fragrance compounds. Supplied from our Kalbadevi, Mumbai office for trial and commercial orders.",
    keyFeatures: [
      "Supplied from Kalbadevi, Mumbai since 2014",
      "Used in soaps, cleaners, diffusers, and fragrance blending",
      "Trial packs and bulk quantities available",
      "Same-day Mumbai delivery and pan-India courier"
    ],
    faqs: [
      {
        question: "Do you supply Lemon Oil in bulk quantities?",
        answer: "Yes. We supply Lemon Oil in 500 ml, 1 kg, 5 kg, and 25 kg packs, alongside 100 ml sample bottles for evaluation."
      }
    ],
    relatedSlugs: ["orange-oil", "lemongrass-oil", "bergamot-oil"]
  },
  "clove-oil-pg": {
    slug: "clove-oil-pg",
    botanicalName: "Syzygium aromaticum",
    categoryType: "Essential Oil",
    seoTitle: "Clove Oil Supplier in Mumbai | Soham Enterprises",
    metaDescription: "Source Clove Oil (PG) in bulk from Soham Enterprises, Kalbadevi, Mumbai for oral care, balms, soaps, and fragrance formulations.",
    h1: "Clove Oil (PG) Wholesale Supplier in Mumbai",
    primaryKeyword: "clove oil supplier mumbai",
    secondaryKeywords: ["clove oil wholesale mumbai", "bulk clove oil india"],
    imageAlt: "Clove Oil (PG) wholesale supplier in Mumbai - Soham Enterprises",
    aboutHeading: "About Clove Oil (PG)",
    aboutDescription: "Clove Oil (PG) is a warm, spicy aromatic oil widely used in oral care, topical balms, soaps, and spicy fragrance blends. Available from Soham Enterprises in Kalbadevi, Mumbai.",
    keyFeatures: [
      "Supplied from Kalbadevi, Mumbai since 2014",
      "Used in oral care, balms, soaps, and perfumery",
      "Samples and bulk trade quantities available",
      "Pan-India dispatch with GST invoicing"
    ],
    faqs: [
      {
        question: "Where can I buy Clove Oil in bulk in Mumbai?",
        answer: "Soham Enterprises supplies Clove Oil (PG) and Clove Leaf Oil from Kalbadevi, Mumbai. Call +91 99309 96570 or WhatsApp +91 99302 82855 for a quote."
      }
    ],
    relatedSlugs: ["clove-leaf-oil", "cinnamon-oil", "ajowain-oil"]
  },
  "cinnamon-oil": {
    slug: "cinnamon-oil",
    botanicalName: "Cinnamomum verum / zeylanicum",
    categoryType: "Essential Oil",
    seoTitle: "Cinnamon Oil Supplier in Mumbai | Soham Enterprises",
    metaDescription: "Buy Cinnamon Essential Oil in bulk from Soham Enterprises, Kalbadevi, Mumbai for candles, soaps, and warm fragrance formulations.",
    h1: "Cinnamon Oil Wholesale Supplier in Mumbai",
    primaryKeyword: "cinnamon essential oil supplier mumbai",
    secondaryKeywords: ["cinnamon oil wholesale mumbai", "bulk cinnamon oil india"],
    imageAlt: "Cinnamon Essential Oil wholesale supplier in Mumbai - Soham Enterprises",
    aboutHeading: "About Cinnamon Oil",
    aboutDescription: "Cinnamon Oil offers a rich, warm, spicy aroma suited for festive candles, specialty soaps, and perfumery accords. Supplied from Soham Enterprises, Kalbadevi, Mumbai.",
    keyFeatures: [
      "Supplied from Kalbadevi, Mumbai since 2014",
      "Popular for candles, specialty soaps, and warm fragrance blends",
      "Trial packs and bulk quantities available on enquiry",
      "Same-day Mumbai delivery and pan-India shipping"
    ],
    faqs: [
      {
        question: "Can I order Cinnamon Oil for candle and soap making?",
        answer: "Yes. We supply Cinnamon Oil in sample and bulk pack sizes for candle makers, soap brands, and fragrance formulators."
      }
    ],
    relatedSlugs: ["cinnamon-bark-oil", "cinnamon-leaf-oil", "clove-oil-pg"]
  }
};
