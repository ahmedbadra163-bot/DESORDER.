// DESORDRE - Mock Product Database

const PRODUCTS = [
  {
    id: "tshirt-black",
    name: "DESORDRE OVERSIZED T-SHIRT - BLACK",
    price: 95,
    images: ["assets/images/products/tshirt_black.png"],
    collections: ["Oversized", "Essential"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: { "XS": 12, "S": 24, "M": 18, "L": 8, "XL": 4 },
    description: "Crafted from heavy 280GSM organic cotton, the DESORDRE Oversized T-Shirt in premium matte black features a relaxed silhouette, dropped shoulders, and a thick ribbed collar. Finished with a clean minimalist branding print at the neck.",
    features: [
      "280GSM heavy organic cotton",
      "Dropped shoulders and relaxed fit",
      "Pre-shrunk, combed fibers",
      "Minimalist tonal brand detail",
      "Made in Portugal"
    ],
    rating: 4.9,
    reviews: [
      { author: "Alex K.", rating: 5, date: "2026-05-18", text: "The weight of this tee is perfect. Holds its shape wash after wash." },
      { author: "Marc D.", rating: 5, date: "2026-05-10", text: "Best oversized fit I've found. Extremely high quality." }
    ]
  },
  {
    id: "tshirt-white",
    name: "DESORDRE OVERSIZED T-SHIRT - WHITE",
    price: 95,
    images: ["assets/images/products/tshirt_white.png"],
    collections: ["Oversized", "Summer"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: { "XS": 8, "S": 15, "M": 20, "L": 12, "XL": 3 },
    description: "A counterpart to our signature black tee. The DESORDRE Oversized T-Shirt in optic white is constructed from heavy 280GSM organic cotton. Perfect drape, ultra-durable, clean style.",
    features: [
      "280GSM heavy organic cotton",
      "Optic white shade",
      "Dropped shoulders and relaxed fit",
      "Pre-shrunk",
      "Made in Portugal"
    ],
    rating: 4.8,
    reviews: [
      { author: "Lucas M.", rating: 5, date: "2026-05-20", text: "Perfect white tee. Not see-through at all." }
    ]
  },
  {
    id: "hoodie-black",
    name: "DESORDRE SIGNATURE HOODIE - BLACK",
    price: 180,
    images: ["assets/images/products/hoodie_black.png"],
    collections: ["Essential", "Limited"],
    sizes: ["S", "M", "L", "XL"],
    stock: { "S": 10, "M": 14, "L": 6, "XL": 2 },
    description: "A structural masterpiece. The DESORDRE Signature Hoodie is cut from 450GSM ultra-dense organic cotton loopback French terry. Features a double-layered hood without drawstrings for a clean, architectural look.",
    features: [
      "450GSM organic French terry",
      "Double-lined hood without drawstrings",
      "Oversized boxy fit",
      "Ribbed side panels",
      "Made in Portugal"
    ],
    rating: 5.0,
    reviews: [
      { author: "Sarah L.", rating: 5, date: "2026-05-12", text: "Incredibly thick and luxurious. Worth every single cent." }
    ]
  },
  {
    id: "hoodie-white",
    name: "DESORDRE SIGNATURE HOODIE - WHITE",
    price: 180,
    images: ["assets/images/products/hoodie_white.png"],
    collections: ["Essential", "Summer"],
    sizes: ["S", "M", "L", "XL"],
    stock: { "S": 5, "M": 8, "L": 7, "XL": 4 },
    description: "Our signature structural hoodie in clean white. Made from 450GSM organic cotton terry, offering a premium heavy feel and a structured, oversized shape.",
    features: [
      "450GSM organic French terry",
      "Double-lined hood",
      "Boxy structural fit",
      "Pre-shrunk",
      "Made in Portugal"
    ],
    rating: 4.9,
    reviews: [
      { author: "David T.", rating: 5, date: "2026-05-02", text: "Perfect boxy fit. Looks very high-fashion." }
    ]
  },
  {
    id: "sweatshirt-black",
    name: "DESORDRE Crewneck Sweatshirt - BLACK",
    price: 150,
    images: ["assets/images/products/sweatshirt_black.png"],
    collections: ["Oversized", "Connection"],
    sizes: ["S", "M", "L", "XL"],
    stock: { "S": 11, "M": 16, "L": 9, "XL": 5 },
    description: "The DESORDRE Crewneck Sweatshirt features dropped shoulders and clean, minimalist seams. Crafted from 400GSM dense French terry for a high-end streetwear drape.",
    features: [
      "400GSM organic cotton French terry",
      "Relaxed fit crewneck profile",
      "Thick ribbed collar, cuffs, and hem",
      "Tonal logo stitching",
      "Made in Portugal"
    ],
    rating: 4.7,
    reviews: [
      { author: "Eric W.", rating: 5, date: "2026-04-28", text: "Minimalist, clean, and comfortable. Goes with everything." }
    ]
  },
  {
    id: "cap-minimal",
    name: "DESORDRE MINIMALIST CAP - BLACK",
    price: 65,
    images: ["assets/images/products/cap_minimal.svg"],
    collections: ["Connection", "Summer"],
    sizes: ["O/S"],
    stock: { "O/S": 35 },
    description: "A six-panel cap made from washed organic cotton twill. Features an adjustable back strap with a matte black metal buckle and tonal embroidered branding.",
    features: [
      "Washed cotton twill construction",
      "Six-panel profile",
      "Embroidered tonal branding detail",
      "Adjustable clasp buckle",
      "One size fits all"
    ],
    rating: 4.6,
    reviews: [
      { author: "Jane R.", rating: 4, date: "2026-05-15", text: "Nice shape and clean logo. Strap is easy to adjust." }
    ]
  },
  {
    id: "tote-bag",
    name: "DESORDRE CANVAS TOTE - NATURAL",
    price: 110,
    images: ["assets/images/products/tote_bag.svg"],
    collections: ["Connection", "Limited"],
    sizes: ["O/S"],
    stock: { "O/S": 15 },
    description: "An oversized luxury tote bag made from heavy-duty 24oz canvas. Features double-stitched webbed cotton handles, an internal security zip pocket, and high-contrast typography.",
    features: [
      "24oz premium heavy canvas",
      "Reinforced shoulder straps",
      "Internal zipper pocket",
      "Bold printed logo branding",
      "Generous sizing for daily essentials"
    ],
    rating: 4.9,
    reviews: [
      { author: "Tom S.", rating: 5, date: "2026-05-04", text: "This canvas is bulletproof. Fits my laptop and everything else easily." }
    ]
  }
];

// Helper functions for e-commerce logic
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function getProductsByCollection(collectionName) {
  if (collectionName.toLowerCase() === 'all') return PRODUCTS;
  return PRODUCTS.filter(p => p.collections.some(c => c.toLowerCase() === collectionName.toLowerCase()));
}
