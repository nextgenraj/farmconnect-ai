export const PRODUCE_CATEGORIES = [
  "Vegetables",
  "Fruits",
  "Grains",
  "Dairy & Honey",
  "Herbs",
];

export const PRODUCE_UNITS = ["kg", "lb", "bunch", "dozen", "jar", "crate"];

export const CATEGORY_IMAGES = {
  Vegetables: "/images/vegetables.svg",
  Fruits: "/images/fruits.svg",
  Grains: "/images/grains.svg",
  "Dairy & Honey": "/images/honey.svg",
  Herbs: "/images/herbs.svg",
};

export const INITIAL_PRODUCE = [
  {
    id: "prod-tomato-01",
    name: "Heirloom Roma Tomatoes",
    category: "Vegetables",
    price: 3.8,
    unit: "kg",
    stock: 45,
    farmerName: "Elena Vasquez",
    farmName: "Sunridge Valley Farm",
    location: "Sonoma, CA",
    harvestDate: "2026-12-08",
    isOrganic: true,
    aiAssisted: true,
    description:
      "Sun-ripened Heirloom Roma tomatoes picked at peak sweetness for rich sauces, roasting, and fresh table salads. Grown without synthetic pesticides in mineral-rich valley soil.",
    storageTip:
      "Store stem-side down at cool room temperature away from direct sun; avoid refrigerating until fully ripe.",
    image: "/images/tomatoes.svg",
    createdAt: "2026-12-08T08:15:00.000Z",
  },
  {
    id: "prod-honey-02",
    name: "Wildflower Raw Forest Honey",
    category: "Dairy & Honey",
    price: 12.5,
    unit: "jar",
    stock: 22,
    farmerName: "Harish Patel",
    farmName: "Meadowbrook Apiary",
    location: "Napa, CA",
    harvestDate: "2026-12-05",
    isOrganic: true,
    aiAssisted: true,
    description:
      "Unfiltered, cold-extracted wildflower honey harvested from hillside clover and sage blossoms. Retains natural pollen, enzymes, and a warm floral finish.",
    storageTip:
      "Keep tightly sealed in a cool pantry. If natural crystallization occurs, place the jar in warm water.",
    image: "/images/honey.svg",
    createdAt: "2026-12-06T10:30:00.000Z",
  },
  {
    id: "prod-spinach-03",
    name: "Crisp Baby Spinach Greens",
    category: "Vegetables",
    price: 2.9,
    unit: "bunch",
    stock: 60,
    farmerName: "Marcus Green",
    farmName: "Riverbend Hydroponics",
    location: "Davis, CA",
    harvestDate: "2026-12-09",
    isOrganic: true,
    aiAssisted: false,
    description:
      "Tender, triple-rinsed baby spinach harvested before sunrise for maximum crunch and bright emerald color. Ready for smoothies, sautéing, or fresh salads.",
    storageTip:
      "Wrap lightly in a dry paper towel inside a breathable container in the crisper drawer for up to 6 days.",
    image: "/images/vegetables.svg",
    createdAt: "2026-12-09T06:00:00.000Z",
  },
  {
    id: "prod-apple-04",
    name: "Honeycrisp Orchard Apples",
    category: "Fruits",
    price: 4.2,
    unit: "kg",
    stock: 54,
    farmerName: "Clara Lindholm",
    farmName: "Orchard Crest Acres",
    location: "Sebastopol, CA",
    harvestDate: "2026-12-07",
    isOrganic: false,
    aiAssisted: true,
    description:
      "Snappy, juicy Honeycrisp apples balancing honeyed sweetness with bright orchard acidity. Hand-sorted for zero bruising and ideal for snacking or crisp pies.",
    storageTip:
      "Store in the refrigerator crisper drawer at 1–4°C to preserve crispness for several weeks.",
    image: "/images/fruits.svg",
    createdAt: "2026-12-07T09:45:00.000Z",
  },
  {
    id: "prod-quinoa-05",
    name: "Stone-Milled Heirloom Emmer Grain",
    category: "Grains",
    price: 5.4,
    unit: "kg",
    stock: 32,
    farmerName: "Samuel Okafor",
    farmName: "Golden Plains Cooperative",
    location: "Yolo County, CA",
    harvestDate: "2026-11-29",
    isOrganic: true,
    aiAssisted: true,
    description:
      "Nutty, ancient heirloom emmer grain harvested from dry-farmed plots and gently cleaned for wholesome pilafs, sourdough porridge, and hearty winter bowls.",
    storageTip:
      "Keep in an airtight glass jar in a cool, dark cupboard for up to 8 months.",
    image: "/images/grains.svg",
    createdAt: "2026-12-02T11:20:00.000Z",
  },
  {
    id: "prod-basil-06",
    name: "Sweet Genovese Basil",
    category: "Herbs",
    price: 2.25,
    unit: "bunch",
    stock: 38,
    farmerName: "Elena Vasquez",
    farmName: "Sunridge Valley Farm",
    location: "Sonoma, CA",
    harvestDate: "2026-12-09",
    isOrganic: true,
    aiAssisted: false,
    description:
      "Fragrant, broad-leaf Genovese basil cut fresh with stems intact for vibrant homemade pesto, Margherita pizzas, and aromatic broths.",
    storageTip:
      "Trim stems and stand upright in a glass with an inch of water at room temperature—never freeze fresh leaves.",
    image: "/images/herbs.svg",
    createdAt: "2026-12-09T07:10:00.000Z",
  },
  {
    id: "prod-citrus-07",
    name: "Mandarin Clementine Crate",
    category: "Fruits",
    price: 16.0,
    unit: "crate",
    stock: 15,
    farmerName: "Diego Morales",
    farmName: "Citrus Ridge Groves",
    location: "Ojai, CA",
    harvestDate: "2026-12-07",
    isOrganic: true,
    aiAssisted: true,
    description:
      "Seedless, easy-peel Ojai mandarins bursting with bright winter citrus aroma. Packed in a breathable 5 kg wooden farm crate straight from the grove.",
    storageTip:
      "Keep in a cool, ventilated basket for up to a week or refrigerate to extend juiciness for 3 weeks.",
    image: "/images/fruits.svg",
    createdAt: "2026-12-07T15:00:00.000Z",
  },
  {
    id: "prod-carrot-08",
    name: "Rainbow Bunching Carrots",
    category: "Vegetables",
    price: 3.1,
    unit: "bunch",
    stock: 48,
    farmerName: "Clara Lindholm",
    farmName: "Orchard Crest Acres",
    location: "Sebastopol, CA",
    harvestDate: "2026-12-08",
    isOrganic: true,
    aiAssisted: true,
    description:
      "Sweet purple, golden, and classic orange carrots pulled with feathery tops intact. Harvested after crisp mornings for naturally concentrated sugars.",
    storageTip:
      "Twist off leafy tops before refrigerating in a damp cloth bag so roots stay firm and sweet.",
    image: "/images/vegetables.svg",
    createdAt: "2026-12-08T12:00:00.000Z",
  },
];

export const INITIAL_ORDERS = [
  {
    id: "ord-1001",
    buyerName: "Maya Lin",
    buyerEmail: "maya.lin@example.com",
    deliveryAddress: "412 Oakridge Ave, Petaluma, CA 94952",
    deliveryWindow: "Morning Farm Run (8 AM - 12 PM)",
    items: [
      {
        produceId: "prod-tomato-01",
        name: "Heirloom Roma Tomatoes",
        price: 3.8,
        unit: "kg",
        quantity: 3,
      },
      {
        produceId: "prod-basil-06",
        name: "Sweet Genovese Basil",
        price: 2.25,
        unit: "bunch",
        quantity: 2,
      },
    ],
    totalAmount: 15.9,
    status: "Confirmed",
    createdAt: "2026-12-08T16:40:00.000Z",
  },
];
