// The open-door pictures. One visual rule: gold line on night, red only for
// the door. Files live in public/img/art/ (webp, under 120 KB each, plus a
// smaller "-sm" copy for phones). `pos` picks the part that shows when the
// picture is cropped to a band; `alt` says what is in it, in both languages.
// No picture for the Native American families page on purpose: that one
// should come from a local Native artist.
type Alt = { en: string; es: string };
export interface Art { file: string; w: number; h: number; sm?: number; pos: string; alt: Alt }

export type ArtName = "home" | "food" | "shelter" | "money" | "health" | "talk" | "safety" | "fire" | "flood" | "winter" | "hours" | "kids" | "street"
  | "meals" | "warm" | "outside" | "transport" | "veterans" | "disability" | "pets" | "phone" | "legal" | "work" | "elders" | "power";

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
  meals: { file: "free-meals-flagstaff", w: 1000, h: 666, sm: 640, pos: "18% 60%",
    alt: { en: "A serving counter with two steaming pots, bowls and bread rolls, and a red door open at the end", es: "Un mostrador con dos ollas humeantes, tazones y pan, y una puerta roja abierta al fondo" } },
  warm: { file: "warm-tonight-flagstaff", w: 1000, h: 667, sm: 640, pos: "10% 60%",
    alt: { en: "A wood stove burning, two warm mugs and mittens drying, with snow outside an open red door", es: "Una estufa de leña encendida, dos tazas calientes y guantes secándose, con nieve tras una puerta roja abierta" } },
  outside: { file: "sleeping-outside-flagstaff", w: 1000, h: 718, sm: 640, pos: "50% 78%",
    alt: { en: "A small tent lit from inside under tall pines, with a lantern and a backpack", es: "Una tienda de campaña pequeña con luz adentro, bajo pinos altos, con una linterna y una mochila" } },
  transport: { file: "bus-stop-flagstaff", w: 1000, h: 666, sm: 640, pos: "50% 60%",
    alt: { en: "A snowy bus stop with a bench and a lamp, and a bus with lit windows pulling in", es: "Una parada de autobús con nieve, una banca y una lámpara, y un autobús con luz que llega" } },
  veterans: { file: "veterans-help-flagstaff", w: 1000, h: 724, sm: 640, pos: "45% 60%",
    alt: { en: "A duffel bag and worn boots on the porch of a home with its red door open", es: "Un bolso de lona y botas gastadas en la entrada de una casa con la puerta roja abierta" } },
  disability: { file: "disability-help-flagstaff", w: 1000, h: 667, sm: 640, pos: "60% 50%",
    alt: { en: "A wide ramp with handrails and lanterns leading to an open red door", es: "Una rampa ancha con pasamanos y linternas que lleva a una puerta roja abierta" } },
  pets: { file: "pet-help-flagstaff", w: 1000, h: 666, sm: 640, pos: "50% 60%",
    alt: { en: "A dog asleep on a rug inside an open red door, and a cat in the lit window", es: "Un perro dormido en un tapete tras una puerta roja abierta, y un gato en la ventana con luz" } },
  phone: { file: "free-wifi-flagstaff", w: 1000, h: 718, sm: 640, pos: "50% 70%",
    alt: { en: "A library table with a lamp, an open laptop and a phone, and shelves of books behind", es: "Una mesa de biblioteca con una lámpara, una computadora y un teléfono, y libreros atrás" } },
  legal: { file: "free-legal-help-flagstaff", w: 1000, h: 707, sm: 640, pos: "45% 50%",
    alt: { en: "Two chairs at a desk with a balance scale, a stack of papers and a lamp", es: "Dos sillas frente a un escritorio con una balanza, papeles y una lámpara" } },
  work: { file: "jobs-and-school-flagstaff", w: 1000, h: 743, sm: 640, pos: "60% 65%",
    alt: { en: "A bench at first light with a lunch box, work gloves, books and a backpack, beside an open red door", es: "Una banca al amanecer con una lonchera, guantes de trabajo, libros y una mochila, junto a una puerta roja abierta" } },
  elders: { file: "older-adults-flagstaff", w: 1000, h: 688, sm: 640, pos: "55% 60%",
    alt: { en: "An armchair with a knitted blanket and a cane by a lit window, with tea for two", es: "Un sillón con una cobija tejida y un bastón junto a una ventana con luz, con té para dos" } },
  power: { file: "power-outage-flagstaff", w: 1000, h: 705, sm: 640, pos: "50% 65%",
    alt: { en: "A snowy cabin with one lantern in a dark window, under a power line", es: "Una cabaña con nieve y una sola linterna en la ventana, bajo un cable de luz" } },
};

// Which need page gets which picture. "native" has none on purpose (see above).
export const NEED_ART: Record<string, ArtName> = { food: "food", shelter: "shelter", money: "money", health: "health", talk: "talk", outside: "outside", kids: "kids",
  legal: "legal", work: "work", elders: "elders", veterans: "veterans", disability: "disability", transport: "transport", phone: "phone", pets: "pets" };
export const GUIDE_ART: Record<string, ArtName> = { fire: "fire", flood: "flood", winter: "winter", "power-and-water": "power" };
