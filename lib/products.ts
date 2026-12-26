export type FlavorId = "habanero" | "chipotle" | "crisp";

export interface Recipe {
  time: string;
  serves: string;
  intro: string;
  ingredients: string[];
  steps: string[];
}

export interface Pairing {
  title: string;
  blurb: string;
  recipe: Recipe;
}

export interface Flavor {
  id: FlavorId;
  number: string;
  name: string;
  nameLines: [string, string];
  fullName: string;
  label: [string, string, string];
  tagline: string;
  description: string;
  price: number;
  heat: number;
  heatLabel: string;
  notes: string[];
  sauceColor: string;
  sauceDark: string;
  accent: string;
  image: string;
  imageAlt: string;
  pairing: Pairing;
}

export const flavors: Flavor[] = [
  {
    id: "habanero",
    number: "01",
    name: "Smoked Habanero",
    nameLines: ["SMOKED", "HABANERO"],
    fullName: "Smoked Habanero & Black Garlic",
    label: ["SMOKED", "HABANERO", "& BLACK GARLIC"],
    tagline: "The original heat.",
    description:
      "Fire-roasted orange habaneros meet 60-day black garlic and a hit of oak smoke. Bright and sweet up front, then a slow-building burn that stays with you.",
    price: 18,
    heat: 5,
    heatLabel: "Inferno",
    notes: ["Fire-roasted habanero", "Black garlic", "Oak smoke", "Charred lime"],
    sauceColor: "#e23b07",
    sauceDark: "#8f1b02",
    accent: "#ff5a12",
    image: "/images/pairing-burger.png",
    imageAlt: "Double smash burger glazed with glossy orange habanero sauce",
    pairing: {
      title: "The Burn Burger",
      blurb: "Double smash patties, aged cheddar and a glossy habanero glaze.",
      recipe: {
        time: "15 min",
        serves: "Serves 2",
        intro:
          "The house classic. Crispy-edged smash patties, sharp cheddar and enough Smoked Habanero to make the room go quiet.",
        ingredients: [
          "2 brioche buns, split and toasted",
          "2 x 120g beef patties, loosely packed",
          "2 slices aged cheddar",
          "3 tbsp BRASA Smoked Habanero",
          "Pickled red onion + butter lettuce",
        ],
        steps: [
          "Sear the patties in a screaming-hot skillet for 90 seconds, smash flat, then flip and top with cheddar.",
          "Toast the buns in the beef fat until golden. Swipe both halves with a generous spoon of Smoked Habanero.",
          "Stack lettuce, pickled onion, the cheesy patties and the top bun. Rest for one minute. Attack.",
        ],
      },
    },
  },
  {
    id: "chipotle",
    number: "02",
    name: "Charred Chipotle",
    nameLines: ["CHARRED", "CHIPOTLE"],
    fullName: "Charred Chipotle & Toasted Cumin",
    label: ["CHARRED", "CHIPOTLE", "& TOASTED CUMIN"],
    tagline: "Smoke, with a slow kick.",
    description:
      "Chipotles blistered over live oak, folded into sweet tomato and toasted cumin. Deep, earthy and dangerously spoonable.",
    price: 18,
    heat: 3,
    heatLabel: "Slow Burn",
    notes: ["Blistered chipotle", "Toasted cumin", "Burnt tomato", "Dark cacao"],
    sauceColor: "#c23a0c",
    sauceDark: "#6e1804",
    accent: "#ff7a1a",
    image: "/images/pairing-tacos.png",
    imageAlt: "Three charred chipotle mushroom tacos with orange sauce on dark slate",
    pairing: {
      title: "Midnight Tacos",
      blurb: "Charred mushrooms, avocado and smoky chipotle crema in blistered tortillas.",
      recipe: {
        time: "20 min",
        serves: "Serves 3",
        intro:
          "Taco night, upgraded. Tear mushrooms into ragged edges so they crisp properly, then toss them through Charred Chipotle while they are still hissing.",
        ingredients: [
          "6 corn tortillas",
          "300g oyster mushrooms, torn",
          "2 tbsp BRASA Charred Chipotle",
          "1 avocado, sliced",
          "Pickled red onion, cilantro, charred lime",
        ],
        steps: [
          "Sear the mushrooms in a dry cast-iron pan over high heat until deeply browned and crisp at the edges.",
          "Kill the heat, add Charred Chipotle and a splash of water, and toss until every piece is lacquered.",
          "Char the tortillas directly over a flame, load with mushrooms, avocado and pickled onion. Hit with lime.",
        ],
      },
    },
  },
  {
    id: "crisp",
    number: "03",
    name: "Miso Chili Crisp",
    nameLines: ["MISO CHILI", "CRISP"],
    fullName: "Miso Chili Crisp & Golden Garlic",
    label: ["MISO CHILI", "CRISP", "& GOLDEN GARLIC"],
    tagline: "Crunch. Glug. Repeat.",
    description:
      "A ladle-able crisp of fried garlic, sesame and chili flakes swimming in white miso and toasted chili oil. It pours like a dream and disappears faster.",
    price: 19,
    heat: 4,
    heatLabel: "Slow Scorch",
    notes: ["Golden garlic", "White miso", "Sesame crunch", "Toasted chili oil"],
    sauceColor: "#dd5a0c",
    sauceDark: "#873304",
    accent: "#ff9a2e",
    image: "/images/pairing-noodles.png",
    imageAlt: "Chili crisp noodles lifted with chopsticks from a black bowl with a jammy egg",
    pairing: {
      title: "20-Minute Fire Noodles",
      blurb: "Glossy wheat noodles, jammy eggs and a heavy spoon of Miso Chili Crisp.",
      recipe: {
        time: "20 min",
        serves: "Serves 2",
        intro:
          "Pantry dinner with main-character energy. The crisp does the heavy lifting; you just boil noodles and fry eggs.",
        ingredients: [
          "200g wavy wheat noodles",
          "3 tbsp BRASA Miso Chili Crisp",
          "1 tsp soy sauce + 1 tsp rice vinegar",
          "2 soft-boiled eggs",
          "Scallion, sesame, extra crispy garlic",
        ],
        steps: [
          "Boil the noodles until just tender. Reserve a splash of starchy water before draining.",
          "Warm the Miso Chili Crisp with soy and vinegar, then loosen with the noodle water until glossy.",
          "Toss the noodles through the sauce, top with jammy eggs, scallion and a final spoon of crisp.",
        ],
      },
    },
  },
];

