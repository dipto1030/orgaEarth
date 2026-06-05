import moringaImg from "@/assets/images/moringa.png";
import turmericImg from "@/assets/images/turmeric.png";
import chiaImg from "@/assets/images/chia.png";

export const products = [
  {
    id: "moringa-leaf-powder",
    name: "Moringa Leaf Powder",
    slug: "moringa-leaf-powder",
    price: 9.99,
    weight: "200g",
    description: "Nutrient-rich energy & immunity booster",
    longDescription: "Our pure, sustainably sourced Moringa Leaf Powder is packed with essential vitamins, minerals, and antioxidants. Known as the 'Miracle Tree', moringa supports natural energy levels, immune function, and overall vitality.",
    rating: 4.5,
    reviews: 128,
    image: moringaImg,
    benefits: ["Boosts natural energy", "Supports immune system", "Rich in antioxidants", "Promotes healthy skin"],
    ingredients: "100% Organic Moringa Oleifera Leaf Powder",
    howToUse: "Add 1-2 teaspoons to your morning smoothie, juice, or warm water. Can also be sprinkled over salads or stirred into soups."
  },
  {
    id: "turmeric-powder",
    name: "Turmeric Powder",
    slug: "turmeric-powder",
    price: 8.99,
    weight: "200g",
    description: "Natural anti-inflammatory & antioxidant",
    longDescription: "Premium quality Turmeric Powder sourced directly from organic farms. High in curcumin, this golden spice is revered for its potent anti-inflammatory properties and antioxidant benefits.",
    rating: 4.5,
    reviews: 96,
    image: turmericImg,
    benefits: ["Natural anti-inflammatory", "Powerful antioxidant", "Supports joint health", "Aids digestion"],
    ingredients: "100% Organic Turmeric Root Powder",
    howToUse: "Mix 1 teaspoon into warm milk for a golden latte, add to curries, or blend into your daily smoothie. Best absorbed when combined with a pinch of black pepper."
  },
  {
    id: "chia-seeds",
    name: "Chia Seeds",
    slug: "chia-seeds",
    price: 7.99,
    weight: "250g",
    description: "Omega-3 rich, fibre & protein source",
    longDescription: "These tiny nutritional powerhouses are packed with Omega-3 fatty acids, fibre, and plant-based protein. Our premium chia seeds help keep you full and energized throughout the day.",
    rating: 4.5,
    reviews: 74,
    image: chiaImg,
    benefits: ["High in Omega-3 fatty acids", "Excellent source of fibre", "Plant-based protein", "Supports sustained energy"],
    ingredients: "100% Organic Black and White Chia Seeds",
    howToUse: "Soak 2 tablespoons in water or plant milk for 15 minutes to make a chia pudding. Sprinkle over oatmeal, yogurt, or blend into smoothies."
  }
];

export const blogPosts = [
  {
    id: "power-of-moringa",
    title: "The Power of Moringa: Nature's Superfood",
    date: "June 1, 2026",
    excerpt: "Discover why moringa is known as the miracle tree and how it can transform your daily wellness routine with its incredible nutrient profile."
  },
  {
    id: "turmeric-golden-spice",
    title: "Turmeric: The Golden Spice for Modern Wellness",
    date: "May 25, 2026",
    excerpt: "Learn about curcumin, the active compound in turmeric, and how this ancient spice continues to provide powerful anti-inflammatory benefits today."
  },
  {
    id: "chia-seeds-benefits",
    title: "Chia Seeds: The Tiny Seeds With Big Benefits",
    date: "May 18, 2026",
    excerpt: "From sustaining Aztec warriors to fueling modern athletes, find out why you should be adding a spoonful of chia seeds to your diet."
  },
  {
    id: "superfood-morning-routine",
    title: "How to Build a Superfood Morning Routine",
    date: "May 10, 2026",
    excerpt: "Start your day right with these simple, effective habits integrating natural superfoods for sustained energy and focus."
  }
];
