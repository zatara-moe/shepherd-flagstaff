// How each need page is organized: short, plainly named sections, in the
// order people most often need them. Each place on the page is in exactly
// one section (a build guard checks this), and each section can carry the
// sister-site guides that help with it, by key from src/data/links.ts.
//
// Needs with four places or fewer have no sections: the list is short
// enough to read at a glance.

export interface Section { id: string; en: string; es: string; places: string[]; online?: string[] }

export const SECTIONS: Record<string, Section[]> = {
  food: [
    { id: "today", en: "A free meal today", es: "Una comida gratis hoy", places: ["flagstaff-family-food-center", "sunshine-rescue-mission"], online: ["moe-games", "dlc-before-meals"] },
    { id: "boxes", en: "Food to take home", es: "Comida para llevar", places: ["flagstaff-family-food-bank", "fffc-mobile-pantry", "salvation-army-flagstaff"] },
    { id: "groceries", en: "Help buying groceries", es: "Ayuda para comprar comida", places: ["snap-food-assistance", "wic-coconino-county", "des-flagstaff-office"], online: ["nt-share"] },
    { id: "groups", en: "For kids, students and seniors", es: "Para niños, estudiantes y mayores", places: ["fusd-school-meals", "senior-lunch-flagstaff", "meals-on-wheels-coconino", "nau-lumberjack-food-pantry", "ccc-comet-cupboard"] },
  ],
  shelter: [
    { id: "tonight", en: "A bed tonight", es: "Una cama esta noche", places: ["flagstaff-shelter-services", "sunshine-rescue-mission", "hope-cottage"], online: ["dlc-alone"] },
    { id: "unsafe", en: "If you're not safe at home", es: "Si no está seguro en casa", places: ["domestic-violence-hotline", "sharon-manor"] },
    { id: "housing", en: "Getting into housing", es: "Conseguir vivienda", places: ["front-door-of-coconino", "city-of-flagstaff-housing", "nations-finest-flagstaff", "habitat-for-humanity-flagstaff"] },
    { id: "keep", en: "Keeping your home", es: "Mantener su casa", places: ["coconino-county-community-services", "dna-peoples-legal-services", "az-tenant-rights"] },
  ],
  outside: [
    { id: "warm", en: "A warm place and a meal", es: "Un lugar cálido y una comida", places: ["flagstaff-shelter-services", "flagstaff-family-food-center", "sunshine-rescue-mission", "coconino-county-public-library", "east-flagstaff-library"] },
    { id: "help", en: "Someone to help you", es: "Alguien que le ayude", places: ["catholic-charities-path-outreach", "front-door-of-coconino", "211-arizona", "va-homeless-veterans-line"] },
    { id: "safe", en: "Staying safe and knowing your rights", es: "Seguridad y sus derechos", places: ["free-naloxone-machine"], online: ["fc-police-stop", "fc-searched", "dlc-before-sleep"] },
    { id: "road", en: "On the road", es: "De viaje", places: ["greyhound-flagstaff", "amtrak-flagstaff", "az511"] },
  ],
  talk: [
    { id: "now", en: "Talk to someone now", es: "Hablar con alguien ahora", places: ["988-suicide-and-crisis-lifeline", "crisis-text-line", "northern-arizona-crisis-line", "domestic-violence-hotline"], online: ["moe-breathe"] },
    { id: "counseling", en: "Counseling and support", es: "Consejería y apoyo", places: ["the-guidance-center", "naca", "211-arizona"] },
    { id: "veterans", en: "For veterans", es: "Para veteranos", places: ["veterans-crisis-line", "vet-center-call-center"] },
    { id: "faith", en: "Prayer and a pastor", es: "Oración y un pastor", places: ["digital-lutheran-church"], online: ["dlc-anxiety", "dlc-pastor", "hfa-grief"] },
  ],
  money: [
    { id: "rent", en: "Rent and emergencies", es: "Renta y emergencias", places: ["coconino-county-community-services", "st-vincent-de-paul-flagstaff", "salvation-army-flagstaff", "211-arizona"], online: ["nt-share"] },
    { id: "bills", en: "Power, gas and phone bills", es: "Cuentas de luz, gas y teléfono", places: ["aps-energy-support", "aps-crisis-bill-assistance", "unisource-cares", "lifeline"] },
    { id: "benefits", en: "Benefits", es: "Beneficios", places: ["des-flagstaff-office", "snap-food-assistance", "ahcccs-arizona-medicaid"] },
    { id: "taxes", en: "Free tax help", es: "Ayuda gratis con impuestos", places: ["aarp-tax-aide", "irs-vita"] },
  ],
  health: [
    { id: "urgent", en: "Urgent care and emergencies", es: "Urgencias y emergencias", places: ["flagstaff-medical-center-er", "northern-arizona-crisis-line"] },
    { id: "doctor", en: "A doctor, with or without insurance", es: "Un médico, con o sin seguro", places: ["poore-medical-clinic", "elk-ridge-community-health", "naca-family-health-center", "sacred-peaks-health-center", "flagstaff-va-clinic", "coconino-public-health-clinic"], online: ["dlc-sick", "hfa-illness"] },
    { id: "dental", en: "Dental", es: "Dentista", places: ["poore-dental-clinic"] },
    { id: "mind", en: "Mental health and recovery", es: "Salud mental y recuperación", places: ["the-guidance-center", "samhsa-helpline", "aa-flagstaff", "naca", "catholic-charities-path-outreach", "free-naloxone-machine"], online: ["moe-too-much"] },
    { id: "coverage", en: "Insurance and rides to visits", es: "Seguro médico y transporte", places: ["ahcccs-arizona-medicaid", "ahcccs-rides"] },
  ],
  legal: [
    { id: "lawyer", en: "Talk to a lawyer, free", es: "Hablar con un abogado, gratis", places: ["dna-peoples-legal-services", "arizona-free-legal-answers", "arizona-center-for-disability-law"] },
    { id: "self", en: "Handle it yourself", es: "Hágalo usted mismo", places: ["coconino-law-library", "az-tenant-rights", "certificate-of-second-chance"] },
    { id: "rights", en: "Know your rights", es: "Conozca sus derechos", places: [], online: ["fc-situations", "fc-immigration", "fc-work"] },
  ],
  work: [
    { id: "jobs", en: "Finding work", es: "Buscar trabajo", places: ["arizona-at-work-coconino", "phoenix-indian-center-flagstaff", "certificate-of-second-chance"], online: ["fc-work", "moe-work", "sd-list", "sd-gmail"] },
    { id: "students", en: "College students", es: "Estudiantes universitarios", places: ["nau-lumberjack-food-pantry", "ccc-comet-cupboard", "nau-disability-resources"] },
  ],
  kids: [
    { id: "baby", en: "Pregnancy and babies", es: "Embarazo y bebés", places: ["healthy-families-flagstaff", "wic-coconino-county", "azeip"], online: ["mama-flagstaff"] },
    { id: "school", en: "School", es: "Escuela", places: ["fusd-family-resource-center", "fusd-school-meals", "coconino-county-public-library", "east-flagstaff-library"] },
    { id: "support", en: "Health and extra support", es: "Salud y apoyo adicional", places: ["coconino-public-health-clinic", "encircle-families", "arizona-dcs-kinship"] },
    { id: "fun", en: "Free fun", es: "Diversión gratis", places: [], online: ["moe-games", "fp-stories", "lw-family"] },
  ],
  elders: [
    { id: "meals", en: "Meals", es: "Comidas", places: ["senior-lunch-flagstaff", "meals-on-wheels-coconino"] },
    { id: "help", en: "Help at home and Medicare", es: "Ayuda en casa y Medicare", places: ["nacog-area-agency-on-aging", "arizona-ship"], online: ["hfa-care"] },
    { id: "around", en: "Getting around", es: "Transporte", places: ["mountain-lift-paratransit", "mountain-line-reduced-fare"] },
    { id: "more", en: "Staying active and more", es: "Mantenerse activo y más", places: ["joe-c-montoya-center", "aarp-tax-aide", "arizona-dcs-kinship"], online: ["dlc-four-minutes"] },
  ],
  disability: [
    { id: "services", en: "Disability services", es: "Servicios de discapacidad", places: ["ddd-flagstaff", "nacog-area-agency-on-aging", "meals-on-wheels-coconino"] },
    { id: "kids", en: "Babies and kids", es: "Bebés y niños", places: ["azeip", "encircle-families"], online: ["moe-kids-guides", "mama-nd"] },
    { id: "adults", en: "Adults and college students", es: "Adultos y universitarios", places: ["nau-disability-resources"], online: ["moe-adults-free", "moe-too-much"] },
    { id: "rights", en: "Your rights", es: "Sus derechos", places: ["arizona-center-for-disability-law"] },
    { id: "around", en: "Getting around", es: "Transporte", places: ["mountain-lift-paratransit", "mountain-line-reduced-fare"] },
  ],
  veterans: [
    { id: "now", en: "Right now", es: "Ahora mismo", places: ["veterans-crisis-line", "vet-center-call-center", "va-homeless-veterans-line"] },
    { id: "care", en: "Health care and housing", es: "Salud y vivienda", places: ["flagstaff-va-clinic", "nations-finest-flagstaff", "hopi-veterans-services"] },
    { id: "papers", en: "Papers and discounts", es: "Papeles y descuentos", places: ["dd214-recording", "mountain-line-reduced-fare"] },
  ],
  native: [
    { id: "health", en: "Health and wellness", es: "Salud y bienestar", places: ["naca-family-health-center", "sacred-peaks-health-center", "naca"] },
    { id: "tribal", en: "Tribal offices", es: "Oficinas tribales", places: ["hopi-social-services", "hopi-veterans-services"] },
    { id: "more", en: "Legal help, jobs and phones", es: "Ayuda legal, trabajo y teléfono", places: ["dna-peoples-legal-services", "phoenix-indian-center-flagstaff", "lifeline"] },
  ],
  transport: [
    { id: "town", en: "Around town", es: "En la ciudad", places: ["mountain-line", "mountain-line-reduced-fare", "mountain-lift-paratransit"] },
    { id: "medical", en: "To medical visits", es: "A citas médicas", places: ["ahcccs-rides"] },
    { id: "road", en: "Out of town", es: "Fuera de la ciudad", places: ["greyhound-flagstaff", "amtrak-flagstaff", "az511"] },
  ],
};
