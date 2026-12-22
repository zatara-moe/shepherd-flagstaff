// The open-door pictures. One visual rule: gold line on night, red only for
// the door. Files live in public/img/art/ (webp, under 120 KB each, plus a
// smaller "-sm" copy for phones). `pos` picks the part that shows when the
// picture is cropped to a band; `alt` says what is in it, in both languages.
// No picture for the Native American families page on purpose: that one
// should come from a local Native artist.
type Alt = { en: string; es: string };
export interface Art { file: string; w: number; h: number; sm?: number; pos: string; alt: Alt }

export type ArtName = "home" | "food" | "shelter" | "money" | "health" | "talk" | "safety" | "fire" | "flood" | "winter" | "hours" | "kids" | "street";

export const ART: Record<ArtName, Art> = {
  home: { file: "open-door-cabin-flagstaff", w: 1000, h: 775, sm: 640, pos: "50% 50%",
    alt: { en: "A cabin at night with its red door open and light on the path, under the San Francisco Peaks", es: "Una cabaña de noche con la puerta roja abierta y luz en el camino, bajo los San Francisco Peaks" } },
  food: { file: "free-food-flagstaff", w: 900, h: 944, sm: 520, pos: "50% 48%",
    alt: { en: "An open red door and a table set with hot soup, bread and bowls", es: "Una puerta roja abierta y una mesa con sopa caliente, pan y tazones" } },
  shelter: { file: "place-to-sleep-flagstaff", w: 900, h: 857, sm: 520, pos: "60% 55%",
    alt: { en: "Snow outside, and a made bed with a lamp on through an open red door", es: "Nieve afuera, y una cama tendida con una lámpara encendida tras una puerta roja abierta" } },
  money: { file: "help-with-bills-flagstaff", w: 900, h: 925, sm: 520, pos: "50% 72%",
    alt: { en: "A kitchen table with a lamp, a warm mug and a neat stack of envelopes", es: "Una mesa de cocina con una lámpara, una taza caliente y sobres ordenados" } },
  health: { file: "free-clinic-flagstaff", w: 900, h: 907, sm: 520, pos: "45% 68%",
    alt: { en: "A small clinic porch at night with the light on and the red door open", es: "La entrada de una clínica pequeña de noche, con la luz encendida y la puerta roja abierta" } },
  talk: { file: "someone-to-talk-to-flagstaff", w: 900, h: 907, sm: 520, pos: "50% 68%",
    alt: { en: "Two empty chairs on a porch with a lantern between them", es: "Dos sillas vacías en un porche con una linterna en medio" } },
  safety: { file: "fire-flood-snow-flagstaff", w: 1000, h: 602, sm: 640, pos: "50% 50%",
    alt: { en: "Three scenes: smoke past a ridge, sandbags along high water, a snowy road to a lit cabin", es: "Tres escenas: humo tras una loma, sacos de arena junto al agua, un camino nevado a una cabaña con luz" } },
  fire: { file: "wildfire-flagstaff", w: 502, h: 930, pos: "50% 22%",
    alt: { en: "Smoke rising past a ridge of ponderosa pines", es: "Humo detrás de una loma con pinos ponderosa" } },
  flood: { file: "flood-sandbags-flagstaff", w: 500, h: 810, pos: "50% 32%",
    alt: { en: "Sandbags holding back high water", es: "Sacos de arena que detienen el agua" } },
  winter: { file: "snow-road-flagstaff", w: 502, h: 950, pos: "50% 30%",
    alt: { en: "A snowy road leading to a cabin with a lit window", es: "Un camino nevado hacia una cabaña con la ventana encendida" } },
  hours: { file: "hard-hours-lantern", w: 900, h: 916, sm: 640, pos: "50% 58%",
    alt: { en: "One lantern floating on a still lake under the stars", es: "Una linterna que flota en un lago tranquilo bajo las estrellas" } },
  kids: { file: "kids-blanket-fort", w: 900, h: 841, sm: 640, pos: "50% 62%",
    alt: { en: "A blanket fort lit from inside, with a toy sheep and a stack of books", es: "Un fuerte de cobijas con luz adentro, una oveja de juguete y libros" } },
  street: { file: "downtown-flagstaff-street", w: 900, h: 788, sm: 640, pos: "80% 60%",
    alt: { en: "A brick downtown street at night with string lights and one red door open", es: "Una calle de ladrillo en el centro, de noche, con luces y una puerta roja abierta" } },
};

// Which need page gets which picture. "native" has none on purpose (see above).
export const NEED_ART: Record<string, ArtName> = { food: "food", shelter: "shelter", money: "money", health: "health", talk: "talk", outside: "winter", kids: "kids",
  legal: "money", work: "street", elders: "talk", veterans: "home", disability: "home", transport: "winter", phone: "home", pets: "home" };
export const GUIDE_ART: Record<string, ArtName> = { fire: "fire", flood: "flood", winter: "winter", "power-and-water": "home" };