export const defaultFlavorId: FlavorId = "habanero";

export function getFlavor(id: FlavorId): Flavor {
  return flavors.find((flavor) => flavor.id === id) ?? flavors[0];
}

export interface Ingredient {
  id: string;
  name: string;
  kicker: string;
  description: string;
  meta: string;
  hotspot: { x: number; y: number };
}

export const ingredients: Ingredient[] = [
  {
    id: "habanero",
    name: "Fire-Roasted Habanero",
    kicker: "120,000 SHU of sunshine",
    description:
      "Blistered over open flame until the fruit turns sweet and jammy, then folded in while it is still smoking.",
    meta: "Origin: Oaxaca, MX  ·  Heat: 5/5",
    hotspot: { x: 45, y: 33 },
  },
  {
    id: "black-garlic",
    name: "60-Day Black Garlic",
    kicker: "Umami with a molasses edge",
    description:
      "Aged low and slow until the cloves turn jet-black, sticky and deeply savory. It rounds the burn and makes it linger.",
    meta: "Aged: 60 days  ·  Note: Molasses",
    hotspot: { x: 73, y: 31 },
  },
  {
    id: "lime",
    name: "Charred Lime",
    kicker: "Acid, with a little attitude",
    description:
      "Seared cut-side down on the plancha, then pressed cold. It wakes up the smoke and keeps the heat bright.",
    meta: "Pressed cold  ·  Note: Bright & bittersweet",
    hotspot: { x: 24, y: 56 },
  },
  {
    id: "paprika",
    name: "Oak-Smoked Paprika & Cumin",
    kicker: "Campfire in a spoon",
    description:
      "Sweet peppers dried slowly over white oak, toasted cumin and a whisper of cacao for a smoke that never turns bitter.",
    meta: "Smoked: 18 hours  ·  Note: Campfire & cocoa",
    hotspot: { x: 79, y: 79 },
  },
];

export const proofStats = [
  { value: "48", unit: "hrs", label: "Smoke, roast & ferment" },
  { value: "9", unit: "ingredients", label: "Every one of them real" },
  { value: "0", unit: "shortcuts", label: "No gums, dyes or fillers" },
];
