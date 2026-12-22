// English and Spanish. Every page exists in both: /food/ and /es/food/.
// Strings for buttons, labels and page frames live here. Page copy for
// needs and safety guides lives in src/data/*.es.ts; listing text in each
// listing's `es:` block. Place names stay in English (they're names).

export type Lang = "en" | "es";
export const LANGS: Lang[] = ["en", "es"];

/** "/food/" -> "/es/food/" for Spanish. */
export const lp = (lang: Lang, p: string) => (lang === "es" ? `/es${p === "/" ? "/" : p}` : p);

/** The same page in the other language. */
export function otherPath(pathname: string) {
  return pathname.startsWith("/es/") || pathname === "/es"
    ? { lang: "en" as Lang, path: pathname.replace(/^\/es(\/|$)/, "/") }
    : { lang: "es" as Lang, path: `/es${pathname}` };
}

const MONTHS = {
  en: ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  es: ["", "enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
};
export function monthLabel(lang: Lang, v: string) {
  const [y, m] = v.split("-");
  if (!m) return y;
  return lang === "es" ? `${MONTHS.es[+m]} de ${y}` : `${MONTHS.en[+m]} ${y}`;
}

export const UI = {
  en: {
    htmlLang: "en", ogLocale: "en_US", switchLabel: "Español", switchAria: "Ver en español",
    skip: "Skip to help", home: "Shepherd Flagstaff, home", menu: "Menu",
    textSize: "Text size", textSizeAria: "Make text bigger", night: "Night mode",
    menuEmergency: "Emergency numbers", menuSafety: "Fire, flood and snow", menuQuiet: "Prayer and quiet",
    menuHard: "For the hard hours", menuKids: "For kids and families", menuFree: "Around Flagstaff", menuLooks: "How it looks",
    easy: "Easy reading", easySub: "Clearer letters, more space", menuAll: "Every place, one list", menuAbout: "About this site",
    crisis: ["911", "988 crisis", "Text 741741", "211 help"],
    crisisAria: "Emergency numbers",
    alertNow: "Now in Flagstaff: ", alertUntil: "Until ", alertPer: ", per the National Weather Service",
    alertWhat: "What to do", alertCounty: "County line (928) 679-8525", alertNws: "Weather Service",
    call: "Call", text: "Text", directions: "Directions", website: "Website",
    opensMaps: " (opens maps)", opensTab: " (opens in a new tab)",
    checked: "Checked", moreAbout: "More about", open247: "Open 24/7", openNow: "Open now", closedNow: "Closed now",
    back: "What do you need?", dial211: "Dial 2-1-1",
    callbox: "Not sure where to start? Call 211. A real person will listen and point you to the right place, in English or Spanish.",
    callboxStuck: "Still stuck? Call 211 and a real person will help you find the right door, in English or Spanish.",
    faqTitle: "Common questions",
    searchPh: "Type what you need, like food or rent", searchAria: "Search for help",
    searchNoMatch: "No match.", searchTry: "Try another word, or", searchCall: "call 211", searchTail: "and a person will help.",
    kNeed: "Need", kPlace: "Place", kSafety: "Safety", kPage: "Page", kOnline: "Free guide online",
    crisisH: "You don't have to carry this alone.", crisisP: "Call or text 988 at any hour. It's free. If you're in danger right now, call 911.", crisisCall: "Call 988", crisisText: "Text 988",
    pastor: "Talk to a pastor", pastorSub: "Free. You don't have to belong to a church.",
    placesCount: (n: number) => `${n} places`, checkedByHand: "checked by hand.", lastChecked: "Last checked",
    onlineHelp: "Free help online", onlineHelpIntro: "From our family of free sites.",
    goodToKnow: "Good to know", bring: "Bring", languages: "Languages",
    checkedNote: (m: string) => `${m}. Hours change, so call ahead if you can. If this number doesn't work, dial 211.`,
    fix: "Something wrong? Tell us", fixSubject: "Shepherd Flagstaff correction", share: "Send this to someone", copied: "Link copied", listedUnder: "Listed under", moreHelp: (n: string) => `More places for ${n.toLowerCase()}`,
    footTrust: "Every place checked by hand. The date is on each one.", footFamily: "More free sites from the same maker",
    footFree: "Free help, ready the moment you open it.", footBuilt: "Built in Flagstaff by",
    footLinks: { meals: "Free meals, by day", warm: "Get warm tonight", emergency: "Emergency numbers", safety: "Fire, flood and snow", all: "Every place", quiet: "Prayer and quiet", hard: "For the hard hours", kids: "For kids and families", free: "Around Flagstaff", about: "About" },
    inEnglish: "",
  },
  es: {
    htmlLang: "es", ogLocale: "es_US", switchLabel: "English", switchAria: "View in English",
    skip: "Ir a la ayuda", home: "Shepherd Flagstaff, inicio", menu: "Menú",
    textSize: "Tamaño de letra", textSizeAria: "Letra más grande", night: "Modo noche",
    menuEmergency: "Números de emergencia", menuSafety: "Incendios, inundaciones y nieve", menuQuiet: "Oración y calma",
    menuHard: "Para las horas difíciles", menuKids: "Para niños y familias", menuFree: "Por Flagstaff", menuLooks: "Cómo se ve",
    easy: "Lectura fácil", easySub: "Letras más claras, más espacio", menuAll: "Todos los lugares", menuAbout: "Sobre este sitio",
    crisis: ["911", "988 crisis", "Texto 741741", "211 ayuda"],
    crisisAria: "Números de emergencia",
    alertNow: "Ahora en Flagstaff: ", alertUntil: "Hasta ", alertPer: ", según el Servicio Nacional de Meteorología",
    alertWhat: "Qué hacer", alertCounty: "Línea del condado (928) 679-8525", alertNws: "Servicio Meteorológico",
    call: "Llamar al", text: "Mensaje al", directions: "Cómo llegar", website: "Sitio web",
    opensMaps: " (abre mapas)", opensTab: " (abre en otra pestaña)",
    checked: "Revisado en", moreAbout: "Más sobre", open247: "Abierto 24/7", openNow: "Abierto ahora", closedNow: "Cerrado ahora",
    back: "¿Qué necesita?", dial211: "Marcar 2-1-1",
    callbox: "¿No sabe por dónde empezar? Llame al 211. Una persona real le escucha y le dice a dónde ir, en español o en inglés.",
    callboxStuck: "¿Todavía no encuentra lo que necesita? Llame al 211. Una persona real le ayuda, en español o en inglés.",
    faqTitle: "Preguntas frecuentes",
    searchPh: "Escriba lo que necesita, como comida o renta", searchAria: "Buscar ayuda",
    searchNoMatch: "No encontramos nada.", searchTry: "Pruebe otra palabra, o", searchCall: "llame al 211", searchTail: "y una persona le ayuda.",
    kNeed: "Necesidad", kPlace: "Lugar", kSafety: "Seguridad", kPage: "Página", kOnline: "Guía gratis en línea",
    crisisH: "No tiene que cargar con esto a solas.", crisisP: "Llame al 988 a cualquier hora. Para español, marque 2. Es gratis. Si está en peligro ahora mismo, llame al 911.", crisisCall: "Llamar al 988", crisisText: "Mensaje al 988",
    pastor: "Hablar con un pastor", pastorSub: "Gratis. No tiene que ser de ninguna iglesia (en inglés).",
    placesCount: (n: number) => `${n} lugares`, checkedByHand: "revisados a mano.", lastChecked: "Última revisión:",
    onlineHelp: "Ayuda gratis en línea", onlineHelpIntro: "De nuestra familia de sitios gratis.",
    goodToKnow: "Bueno saber", bring: "Traiga", languages: "Idiomas",
    checkedNote: (m: string) => `${m}. Los horarios cambian, así que llame antes si puede. Muchos lugares atienden solo en inglés; si necesita español o si este número no funciona, marque 211.`,
    fix: "¿Algo está mal? Avísenos", fixSubject: "Corrección en Shepherd Flagstaff", share: "Enviar a alguien", copied: "Enlace copiado", listedUnder: "Aparece en", moreHelp: (n: string) => `Más ayuda: ${n.toLowerCase()}`,
    footTrust: "Cada lugar revisado a mano. La fecha aparece en cada uno.", footFamily: "Más sitios gratis de la misma mano",
    footFree: "Ayuda gratis, lista en cuanto la abres.", footBuilt: "Hecho en Flagstaff por",
    footLinks: { meals: "Comidas gratis, día por día", warm: "Calentarse esta noche", emergency: "Números de emergencia", safety: "Incendios, inundaciones y nieve", all: "Todos los lugares", quiet: "Oración y calma", hard: "Para las horas difíciles", kids: "Para niños y familias", free: "Por Flagstaff", about: "Acerca de" },
    inEnglish: " (en inglés)",
  },
} as const;

export type UIStrings = (typeof UI)["en"];
export const ui = (lang: Lang) => UI[lang] as unknown as UIStrings;

// Weather Service alert names, in Spanish. Anything not listed shows in English.
export const NWS_ES: Record<string, string> = {
  "Flood Warning": "Aviso de inundación", "Flood Watch": "Vigilancia de inundación", "Flood Advisory": "Advertencia de inundación",
  "Flash Flood Warning": "Aviso de inundación repentina", "Flash Flood Watch": "Vigilancia de inundación repentina",
  "Winter Storm Warning": "Aviso de tormenta invernal", "Winter Storm Watch": "Vigilancia de tormenta invernal",
  "Winter Weather Advisory": "Advertencia de clima invernal", "Blizzard Warning": "Aviso de ventisca",
  "Extreme Cold Warning": "Aviso de frío extremo", "Cold Weather Advisory": "Advertencia de frío", "Freeze Warning": "Aviso de congelación",
  "Red Flag Warning": "Alerta de bandera roja (riesgo de incendio)", "Fire Weather Watch": "Vigilancia de clima de incendios",
  "Air Quality Alert": "Alerta de calidad del aire", "Dense Smoke Advisory": "Advertencia de humo denso",
  "High Wind Warning": "Aviso de vientos fuertes", "Wind Advisory": "Advertencia de viento",
  "Severe Thunderstorm Warning": "Aviso de tormenta eléctrica severa", "Excessive Heat Warning": "Aviso de calor extremo",
  "Extreme Heat Warning": "Aviso de calor extremo", "Heat Advisory": "Advertencia de calor", "Dust Storm Warning": "Aviso de tormenta de polvo",
};
